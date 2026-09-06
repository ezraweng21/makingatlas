import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

import { subjectOrder, subjects, type AtlasEntry, type SubjectId } from '../app/atlas-data.ts';

type OpenverseImage = {
  id: string;
  title?: string | null;
  creator?: string | null;
  license?: string | null;
  license_version?: string | null;
  license_url?: string | null;
  foreign_landing_url?: string | null;
  thumbnail?: string | null;
  width?: number | null;
  height?: number | null;
  tags?: Array<{ name?: string | null }> | null;
};

type TopicImage = {
  src: string;
  alt: string;
  credit: string;
  source: string;
  license: string;
  assetTitle: string;
  assetId: string;
};

const root = process.cwd();
const outputDirectory = path.join(root, 'public', 'topics');
const manifestPath = path.join(root, 'app', 'topic-images.json');
const licenseFilter = 'cc0,pdm,by,by-sa';

const subjectSearchTerms: Record<SubjectId, string> = {
  cooking: 'cooking',
  photography: 'photography',
  video: 'filmmaking',
  drawing: 'drawing',
};

const queryOverrides: Record<string, string> = {
  'cooking:Control heat without guessing': 'cooking pan stove heat',
  'cooking:Season as you cook': 'chef seasoning food salt',
  'cooking:Balance flavor deliberately': 'cook tasting food seasoning',
  'cooking:Substitute by function': 'cooking ingredients substitutes',
  'cooking:How heat moves through food': 'food cooking heat science',
  'photography:Exposure triangle without the jargon': 'camera exposure aperture shutter ISO',
  'photography:Use the histogram': 'camera histogram photography screen',
  'photography:Dynamic range and highlight control': 'high contrast photography highlights shadows',
  'photography:Edit a consistent color palette': 'photo editing color grading',
  'video:Turn an idea into a scene': 'filmmaking scene production set',
  'video:Edit for cause and effect': 'film editing workstation timeline',
  'video:Edit rhythm and pacing': 'video editing timeline workstation',
  'video:Use J-cuts and L-cuts': 'video editor audio timeline',
  'video:Quality-control the final file': 'video production monitor review',
  'drawing:Train confident lines': 'artist pencil line drawing exercise',
  'drawing:See and simplify shapes': 'geometric shape drawing study',
  'drawing:Give and use critique': 'artists drawing critique studio',
  'drawing:Build a visual reference library': 'artist reference sketchbook photographs',
};

function normalizeText(value: string | null | undefined) {
  return (value ?? '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&[^;]+;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokens(value: string) {
  const stop = new Set(['about', 'after', 'before', 'build', 'choose', 'control', 'from', 'into', 'only', 'that', 'their', 'through', 'versus', 'what', 'when', 'with', 'without', 'your']);
  return value.toLowerCase().match(/[a-z0-9]+/g)?.filter((word) => word.length > 2 && !stop.has(word)) ?? [];
}

function slug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '').slice(0, 52);
}

function scoreCandidate(candidate: OpenverseImage, entry: AtlasEntry) {
  const desired = new Set(tokens(`${entry.title} ${entry.keywords.join(' ')}`));
  const candidateWords = new Set(tokens(`${candidate.title ?? ''} ${(candidate.tags ?? []).map((tag) => tag.name ?? '').join(' ')}`));
  let score = 0;
  for (const word of desired) if (candidateWords.has(word)) score += entry.title.toLowerCase().includes(word) ? 8 : 3;
  const ratio = candidate.width && candidate.height ? candidate.width / candidate.height : 1;
  if (ratio >= 1.15 && ratio <= 2.2) score += 4;
  if ((candidate.width ?? 0) >= 640) score += 2;
  if (/logo|icon|advert|poster|book page|scan|cover/i.test(candidate.title ?? '')) score -= 7;
  return score;
}

function queryFor(subjectId: SubjectId, entry: AtlasEntry) {
  const key = `${subjectId}:${entry.title}`;
  return queryOverrides[key] ?? `${subjectSearchTerms[subjectId]} ${entry.title}`;
}

function licenseUrl(candidate: OpenverseImage) {
  if (candidate.license_url) return candidate.license_url;
  if (candidate.license === 'pdm') return 'https://creativecommons.org/publicdomain/mark/1.0/';
  if (candidate.license === 'cc0') return 'https://creativecommons.org/publicdomain/zero/1.0/';
  return `https://creativecommons.org/licenses/${candidate.license ?? 'by'}/${candidate.license_version ?? '4.0'}/`;
}

async function search(query: string, page = 1) {
  const url = new URL('https://api.openverse.org/v1/images/');
  url.searchParams.set('q', query);
  url.searchParams.set('page_size', '20');
  url.searchParams.set('page', String(page));
  url.searchParams.set('license', licenseFilter);
  url.searchParams.set('mature', 'false');
  const response = await fetch(url, { headers: { 'User-Agent': 'MakingAtlas/1.0 (educational visual references)' } });
  if (!response.ok) throw new Error(`Openverse search failed (${response.status}) for ${query}`);
  const payload = (await response.json()) as { results?: OpenverseImage[] };
  return payload.results ?? [];
}

