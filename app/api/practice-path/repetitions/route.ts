import { database } from '../../../../db';
import { cookingActionIds } from '../../../practice-path-data';
import {
  identity,
  json,
  readBoundedText,
  sameOrigin,
} from '../../journal/helpers';

export const dynamic = 'force-dynamic';
export async function POST(request: Request) {
  const user = await identity();
  if (!user) return json({ error: 'Sign in before logging repetitions.' }, 401);
  if (!sameOrigin(request))
    return json({ error: 'Request origin rejected.' }, 403);
  try {
    const text = await readBoundedText(request, 5000);
    if (text === null) return json({ error: 'Request is too large.' }, 413);
    const value = JSON.parse(text);
    if (
      value?.subject !== 'cooking' ||
      typeof value.actionId !== 'string' ||
      !cookingActionIds.has(value.actionId)
    )
      return json({ error: 'Unknown practice action.' }, 400);
    const id = crypto.randomUUID(),
      createdAt = new Date().toISOString();
    const result = await database()
      .prepare(
        'INSERT INTO practice_repetitions (id, owner, subject, action_id, created_at) SELECT ?, ?, ?, ?, ? WHERE (SELECT count(*) FROM practice_repetitions WHERE owner = ?) < 10000',
      )
      .bind(id, user.userId, 'cooking', value.actionId, createdAt, user.userId)
      .run();
    if (!result.meta.changes)
      return json({ error: 'Practice log limit reached.' }, 409);
    return json(
      { repetition: { id, action_id: value.actionId, created_at: createdAt } },
      201,
    );
  } catch {
    return json({ error: 'Repetition could not be logged.' }, 400);
  }
}
