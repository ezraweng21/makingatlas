import { getChatGPTUser } from '../../chatgpt-auth';
import { subjects, type SubjectId } from '../../atlas-data';
export const privateHeaders = {
  'Cache-Control': 'private, no-store',
  Vary: 'Cookie',
  'X-Content-Type-Options': 'nosniff',
};
export function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: privateHeaders });
}
export async function identity() {
  return getChatGPTUser();
}
export async function readBoundedText(request: Request, limit: number) {
  const reader = request.body?.getReader();
  if (!reader) return '';
  let size = 0;
  const chunks: Uint8Array[] = [];
  while (true) {
    const part = await reader.read();
    if (part.done) break;
    size += part.value.length;
    if (size > limit) {
      await reader.cancel();
      return null;
    }
    chunks.push(part.value);
  }
  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const c of chunks) {
    bytes.set(c, offset);
    offset += c.length;
  }
  return new TextDecoder().decode(bytes);
}
export function sameOrigin(request: Request) {
  const origin = request.headers.get('origin');
  const expected =
    process.env.NODE_ENV === 'development'
      ? new URL(request.url).origin
      : 'https://making-atlas.ezraweng21.chatgpt.site';
  return (
    request.headers.get('x-atlas-request') === '1' &&
    (!origin || origin === expected)
  );
}
export function validLesson(key: string) {
  const split = key.indexOf(':');
  const id = key.slice(0, split);
  return (
    Object.hasOwn(subjects, id) &&
    subjects[id as SubjectId].entries.some(
      (e) => e.title === key.slice(split + 1),
    )
  );
}
