'use client';
import { useEffect,useState } from 'react';
import Link from 'next/link';
import type { AtlasEntry,SubjectId } from './atlas-data';
import { guideUrl } from './guide-utils';
export function JourneyProgress({subjectId,entries}:{subjectId:SubjectId;entries:AtlasEntry[]}){
 const [stages,setStages]=useState<Record<string,string>>({});const [loaded,setLoaded]=useState(false);
 useEffect(()=>{function update(){const data:Record<string,string>={};for(const e of entries){try{const r=JSON.parse(localStorage.getItem(`atlas-lesson:${subjectId}:${e.title}`)||'{}');if(['Read','Practiced','Independent'].includes(r.stage))data[e.title]=r.stage;}catch{}}setStages(data);setLoaded(true);}update();window.addEventListener('storage',update);return()=>window.removeEventListener('storage',update);},[subjectId,entries]);
 const next=entries.find(e=>stages[e.title]!=='Independent');
 const count=Object.values(stages).filter(s=>s==='Independent').length;
 return <><div className="journey-resume"><strong>{loaded?`${count} / ${entries.length} marked independent`:'Loading device progress…'}</strong><p>Progress is stored in this browser, separately from the library’s module checkmarks.</p>{loaded&&next?<Link href={guideUrl(subjectId,next.title)}>Suggested next: {next.title} →</Link>:loaded?<p>You have marked every lesson independent. Revisit a topic with a new constraint to test transfer.</p>:null}</div><ol className="journey-list">{entries.map((e,i)=><li key={e.title}><span className="journey-number">{String(i+1).padStart(2,'0')}</span><div><div className="text-sm text-muted-foreground">{e.category} · {e.level}</div><Link href={guideUrl(subjectId,e.title)}>{e.title}</Link><p>{e.summary}</p><small>{loaded?stages[e.title]||'Not started':'…'}</small></div></li>)}</ol></>;
}
