import fs from 'node:fs';
import { subjects } from '../app/atlas-data.ts';

const subjectTerms = {
  cooking: 'cooking technique tutorial',
  photography: 'photography tutorial',
  video: 'filmmaking video tutorial',
  drawing: 'drawing tutorial',
};

const trustedChannels = {
  cooking: ['america’s test kitchen', "america's test kitchen", 'epicurious', 'bon appétit', 'serious eats', 'king arthur baking company', 'harvard online', 'food wishes', 'jacques pépin foundation', 'bbc good food'],
  photography: ['b&h photo video pro audio', 'adorama', 'cooph', 'adobe', 'pat kay', 'sean tucker', 'the photographic eye', 'mango street', 'slr lounge', 'photo genius'],
  video: ['studiobinder', 'aputure', 'film riot', 'b&h photo video pro audio', 'adobe video & motion', 'frame.io', 'blackmagic design', 'premiere gal', 'indy mogul', 'this guy edits'],
  drawing: ['proko', 'drawabox', 'circle line art school', 'the virtual instructor', 'alphonso dunn', 'love life drawing', 'moderndayjames', 'new masters academy'],
};

const subjectCues = {
  cooking: ['cook', 'kitchen', 'food', 'ingredient', 'recipe', 'chef', 'sauce', 'season', 'dish', 'oven', 'pan'],
  photography: ['photo', 'photograph', 'camera', 'lightroom', 'image', 'lens', 'exposure', 'portrait', 'canon', 'nikon'],
  video: ['film', 'video', 'cinema', 'camera', 'edit', 'audio', 'sound', 'shot', 'footage', 'premiere', 'resolve'],
  drawing: ['draw', 'art', 'sketch', 'pencil', 'illustration', 'paint', 'portrait', 'figure', 'perspective'],
};

// Individually rejected after checking the title against the exact lesson scope.
const rejectedVideoIds = new Set([
  'ECJMotavMdE', 'H77eDjRQrpk', 'nNGTCZeatMM', 'v3uWwkWJQeU', 'FMrtri7SxHw',
  'MlNKM61HhN0', '0gyXBS-XyL4', 'LtZN_MiGS2o', 'k7TZtxQb31Q', 'kULkZ-dlGhY',
  '7W46DjoFlGE', 'TNSSXQVOZdo', 'OO8oyfo7n5E', 'nZrPVUzYHKE', 'Ye9lFqomfyE',
  '8TGOEvd-N3E', 'A1MI-UnksQg', 'tLQFN1uVAdU', 'p5XcN3AyITY',
]);

const stop = new Set(['a', 'an', 'and', 'are', 'as', 'at', 'by', 'for', 'from', 'how', 'in', 'into', 'of', 'on', 'or', 'the', 'to', 'using', 'with', 'without', 'why', 'your']);
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function tokens(value) {
  return [...new Set(value.toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .map((token) => token.replace(/(?:ies|ing|ed|es|s)$/i, (suffix) => suffix === 'ies' ? 'y' : ''))
    .filter((token) => token.length > 2 && !stop.has(token)))];
}

function text(value) {
  return value?.simpleText || (value?.runs || []).map((run) => run.text).join('');
}

function seconds(value) {
  const parts = value.split(':').map(Number);
  if (!parts.length || parts.some(Number.isNaN)) return 0;
  return parts.reduce((total, part) => total * 60 + part, 0);
}

function views(value) {
  const normalized = value.toLowerCase().replace(/,/g, '');
  const match = normalized.match(/([\d.]+)\s*([kmb])?/);
  if (!match) return 0;
  const multiplier = match[2] === 'b' ? 1e9 : match[2] === 'm' ? 1e6 : match[2] === 'k' ? 1e3 : 1;
  return Number(match[1]) * multiplier;
}

function collectVideos(data) {
  const found = [];
  function walk(value) {
    if (!value || typeof value !== 'object') return;
    if (value.videoId && value.title && value.lengthText) {
      found.push({
        id: value.videoId,
        title: text(value.title),
        channel: text(value.shortBylineText),
        duration: text(value.lengthText),
        views: text(value.shortViewCountText) || text(value.viewCountText),
        description: (value.detailedMetadataSnippets || []).map((snippet) => text(snippet.snippetText)).join(' '),
      });
    }
    Object.values(value).forEach(walk);
  }
  walk(data);
  return [...new Map(found.map((video) => [video.id, video])).values()];
}

