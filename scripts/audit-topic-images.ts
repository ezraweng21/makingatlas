import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import path from 'node:path';

import { subjectOrder, subjects } from '../app/atlas-data.ts';
import manifest from '../app/topic-images.json' with { type: 'json' };

const expectedKeys = subjectOrder.flatMap((subjectId) => subjects[subjectId].entries.map((entry) => `${subjectId}:${entry.title}`));
const images = manifest as Record<string, { src: string; alt: string; credit: string; source: string; license: string; assetId: string }>;
const errors: string[] = [];
const hashes = new Map<string, string>();
const assetIds = new Map<string, string>();

for (const key of expectedKeys) {
  const image = images[key];
  if (!image) {
    errors.push(`Missing image: ${key}`);
    continue;
  }
  if (!image.alt || !image.credit || !image.source || !image.license) errors.push(`Incomplete attribution: ${key}`);
  if (assetIds.has(image.assetId)) errors.push(`Repeated source image: ${key} and ${assetIds.get(image.assetId)}`);
  assetIds.set(image.assetId, key);

  try {
    const bytes = await readFile(path.join(process.cwd(), 'public', image.src.replace(/^\//, '')));
    const hash = createHash('sha256').update(bytes).digest('hex');
    if (hashes.has(hash)) errors.push(`Byte-identical files: ${key} and ${hashes.get(hash)}`);
    hashes.set(hash, key);
  } catch {
    errors.push(`Missing local file: ${key}`);
  }
}

for (const key of Object.keys(images)) if (!expectedKeys.includes(key)) errors.push(`Unknown manifest topic: ${key}`);

if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`${expectedKeys.length}/${expectedKeys.length} topics covered; ${assetIds.size} unique source IDs; ${hashes.size} unique files.`);
}
