import { database } from '../../../db';
import {
  type PracticeStatus,
  type SessionPace,
} from '../../practice-path-data';
import {
  findPracticeAction,
  validPracticeSubject,
} from '../../practice-path-registry';
import {
  identity,
  json,
  readBoundedText,
  sameOrigin,
} from '../journal/helpers';

export const dynamic = 'force-dynamic';
const paces = new Set<SessionPace>(['short', 'standard', 'deep']);
const statuses = new Set<PracticeStatus>([
  'Practicing',
  'Ready',
  'Paused',
  'Revisit',
]);

export async function GET(request: Request) {
  const user = await identity();
  if (!user)
    return json({ error: 'Sign in to load saved practice progress.' }, 401);
  const subject = new URL(request.url).searchParams.get('subject');
  if (!validPracticeSubject(subject))
    return json({ error: 'Unknown practice path.' }, 400);
  try {
    const db = database();
    const [settings, states, repetitions, journal] = await Promise.all([
      db
        .prepare(
          'SELECT pace FROM practice_path_settings WHERE owner = ? AND subject = ?',
        )
        .bind(user.userId, subject)
        .first<{ pace: SessionPace }>(),
      db
        .prepare(
          'SELECT action_id, status, reflection, updated_at FROM practice_action_states WHERE owner = ? AND subject = ?',
        )
        .bind(user.userId, subject)
        .all(),
      db
        .prepare(
          'SELECT id, action_id, created_at FROM practice_repetitions WHERE owner = ? AND subject = ? ORDER BY created_at',
        )
        .bind(user.userId, subject)
        .all(),
      db
        .prepare(
          'SELECT id, path_action_id, created_at FROM attempts WHERE owner = ? AND path_action_id LIKE ? ORDER BY created_at',
        )
        .bind(user.userId, `${subject}-%`)
        .all(),
    ]);
    return json({
      pace: settings?.pace ?? 'standard',
      states: states.results,
      repetitions: repetitions.results,
      journalRepetitions: journal.results,
    });
  } catch {
    return json(
      { error: 'Practice progress could not be loaded. Please try again.' },
      503,
    );
  }
}

export async function PATCH(request: Request) {
  const user = await identity();
  if (!user) return json({ error: 'Sign in before saving.' }, 401);
  if (!sameOrigin(request))
    return json({ error: 'Request origin rejected.' }, 403);
  try {
    const text = await readBoundedText(request, 10000);
    if (text === null) return json({ error: 'Update is too large.' }, 413);
    const value = JSON.parse(text);
    if (!validPracticeSubject(value?.subject))
      return json({ error: 'Unknown practice path.' }, 400);
    const now = new Date().toISOString();
    if (typeof value.pace === 'string') {
      if (!paces.has(value.pace))
        return json({ error: 'Unknown session length.' }, 400);
      await database()
        .prepare(
          'INSERT INTO practice_path_settings (owner, subject, pace, updated_at) VALUES (?, ?, ?, ?) ON CONFLICT(owner, subject) DO UPDATE SET pace = excluded.pace, updated_at = excluded.updated_at',
        )
        .bind(user.userId, value.subject, value.pace, now)
        .run();
      return json({ pace: value.pace });
    }
    if (
      typeof value.actionId !== 'string' ||
      findPracticeAction(value.actionId)?.path.subject !== value.subject ||
      !statuses.has(value.status)
    )
      return json({ error: 'Unknown action or status.' }, 400);
    const reflection =
      typeof value.reflection === 'string' ? value.reflection.trim() : '';
    if (reflection.length > 2000)
      return json(
        { error: 'Reflection must be 2,000 characters or fewer.' },
        400,
      );
    await database()
      .prepare(
        'INSERT INTO practice_action_states (owner, subject, action_id, status, reflection, updated_at) VALUES (?, ?, ?, ?, ?, ?) ON CONFLICT(owner, subject, action_id) DO UPDATE SET status = excluded.status, reflection = excluded.reflection, updated_at = excluded.updated_at',
      )
      .bind(
        user.userId,
        value.subject,
        value.actionId,
        value.status,
        reflection,
        now,
      )
      .run();
    return json({
      state: {
        action_id: value.actionId,
        status: value.status,
        reflection,
        updated_at: now,
      },
    });
  } catch {
    return json({ error: 'Practice progress could not be saved.' }, 400);
  }
}
