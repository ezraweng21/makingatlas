import Link from 'next/link';
import { notFound } from 'next/navigation';
import { findGuide, guideUrl } from '../../../guide-utils';
import { createDeepGuide } from '../../../deep-guide-content';
import { SubjectTheme } from '../../../subject-theme';
import { PracticeChecklist } from '../../../practice-checklist';
export const metadata = { title: 'Focused practice — Making Atlas' };
export default async function PracticePage({
  params,
}: {
  params: Promise<{ subject: string; slug: string }>;
}) {
  const { subject, slug } = await params;
  const found = findGuide(subject, slug);
  if (!found) notFound();
  const { entry, subjectId } = found;
  const guide = createDeepGuide(subjectId, entry);
  const key = `${subjectId}:${entry.title}`;
  return (
    <>
      <SubjectTheme subjectId={subjectId} />
      <main className="practice-page">
        <Link
          href={guideUrl(subjectId, entry.title)}
          className="text-primary underline"
        >
          ← Full explanation
        </Link>
        <p className="deep-guide-kicker mt-6">Focus mode</p>
        <h1>{entry.title}</h1>
        <section className="focus-equipment">
          <h2>Have ready</h2>
          <p>{guide.practice.setup}</p>
        </section>
        <PracticeChecklist steps={guide.practice.rounds} />
        <section className="focus-checkpoint">
          <h2>Check the result</h2>
          {guide.practice.evidence.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </section>
        <div className="lesson-stage-row">
          <Link
            className="primary-link"
            href={'/journal?lesson=' + encodeURIComponent(key)}
          >
            Record attempt + photos
          </Link>
          <Link
            className="secondary-link"
            href={guideUrl(subjectId, entry.title) + '#my-practice'}
          >
            Device-only notes
          </Link>
          <Link className="secondary-link" href={'/references/' + subjectId}>
            Quick references
          </Link>
        </div>
      </main>
    </>
  );
}
