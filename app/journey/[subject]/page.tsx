import { notFound } from 'next/navigation';
import Link from 'next/link';
import { subjects, subjectOrder, type SubjectId } from '../../atlas-data';
import { learningPath } from '../../learning-path';
import { JourneyProgress } from '../../journey-progress';
import { SubjectTheme } from '../../subject-theme';
import { CookingPracticeJourney } from '../../cooking-practice-journey';
import { chatGPTSignInPath, getChatGPTUser } from '../../chatgpt-auth';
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
  const cooking = id === 'cooking';
  const user = cooking ? await getChatGPTUser() : null;
  return (
    <>
      <SubjectTheme subjectId={id} />
      <main
        className={`journey-page ${cooking ? 'cooking-practice-page' : ''}`}
      >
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
        <p className="deep-guide-kicker">
          {cooking ? 'Hands-on progression' : 'Learn at your own pace'}
        </p>
        <h1>
          {cooking
            ? 'Cooking: practice from first controls to a signature menu'
            : `${subjects[id].name}: foundations to independent practice`}
        </h1>
        <p>
          {cooking
            ? 'Follow numbered sessions, compare one variable at a time, and collect evidence you can actually observe. Every level stays open; repetition ranges guide you but never lock your path.'
            : 'Start with the fundamentals, then work through the suggested sequence. Earlier lessons are preparation, not locked prerequisites. “Independent” is your own assessment of repeatable practice—not a certificate.'}
        </p>
        {cooking ? (
          <CookingPracticeJourney
            signedIn={!!user}
            signInPath={chatGPTSignInPath('/journey/cooking')}
          />
        ) : (
          <JourneyProgress subjectId={id} entries={learningPath(id)} />
        )}
      </main>
    </>
  );
}
