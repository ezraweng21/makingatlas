import { SubjectId, subjects } from './atlas-data';

export function guideSlug(title: string) {
  return title
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function guideUrl(subjectId: SubjectId, title: string) {
  return `/guides/${subjectId}/${guideSlug(title)}`;
}

export function findGuide(subjectId: string, slug: string) {
  if (!Object.prototype.hasOwnProperty.call(subjects, subjectId)) return null;
  const id = subjectId as SubjectId;
  const entry = subjects[id].entries.find((candidate) => guideSlug(candidate.title) === slug);
  return entry ? { subjectId: id, subject: subjects[id], entry } : null;
}
