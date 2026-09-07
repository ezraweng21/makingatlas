import Link from 'next/link';
import {
  getChatGPTUser,
  chatGPTSignInPath,
  chatGPTSignOutPath,
} from '../chatgpt-auth';
import { CloudJournal } from '../private-journal';
import { validLesson } from '../api/journal/helpers';
import { findPracticeAction } from '../practice-path-registry';
export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Private practice journal — Making Atlas',
  robots: { index: false, follow: false },
};
export default async function JournalPage({
  searchParams,
}: {
  searchParams: Promise<{ lesson?: string; pathAction?: string }>;
}) {
  const query = await searchParams;
  const lesson =
    typeof query.lesson === 'string' && validLesson(query.lesson)
      ? query.lesson
      : undefined;
  const pathAction =
    typeof query.pathAction === 'string' &&
    findPracticeAction(query.pathAction)?.path.subject === lesson?.split(':')[0]
      ? query.pathAction
      : undefined;
  return <JournalAccount lesson={lesson} pathAction={pathAction} />;
}
async function JournalAccount({
  lesson,
  pathAction,
}: {
  lesson?: string;
  pathAction?: string;
}) {
  const user = await getChatGPTUser();
  const returnTo =
    '/journal' +
    (lesson
      ? '?lesson=' +
        encodeURIComponent(lesson) +
        (pathAction ? '&pathAction=' + encodeURIComponent(pathAction) : '')
      : '');
  return (
    <main className="journal-page">
      <Link href="/" className="text-primary underline">
        ← Making Atlas
      </Link>
      <h1>Your private practice journal</h1>
      {user ? (
        <>
          <div className="account-bar">
            <span>Signed in as {user.displayName}</span>
            <a href={chatGPTSignOutPath('/journal')} target="_top">
              Sign out
            </a>
          </div>
          <p>
            Only your signed-in account can access these records and images.
            They are stored online, separate from the public lessons. Older
            device-only notes are not automatically uploaded.
          </p>
          <CloudJournal lesson={lesson} pathAction={pathAction} />
        </>
      ) : (
        <div className="journal-signin">
          <p>
            Sign in to save attempts and comparison photos privately, and access
            them on your other devices.
          </p>
          <a
            className="primary-link"
            href={chatGPTSignInPath(returnTo)}
            target="_top"
          >
            Sign in with ChatGPT
          </a>
          <p className="text-sm">
            This uses sign-in only—not the paid OpenAI API or an AI chatbot.
          </p>
        </div>
      )}
    </main>
  );
}
