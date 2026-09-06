import { database, bucket } from '../../../../../db';
import { identity, json, privateHeaders, sameOrigin } from '../../helpers';
export const dynamic = 'force-dynamic';
export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const user = await identity();
  if (!user) return json({ error: 'Sign in to view this image.' }, 401);
  const { id } = await params;
  const row = await database()
    .prepare(
      'SELECT object_key, content_type, filename FROM evidence WHERE id = ? AND owner = ?',
    )
    .bind(id, user.userId)
    .first<{ object_key: string; content_type: string; filename: string }>();
  if (!row) return json({ error: 'Image not found.' }, 404);
  const object = await bucket().get(row.object_key);
  if (!object) return json({ error: 'Image not found.' }, 404);
  return new Response(object.body, {
    headers: {
      ...privateHeaders,
      'Content-Type': row.content_type,
      'Content-Security-Policy': "default-src 'none'; sandbox",
      'Content-Disposition': `${new URL(request.url).searchParams.has('download') ? 'attachment' : 'inline'}; filename="${row.filename}"`,
    },
  });
}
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
    .prepare('SELECT object_key FROM evidence WHERE id = ? AND owner = ?')
    .bind(id, user.userId)
    .first<{ object_key: string }>();
  if (!row) return json({ error: 'Image not found.' }, 404);
  await bucket().delete(row.object_key);
  await db
    .prepare('DELETE FROM evidence WHERE id = ? AND owner = ?')
    .bind(id, user.userId)
    .run();
  return json({ removed: true });
}
