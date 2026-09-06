'use client';
import { useEffect, useState } from 'react';
import type { SubjectId } from './atlas-data';
import { subjects } from './atlas-data';
import { guideUrl } from './guide-utils';
export const workshopTitles: Record<SubjectId,string> = { cooking:'Control heat without guessing', photography:'Exposure triangle without the jargon', video:'Create a shot list that helps', drawing:'Train confident lines' };
export function LearningProgress({ subjectId }: {subjectId:SubjectId}) {
  const [records,setRecords] = useState<{title:string;stage:string}[]>([]);
  useEffect(() => {
    const update = () => { const next: {title:string;stage:string}[] = []; for (const e of subjects[subjectId].entries) { try { const r = JSON.parse(localStorage.getItem(`atlas-lesson:${subjectId}:${e.title}`) || '{}'); if (['Read','Practiced','Independent'].includes(r.stage)) next.push({title:e.title,stage:r.stage}); } catch {} } setRecords(next); };
    update(); window.addEventListener('focus',update); window.addEventListener('storage',update); return () => {window.removeEventListener('focus',update);window.removeEventListener('storage',update);};
  },[subjectId]);
  return <section className="rail-card"><h2 className="text-base font-semibold">Lesson progress</h2><div className="mt-3 flex flex-wrap gap-3 text-sm">{['Read','Practiced','Independent'].map(s => <span key={s}><strong>{records.filter(r=>r.stage===s).length}</strong> {s}</span>)}</div><p className="mt-2 text-sm text-muted-foreground">Your current self-assessed stage for each lesson, saved on this device.</p>{records.slice(-3).map(r=><a className="mt-3 block text-sm text-primary" key={r.title} href={guideUrl(subjectId,r.title)}>{r.title} <span className="text-muted-foreground">· {r.stage}</span></a>)}</section>;
}
