import { notFound } from 'next/navigation';
import Link from 'next/link';
import { subjects, subjectOrder, type SubjectId } from '../../atlas-data';
import { SubjectTheme } from '../../subject-theme';
import { PracticeJourney } from '../../cooking-practice-journey';
import { chatGPTSignInPath, getChatGPTUser } from '../../chatgpt-auth';
import { practicePaths } from '../../practice-path-registry';
export function generateStaticParams() {
  return subjectOrder.map((subject) => ({ subject }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ subject: string }>;
}) {
  const { subject } = await params;
  return {
    title: `${Object.hasOwn(subjects, subject) ? subjects[subject as SubjectId].name : 'Learning'} path — Making Atlas`,
  };
}
export default async function JourneyPage({
  params,
}: {
  params: Promise<{ subject: string }>;
}) {
  const { subject } = await params;
  if (!Object.hasOwn(subjects, subject)) notFound();
  const id = subject as SubjectId;
  const path = practicePaths[id];
  const user = await getChatGPTUser();
  const introductions: Record<SubjectId, string> = {
    cooking:
      'Follow numbered sessions, compare one variable at a time, and collect evidence you can actually observe.',
    drawing:
      'Build control through exact drawing drills, comparison pages, correction loops, memory tests, and finished-work transfers.',
    photography:
      'Build camera judgment through controlled shooting studies, contact sheets, reshoots, sequences, and complete series.',
    video:
      'Progress through planning, camera, sound, continuity, editing, delivery, and increasingly complete productions.',
  };
  return (
    <>
      <SubjectTheme subjectId={id} />
      <main className="journey-page cooking-practice-page">
        <Link href={`/?subject=${id}`} className="text-primary underline">
          ← {subjects[id].name} library
        </Link>
        <nav className="lesson-stage-row" aria-label="Learning paths">
          {subjectOrder.map((s) => (
            <Link
              className={`subject-tab ${s === id ? 'subject-tab-active' : ''}`}
              key={s}
              href={`/journey/${s}`}
            >
              {subjects[s].name}
            </Link>
          ))}
        </nav>
        <p className="deep-guide-kicker">Hands-on progression</p>
        <h1>
          {subjects[id].name}: practice from foundations to independent work
        </h1>
        <p>
          {introductions[id]} Every level stays open; repetition ranges guide
          you but never lock your path.
        </p>
        <PracticeJourney
          path={path}
          signedIn={!!user}
          signInPath={chatGPTSignInPath(`/journey/${id}`)}
        />
      </main>
    </>
  );
}
