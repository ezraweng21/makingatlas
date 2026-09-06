import { database, bucket } from '../../../../db';
import { identity, json, sameOrigin } from '../helpers';
import { imageType } from '../../../journal-contract';
export const dynamic = 'force-dynamic';
export async function POST(request: Request) {
  const user = await identity();
  if (!user) return json({ error: 'Sign in before uploading.' }, 401);
  if (!sameOrigin(request))
    return json({ error: 'Request origin rejected.' }, 403);
  const length = Number(request.headers.get('content-length') || 0);
  if (length > 2200000)
    return json({ error: 'Images must be under 2 MB.' }, 413);
  const attemptId = new URL(request.url).searchParams.get('attempt');
  if (!attemptId) return json({ error: 'Choose an attempt.' }, 400);
  const db = database();
  const attempt = await db
    .prepare('SELECT id FROM attempts WHERE id = ? AND owner = ?')
    .bind(attemptId, user.userId)
    .first();
  if (!attempt) return json({ error: 'Attempt not found.' }, 404);
  const reader = request.body?.getReader();
  if (!reader) return json({ error: 'No image received.' }, 400);
  let size = 0;
  const chunks: Uint8Array[] = [];
  while (true) {
    const part = await reader.read();
    if (part.done) break;
    size += part.value.length;
    if (size > 2000000) {
      await reader.cancel();
      return json({ error: 'Images must be under 2 MB.' }, 413);
    }
    chunks.push(part.value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.length;
  }
  const type = imageType(bytes);
  if (!type) return json({ error: 'Use a JPEG, PNG, or WebP image.' }, 415);
  const id = crypto.randomUUID(),
    key = `evidence/${id}`,
    date = new Date().toISOString();
  const filename = `practice-${id.slice(0, 8)}.${type === 'image/jpeg' ? 'jpg' : type === 'image/png' ? 'png' : 'webp'}`;
  try {
    // Reserve a per-attempt slot atomically before uploading bytes.
    const reserved = await db
      .prepare(
        'INSERT INTO evidence (id, owner, attempt_id, object_key, filename, content_type, size, created_at) SELECT ?, ?, ?, ?, ?, ?, ?, ? WHERE (SELECT count(*) FROM evidence WHERE owner = ? AND attempt_id = ?) < 2',
      )
      .bind(
        id,
        user.userId,
        attemptId,
        key,
        filename,
        type,
        size,
        date,
        user.userId,
        attemptId,
      )
      .run();
    if (!reserved.meta.changes)
      return json({ error: 'An attempt can hold two comparison images.' }, 409);
    try {
      await bucket().put(key, bytes, { httpMetadata: { contentType: type } });
    } catch {
      await db
        .prepare('DELETE FROM evidence WHERE id = ? AND owner = ?')
        .bind(id, user.userId)
        .run();
      throw new Error('Upload failed');
    }
    const retained = await db
      .prepare('SELECT id FROM evidence WHERE id = ? AND owner = ?')
      .bind(id, user.userId)
      .first();
    if (!retained) {
      await bucket().delete(key);
      return json({ error: 'The attempt was removed during upload.' }, 409);
    }
    return json(
      {
        image: {
          id,
          attempt_id: attemptId,
          filename,
          content_type: type,
          size,
        },
      },
      201,
    );
  } catch {
    return json(
      {
        error:
          'Image upload failed. The saved attempt is still available; retry its image attachment.',
      },
      503,
    );
  }
}
