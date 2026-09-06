import type { AtlasEntry } from './atlas-data';
import { fieldLabs } from './field-lessons';
const lessonText = Object.fromEntries(Object.entries(fieldLabs).map(([key,lab])=>[key.slice(key.indexOf(':')+1),lab.join(' ').toLowerCase()]));
const stop = new Set(['the','my','is','are','why','how','does','do','a','an','to','of','and','with','i','it','looks','look','make','get']);
const aliases: Record<string,string[]> = { watery:['moisture','steam','sauce'], blurry:['blur','focus','shutter'], echoey:['echo','room','audio'], flat:['value','shadow','form','light'], bland:['season','salt','flavor'], burnt:['burn','heat'], dark:['exposure','light'], shaky:['movement','stability','handheld'], stiff:['gesture','figure'], noisy:['noise','iso','audio'] };
export function searchScore(entry: AtlasEntry, query: string) {
  if (!query.trim()) return 1;
  const title = entry.title.toLowerCase();
  const haystack = `${title} ${entry.category} ${entry.summary} ${entry.keywords.join(' ')} ${entry.points.join(' ')} ${lessonText[entry.title] || ''}`.toLowerCase();
  const words = query.toLowerCase().split(/\W+/).filter(w => w.length > 1 && !stop.has(w));
  const score = words.reduce((n,w) => n + (title.includes(w) ? 5 : haystack.includes(w) ? 2 : 0) + (aliases[w] || []).reduce((m,a) => m + (haystack.includes(a) ? 1 : 0),0),0);
  const intentMatches: [RegExp,string][] = [
    [/mushroom.*water|water.*mushroom/i,'Sauté without steaming'],
    [/background.*blur|blur.*background/i,'Depth of field in practice'],
    [/echoey|echo/i,'Reduce room echo at the source'],
    [/drawing.*flat|flat.*drawing/i,'Shade form, not symbols'],
  ];
  return score + (title.includes(query.toLowerCase()) ? 12 : 0) + (intentMatches.some(([pattern,target])=>pattern.test(query) && entry.title===target) ? 15 : 0);
}
export function learningIntent(entry: AtlasEntry) {
  if (entry.category === 'Troubleshooting' || entry.kind === 'Fix') return 'Fix';
  if (/project|capstone|recipe/i.test(entry.kind)) return 'Practice';
  if (/reference|map|function/i.test(entry.kind) || entry.category === 'Ingredients') return 'Reference';
  return 'Learn';
}
