import { database } from '../../../db';
import {
  identity,
  json,
  sameOrigin,
  validLesson,
  readBoundedText,
} from './helpers';
import { validDraft } from '../../journal-contract';
import { findPracticeAction } from '../../practice-path-registry';
export const dynamic = 'force-dynamic';
export async function GET(request: Request) {
  const user = await identity();
  if (!user)
    return json({ error: 'Sign in to open your private journal.' }, 401);
  const lesson = new URL(request.url).searchParams.get('lesson');
  if (lesson && !validLesson(lesson))
    return json({ error: 'Unknown lesson.' }, 400);
  try {
    const db = database();
    const data = lesson
      ? await db
          .prepare(
            'SELECT id, lesson, setup, prediction, change, result, next, path_action_id, created_at FROM attempts WHERE owner = ? AND lesson = ? ORDER BY created_at DESC LIMIT 100',
          )
          .bind(user.userId, lesson)
          .all()
      : await db
          .prepare(
            'SELECT id, lesson, setup, prediction, change, result, next, path_action_id, created_at FROM attempts WHERE owner = ? ORDER BY created_at DESC LIMIT 500',
          )
          .bind(user.userId)
          .all();
    const images = await db
      .prepare(
        'SELECT id, attempt_id, filename, content_type, size FROM evidence WHERE owner = ? ORDER BY created_at',
      )
      .bind(user.userId)
      .all();
    return json({
      attempts: data.results.map((a) => ({
        ...a,
        images: images.results.filter((i) => i.attempt_id === a.id),
      })),
    });
  } catch {
    return json(
      { error: 'Your journal could not be loaded. Please try again.' },
      503,
    );
  }
}
export async function POST(request: Request) {
  const user = await identity();
  if (!user) return json({ error: 'Sign in before saving.' }, 401);
  if (!sameOrigin(request))
    return json({ error: 'Request origin rejected.' }, 403);
  if (Number(request.headers.get('content-length') || 0) > 150000)
    return json({ error: 'Attempt is too large.' }, 413);
  try {
    const text = await readBoundedText(request, 150000);
    if (text === null) return json({ error: 'Attempt is too large.' }, 413);
    const value = JSON.parse(text);
    const lesson = typeof value?.lesson === 'string' ? value.lesson : '';
    const pathActionId =
      typeof value?.pathActionId === 'string' ? value.pathActionId : null;
    const linkedAction = pathActionId ? findPracticeAction(pathActionId) : null;
    if (
      !validDraft(value) ||
      !validLesson(lesson) ||
      (pathActionId !== null &&
        (!linkedAction ||
          !lesson.startsWith(`${linkedAction.path.subject}:`) ||
          !linkedAction.action.lessonReferences.includes(
            lesson.slice(lesson.indexOf(':') + 1),
          )))
    )
      return json(
        {
          error:
            'Choose a lesson and provide a setup and result. Each field allows 5,000 characters.',
        },
        400,
      );
    const id = crypto.randomUUID(),
      date = new Date().toISOString();
    const result = await database()
      .prepare(
        'INSERT INTO attempts (id, owner, lesson, setup, prediction, change, result, next, path_action_id, created_at) SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ? WHERE (SELECT count(*) FROM attempts WHERE owner = ?) < 500 AND (SELECT count(*) FROM attempts WHERE owner = ? AND lesson = ?) < 100',
      )
      .bind(
        id,
        user.userId,
        lesson,
        value.setup,
        value.prediction,
        value.change,
        value.result,
        value.next,
        pathActionId,
        date,
        user.userId,
        user.userId,
        lesson,
      )
      .run();
    if (!result.meta.changes)
      return json(
        {
          error:
            'Journal limit reached: 100 attempts per lesson, 500 per account. Export and remove old attempts to make room.',
        },
        409,
      );
    return json(
      {
        attempt: {
          id,
          lesson: lesson,
          setup: value.setup,
          prediction: value.prediction,
          change: value.change,
          result: value.result,
          next: value.next,
          path_action_id: pathActionId,
          created_at: date,
          images: [],
        },
      },
      201,
    );
  } catch {
    return json(
      {
        error:
          'The attempt could not be saved. Your draft has not been cleared.',
      },
      400,
    );
  }
}