async function search(query, attempt = 0) {
  try {
    const response = await fetch(`https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`, {
      headers: { 'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/139 Safari/537.36' },
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const html = await response.text();
    const marker = 'var ytInitialData = ';
    const start = html.indexOf(marker);
    if (start < 0) throw new Error('YouTube data missing');
    const jsonStart = start + marker.length;
    const jsonEnd = html.indexOf(';</script>', jsonStart);
    return collectVideos(JSON.parse(html.slice(jsonStart, jsonEnd)));
  } catch (error) {
    if (attempt >= 2) throw error;
    await sleep(800 * (attempt + 1));
    return search(query, attempt + 1);
  }
}

function chooseVideo(subjectId, entry, results) {
  const entryTokens = tokens(entry.title);
  const trusted = trustedChannels[subjectId];
  return results.map((video, rank) => {
    const durationSeconds = seconds(video.duration);
    const titleTokens = tokens(video.title);
    const contextTokens = tokens(`${video.title} ${video.description}`);
    const titleMatches = entryTokens.filter((token) => titleTokens.includes(token)).length;
    const contextMatches = entryTokens.filter((token) => contextTokens.includes(token)).length;
    const requiredMatches = entryTokens.length <= 2 ? entryTokens.length : Math.max(2, Math.ceil(entryTokens.length * 0.4));
    const coverage = contextMatches / Math.max(entryTokens.length, 1);
    const channel = video.channel.toLowerCase();
    const subjectContext = tokens(`${video.title} ${video.channel} ${video.description}`);
    const hasSubjectCue = subjectCues[subjectId].some((cue) => subjectContext.includes(cue));
    const isTrusted = trusted.some((name) => channel.includes(name));
    const viewCount = views(video.views);
    let score = coverage * 12 + titleMatches * 2.5 + Math.max(0, 3.5 - rank * 0.35);
    if (isTrusted) score += 5;
    if (durationSeconds >= 120 && durationSeconds <= 900) score += 2.5;
    else if (durationSeconds > 900 && durationSeconds <= 1500) score += 1;
    if (viewCount >= 1_000_000) score += 3;
    else if (viewCount >= 100_000) score += 2;
    else if (viewCount >= 10_000) score += 1;
    if (/shorts?|reaction|asmr|compilation/i.test(video.title)) score -= 4;
    if (durationSeconds < 90 || durationSeconds > 1800) score -= 8;
    return { ...video, score: Number(score.toFixed(2)), coverage: Number(coverage.toFixed(2)), titleMatches, contextMatches, requiredMatches, durationSeconds, hasSubjectCue, isTrusted };
  }).filter((video) => video.contextMatches >= video.requiredMatches
      && video.titleMatches >= Math.min(2, video.requiredMatches)
      && video.durationSeconds >= 90
      && video.durationSeconds <= 1800
      && (video.hasSubjectCue || video.isTrusted)
      && !rejectedVideoIds.has(video.id)
      && video.score >= 9)
    .sort((a, b) => b.score - a.score)[0];
}

const jobs = Object.entries(subjects).flatMap(([subjectId, subject]) => subject.entries.map((entry) => ({ subjectId, entry })));
const output = {};
const review = [];
let nextJob = 0;
let completed = 0;

async function worker() {
  while (nextJob < jobs.length) {
    const job = jobs[nextJob++];
    const query = `${job.entry.title} ${job.entry.keywords.slice(0, 3).join(' ')} ${subjectTerms[job.subjectId]}`;
    try {
      const results = await search(query);
      const chosen = chooseVideo(job.subjectId, job.entry, results);
      const key = `${job.subjectId}:${job.entry.title}`;
      if (chosen) {
        output[key] = { id: chosen.id, title: chosen.title, channel: chosen.channel, duration: chosen.duration };
        if (chosen.coverage < 0.5 || chosen.score < 10) review.push({ key, query, chosen, alternatives: results.slice(0, 5) });
      } else {
        review.push({ key, query, chosen: null, alternatives: results.slice(0, 5) });
      }
    } catch (error) {
      review.push({ key: `${job.subjectId}:${job.entry.title}`, query, error: String(error), alternatives: [] });
    }
    completed += 1;
    if (completed % 20 === 0 || completed === jobs.length) process.stdout.write(`Curated ${completed}/${jobs.length}\n`);
  }
}

await Promise.all(Array.from({ length: 12 }, worker));

Object.assign(output, {
  'cooking:Control heat without guessing': {
    id: 'nirkYf0YIRk',
    title: 'Stop Freaking Out About Cooking! (Heat Management Basics)',
    channel: 'munchin mash',
    duration: '4:23',
  },
  'cooking:Grill with direct and indirect heat': {
    id: '_jUm0svLuWQ',
    title: 'Grilling: Indirect Heat on a Charcoal Grill',
    channel: 'Epicurious',
    duration: '4:17',
  },
});

const header = `// Generated by scripts/curate-videos.mjs. Review low-confidence matches in scripts/video-review.json.\n`;
const type = `export type TopicVideo = { id: string; title: string; channel: string; duration: string };\n`;
const data = `export const topicVideos: Record<string, TopicVideo> = ${JSON.stringify(output, null, 2)};\n`;
fs.writeFileSync(new URL('../app/guide-videos.generated.ts', import.meta.url), header + type + data);
fs.writeFileSync(new URL('./video-review.json', import.meta.url), `${JSON.stringify(review, null, 2)}\n`);
process.stdout.write(`Matched ${Object.keys(output).length}/${jobs.length}; review ${review.length}.\n`);