async function download(candidate: OpenverseImage) {
  if (!candidate.thumbnail) throw new Error('Missing thumbnail URL');
  const response = await fetch(candidate.thumbnail, { headers: { 'User-Agent': 'MakingAtlas/1.0 (educational visual references)' }, redirect: 'follow' });
  if (!response.ok) throw new Error(`Thumbnail failed (${response.status})`);
  const contentType = response.headers.get('content-type')?.split(';')[0] ?? '';
  if (!/^image\/(jpeg|png|webp)$/.test(contentType)) throw new Error(`Unsupported thumbnail type: ${contentType}`);
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length < 4_000) throw new Error('Thumbnail is unexpectedly small');
  return { bytes, extension: contentType === 'image/png' ? 'png' : contentType === 'image/webp' ? 'webp' : 'jpg' };
}

async function loadManifest() {
  try {
    return JSON.parse(await readFile(manifestPath, 'utf8')) as Record<string, TopicImage>;
  } catch {
    return {};
  }
}

async function main() {
  await mkdir(outputDirectory, { recursive: true });
  const manifest = await loadManifest();
  const usedIds = new Set(Object.values(manifest).map((item) => item.assetId));
  const usedHashes = new Set<string>();
  for (const item of Object.values(manifest)) {
    try {
      const bytes = await readFile(path.join(root, 'public', item.src.replace(/^\//, '')));
      usedHashes.add(createHash('sha256').update(bytes).digest('hex'));
    } catch {
      // A missing local file is refetched below.
    }
  }

  const topics = subjectOrder.flatMap((subjectId) => subjects[subjectId].entries.map((entry) => ({ subjectId, entry })));
  let completed = Object.keys(manifest).length;

  for (const { subjectId, entry } of topics) {
    const key = `${subjectId}:${entry.title}`;
    const existing = manifest[key];
    if (existing) {
      try {
        await readFile(path.join(root, 'public', existing.src.replace(/^\//, '')));
        continue;
      } catch {
        delete manifest[key];
        usedIds.delete(existing.assetId);
      }
    }

    const primaryQuery = queryFor(subjectId, entry);
    const queryVariants = [
      primaryQuery,
      `${subjectSearchTerms[subjectId]} ${entry.keywords[0]}`,
      `${subjectSearchTerms[subjectId]} ${entry.keywords[1] ?? entry.kind}`,
      `${subjectSearchTerms[subjectId]} ${entry.category}`,
      subjectSearchTerms[subjectId],
    ];
    let saved = false;

    for (let variantIndex = 0; variantIndex < queryVariants.length && !saved; variantIndex += 1) {
      const page = variantIndex === 2 ? 1 + (tokens(entry.title).join('').length % 5) : 1;
      let candidates: OpenverseImage[] = [];
      try {
        candidates = (await search(queryVariants[variantIndex], page))
          .filter((candidate) => candidate.id && candidate.thumbnail && candidate.foreign_landing_url && !usedIds.has(candidate.id))
          .sort((a, b) => scoreCandidate(b, entry) - scoreCandidate(a, entry));
      } catch (error) {
        console.warn(`Search retry for ${key}: ${String(error)}`);
        await new Promise((resolve) => setTimeout(resolve, 1200));
        continue;
      }

      for (const candidate of candidates) {
        try {
          const { bytes, extension } = await download(candidate);
          const hash = createHash('sha256').update(bytes).digest('hex');
          if (usedHashes.has(hash)) continue;
          const fileName = `${subjectId}-${String(subjects[subjectId].entries.indexOf(entry) + 1).padStart(2, '0')}-${slug(entry.title)}.${extension}`;
          const diskPath = path.join(outputDirectory, fileName);
          await writeFile(diskPath, bytes);
          const assetTitle = normalizeText(candidate.title) || `${entry.title} reference image`;
          const creator = normalizeText(candidate.creator) || 'Unknown creator';
          const licenseName = (candidate.license ?? 'CC').toUpperCase();
          manifest[key] = {
            src: `/topics/${fileName}`,
            alt: `Reference image for ${entry.title}: ${assetTitle}`,
            credit: `${creator} · ${licenseName}${candidate.license_version ? ` ${candidate.license_version}` : ''}`,
            source: candidate.foreign_landing_url!,
            license: licenseUrl(candidate),
            assetTitle,
            assetId: candidate.id,
          };
          usedIds.add(candidate.id);
          usedHashes.add(hash);
          completed += 1;
          saved = true;
          if (completed % 10 === 0 || completed === topics.length) console.log(`${completed}/${topics.length} unique topic images saved`);
          await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
          break;
        } catch {
          // Try the next licensed candidate.
        }
      }
    }

    if (!saved) throw new Error(`No usable unique image found for ${key}`);
  }

  const ids = Object.values(manifest).map((item) => item.assetId);
  if (Object.keys(manifest).length !== topics.length || new Set(ids).size !== ids.length) {
    throw new Error('Coverage or uniqueness audit failed after download');
  }
  console.log(`Complete: ${topics.length} topics, ${new Set(ids).size} unique source images.`);
}

main().catch(async (error) => {
  console.error(error);
  process.exitCode = 1;
});
