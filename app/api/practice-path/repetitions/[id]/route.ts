import { database } from '../../../../../db';
import { identity, json, sameOrigin } from '../../../journal/helpers';

export const dynamic = 'force-dynamic';
export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await identity();
  if (!user) return json({ error: 'Sign in required.' }, 401);
  if (!sameOrigin(request))
    return json({ error: 'Request origin rejected.' }, 403);
  const { id } = await params;
  const result = await database()
    .prepare(
      'DELETE FROM practice_repetitions WHERE id = ? AND owner = ? AND subject = ?',
    )
    .bind(id, user.userId, 'cooking')
    .run();
  if (!result.meta.changes)
    return json({ error: 'Repetition not found.' }, 404);
  return json({ removed: true });
}
