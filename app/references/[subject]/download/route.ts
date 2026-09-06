import { referenceSheets } from '../../../reference-data';
import type { SubjectId } from '../../../atlas-data';
export async function GET(
  _request: Request,
  { params }: { params: Promise<{ subject: string }> },
) {
  const { subject } = await params;
  if (!Object.hasOwn(referenceSheets, subject))
    return new Response('Not found', { status: 404 });
  const sheet = referenceSheets[subject as SubjectId];
  const text = [
    sheet.title,
    sheet.intro,
    '',
    ...sheet.rows.map(
      (row) => row.map((v, i) => sheet.columns[i] + ': ' + v).join('\n') + '\n',
    ),
    'PRACTICE',
    ...sheet.exercise,
  ].join('\n');
  return new Response(text, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Content-Disposition': `attachment; filename="making-atlas-${subject}-reference.txt"`,
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
