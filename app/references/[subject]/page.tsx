import Link from 'next/link';
import { notFound } from 'next/navigation';
import { subjects, subjectOrder, type SubjectId } from '../../atlas-data';
import { referenceSheets } from '../../reference-data';
import { SubjectTheme } from '../../subject-theme';
import {
  MistakeGallery,
  CreditedImage,
  BoxProgression,
} from '../../visual-lessons';
import { PrintButton } from '../../print-button';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
export function generateStaticParams() {
  return subjectOrder.map((subject) => ({ subject }));
}
export const metadata = { title: 'Reference desk — Making Atlas' };
export default async function References({
  params,
}: {
  params: Promise<{ subject: string }>;
}) {
  const { subject } = await params;
  if (!Object.hasOwn(subjects, subject)) notFound();
  const id = subject as SubjectId;
  const sheet = referenceSheets[id];
  return (
    <>
      <SubjectTheme subjectId={id} />
      <main className="reference-page">
        <Link
          className="text-primary underline no-print"
          href={'/?subject=' + id}
        >
          ← {subjects[id].name} library
        </Link>
        <nav className="lesson-stage-row no-print" aria-label="Reference desks">
          {subjectOrder.map((s) => (
            <Link
              key={s}
              className={
                'subject-tab ' + (s === id ? 'subject-tab-active' : '')
              }
              href={'/references/' + s}
            >
              {subjects[s].name}
            </Link>
          ))}
        </nav>
        <p className="deep-guide-kicker">Keep nearby while you work</p>
        <h1>{sheet.title}</h1>
        <p>{sheet.intro}</p>
        <div className="lesson-stage-row no-print">
          <PrintButton />
          <a
            className="secondary-link"
            href={'/references/' + id + '/download'}
            download
          >
            Download text sheet
          </a>
          {id === 'video' && (
            <a
              className="primary-link"
              href="/downloads/shot-list.csv"
              download
            >
              Download shot-list CSV
            </a>
          )}
          {id === 'drawing' && (
            <a
              className="primary-link"
              href="/downloads/drawing-practice.svg"
              download
            >
              Download drawing worksheet
            </a>
          )}
        </div>
        <Table className="reference-table">
          <TableHeader>
            <TableRow>
              {sheet.columns.map((c) => (
                <TableHead key={c}>{c}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {sheet.rows.map((row) => (
              <TableRow key={row[0]}>
                {row.map((cell, i) => (
                  <TableCell key={i}>{cell}</TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <section className="reference-exercise">
          <h2>Use the sheet</h2>
          <ol>
            {sheet.exercise.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </section>
        <div className="no-print">
          <MistakeGallery subjectId={id} />
          {id === 'photography' && (
            <CreditedImage
              asset="dof-comparison"
              caption="Greater versus narrower sharpness range: choose for the information you want to preserve."
            />
          )}
          {id === 'drawing' && <BoxProgression />}
        </div>
      </main>
    </>
  );
}
