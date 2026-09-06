import { database, bucket } from '../../../../db';
import { identity, json, sameOrigin } from '../helpers';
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
  const db = database();
  const row = await db
    .prepare('SELECT id FROM attempts WHERE id = ? AND owner = ?')
    .bind(id, user.userId)
    .first();
  if (!row) return json({ error: 'Attempt not found.' }, 404);
  const images = await db
    .prepare(
      'SELECT object_key FROM evidence WHERE attempt_id = ? AND owner = ?',
    )
    .bind(id, user.userId)
    .all<{ object_key: string }>();
  for (const image of images.results) await bucket().delete(image.object_key);
  await db.batch([
    db
      .prepare('DELETE FROM evidence WHERE attempt_id = ? AND owner = ?')
      .bind(id, user.userId),
    db
      .prepare('DELETE FROM attempts WHERE id = ? AND owner = ?')
      .bind(id, user.userId),
  ]);
  return json({ removed: true });
}
