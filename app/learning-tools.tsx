'use client';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import type { SubjectId } from './atlas-data';
import { ExposureLab } from './lesson-workspace';

export function KnowledgeCheck({questions}:{questions:{question:string;answer:string}[]}) {
 const [responses,setResponses]=useState<Record<number,string>>({});
 const [revealed,setRevealed]=useState<Record<number,boolean>>({});
 return <div className="knowledge-check"><p className="text-muted-foreground">Answer from memory, then compare with the explanation. This is self-review, not automated grading. Draft answers clear when you leave; save useful observations in your practice notes.</p>{questions.map((q,i)=><div key={q.question} className="check-question"><label htmlFor={`check-${i}`}><span className="question-number">{i+1}</span>{q.question}</label><textarea id={`check-${i}`} className="lesson-notes" value={responses[i]||''} onChange={e=>{setResponses({...responses,[i]:e.target.value});}} placeholder="Explain your reasoning in your own words…"/><Button variant="outline" onClick={()=>setRevealed({...revealed,[i]:!revealed[i]})}>{revealed[i]?'Hide explanation':'Compare with explanation'}</Button>{revealed[i]&&<div className="check-answer" aria-live="polite"><p>{q.answer}</p><p className="text-sm text-muted-foreground">Check: Did you explain the cause, name visible evidence, and describe the adjustment? Revise your answer if one is missing.</p></div>}</div>)}</div>;
}

type Attempt={id:string;date:string;setup:string;prediction:string;change:string;result:string;next:string};
const blank={setup:'',prediction:'',change:'',result:'',next:''};
export function PracticeJournal({lessonKey}:{lessonKey:string}) {
 const [attempts,setAttempts]=useState<Attempt[]>([]);
 const [draft,setDraft]=useState(blank);
 const [ready,setReady]=useState(false);
 const [message,setMessage]=useState('');
 const storageKey=`atlas-attempts:${lessonKey}`;
 useEffect(()=>{try{const a=JSON.parse(localStorage.getItem(storageKey)||'[]');if(Array.isArray(a))setAttempts(a.filter(x=>x&&typeof x.id==='string'&&typeof x.result==='string').slice(0,100));}catch{setMessage('Saved attempts could not be loaded.');}setReady(true);},[storageKey]);
 function submit(e:React.FormEvent){e.preventDefault();const next=[{...draft,id:crypto.randomUUID(),date:new Date().toISOString()},...attempts].slice(0,100);try{localStorage.setItem(storageKey,JSON.stringify(next));setAttempts(next);setDraft(blank);setMessage('Attempt saved on this device.');}catch{setMessage('Storage is unavailable. Copy the draft before leaving.');}}
 function download(){const blob=new Blob([JSON.stringify({lesson:lessonKey,exportedAt:new Date().toISOString(),attempts},null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='making-atlas-practice.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
 const labels={setup:'Setup / baseline',prediction:'What do you predict?',change:'One change you will test',result:'What actually happened?',next:'Next adjustment'};
 return <section className="deep-guide-section" id="device-journal"><p className="deep-guide-kicker">Device-only records</p><h2>Previous browser journal</h2><p className="text-muted-foreground">These attempts stay in this browser. The new private journal above saves online. Export these records before clearing browser data.</p><form onSubmit={submit} className="attempt-form">{(Object.keys(blank) as (keyof typeof blank)[]).map(k=><label key={k}>{labels[k]}<textarea required={k==='result'||k==='setup'} maxLength={5000} className="lesson-notes" value={draft[k]} onChange={e=>setDraft({...draft,[k]:e.target.value})}/></label>)}<Button disabled={!ready||!draft.result.trim()||!draft.setup.trim()}>Save on this device</Button></form><p role="status">{message}</p>{attempts.length>0&&<><div className="lesson-stage-row"><Button variant="outline" onClick={download}>Export device attempts</Button><span className="text-sm text-muted-foreground">{attempts.length} saved</span></div>{attempts.map((a,i)=><details className="lesson-disclosure" key={a.id}><summary>Attempt {attempts.length-i} · {a.date.slice(0,10)} · {a.result.slice(0,70)}{a.result.length>70?'…':''}</summary><dl>{(Object.keys(blank) as (keyof typeof blank)[]).map(k=><div key={k}><dt className="font-semibold">{labels[k]}</dt><dd className="whitespace-pre-wrap mb-4">{a[k]||'Not recorded'}</dd></div>)}</dl></details>)}</>}</section>;
}

function HeatDecisionLab(){
 const cases=[
  {label:'Pale + water pooling',title:'Make room for evaporation',text:'A wet surface cannot brown effectively while water keeps collecting. Reduce crowding or cook in batches; let the visible liquid evaporate before expecting color. More burner power alone may burn exposed patches while the rest steams.',steps:['Water collecting','Evaporation','Dryer surface','Browning can develop']},
  {label:'Dark edges + firm center',title:'Slow the outside; give the center time',text:'The surface is changing faster than the center. Reduce heat or move the pan off the burner briefly. Depending on the recipe, a gentler covered or oven finish may help. Next time, adjust thickness or starting heat. Do not infer food safety from color.',steps:['Fast surface heating','Early dark edges','Reduce input','Check the center']},
  {label:'Food browns too quickly after drying',title:'Account for stored heat',text:'Once surface water evaporates, less incoming energy is spent turning water into steam. The same burner setting can now produce much faster browning. Reduce input before the transition, and move a heavy pan off heat if the burner adjustment is too slow.',steps:['Water evaporates','Surface dries','Temperature rises','Reduce heat early']},
 ];
 const [selected,setSelected]=useState(0);const c=cases[selected];
 return <div className="instruction-lab"><h3>Heat decision lab</h3><p>Choose what you observe. This is a decision model, not a temperature or food-safety calculator.</p><div className="lesson-stage-row">{cases.map((v,i)=><Button key={v.label} variant={i===selected?'default':'outline'} aria-pressed={i===selected} onClick={()=>setSelected(i)} className="h-auto whitespace-normal">{v.label}</Button>)}</div><div className="process-diagram" aria-label="Cause and response sequence">{c.steps.map((s,i)=><div key={s}><span>{i+1}</span>{s}</div>)}</div><div aria-live="polite"><h4>{c.title}</h4><p>{c.text}</p></div></div>;
}
function CutLab(){
 const [cut,setCut]=useState<'straight'|'J'|'L'>('straight');
 const audioCut=cut==='J'?3:cut==='L'?7:5;
 return <div className="instruction-lab"><h3>See a split edit</h3><p>The picture changes from A to B at 5 seconds. Change when the sound switches. This diagram represents timing; it does not play media.</p><div className="lesson-stage-row">{(['straight','J','L'] as const).map(c=><Button key={c} variant={cut===c?'default':'outline'} aria-pressed={cut===c} onClick={()=>setCut(c)}>{c==='straight'?'Straight cut':`${c}-cut`}</Button>)}</div><div className="timeline-scale"><span>0 s</span><span>5 s</span><span>10 s</span></div><p className="text-sm font-semibold">Picture</p><div className="timeline-track"><div style={{width:'50%'}}>A</div><div style={{width:'50%'}}>B</div></div><p className="text-sm font-semibold">Sound</p><div className="timeline-track"><div style={{width:`${audioCut*10}%`}}>A</div><div style={{width:`${100-audioCut*10}%`}}>B</div></div><p aria-live="polite">{cut==='J'?'J-cut: B’s sound arrives at 3 s, before its picture at 5 s. It can lead us into a new scene or let a reply begin over the listener.':cut==='L'?'L-cut: A’s sound continues until 7 s, after the picture changes at 5 s. It can preserve a spoken thought while showing the reaction.':'Straight cut: picture and sound switch together at 5 s. Useful when you want an immediate, unified change.'}</p><p>Try this in your editor using two compatible clips. Preserve dialogue meaning; do not move responses to imply an exchange that did not happen.</p></div>;
}
function ValueLab(){
 const [value,setValue]=useState<number|null>(null);
 return <div className="instruction-lab"><h3>Compare value, not color names</h3><p>Select the middle value in this five-step digital scale, then check your choice. Real graphite and display conditions will differ.</p><div className="value-swatches">{[245,190,135,80,25].map((v,i)=><Button key={v} style={{background:`rgb(${v},${v},${v})`,color:i<3?'#111':'#fff'}} aria-label={`Value patch ${i+1}`} aria-pressed={value===i} onClick={()=>setValue(i)}>{i+1}</Button>)}</div>{value!==null&&<p aria-live="polite">{value===2?'Yes: patch 3 is the middle step in this ordered scale.':'Patch 3 is the intended middle step. Compare your selection with both endpoints, not just its immediate neighbor.'} Now make five patches on paper. Judge the visual spacing, not equal pencil pressure.</p>}</div>;
}
function PerspectiveLab(){
 const [horizon,setHorizon]=useState(90);
 return <div className="instruction-lab"><h3>One-point construction: change eye level</h3><p>Move the horizon. The four depth-edge guides converge to the same point; the front rectangle remains parallel to the picture plane.</p><label id="horizon-label" className="block mb-4">Horizon height: {horizon}</label><Slider aria-labelledby="horizon-label" min={30} max={150} value={[horizon]} onValueChange={v=>setHorizon(Array.isArray(v)?v[0]:v)}/><svg viewBox="0 0 400 220" role="img" aria-label="Front rectangle with four depth guides converging to a vanishing point on an adjustable horizon" className="perspective-diagram"><line x1="0" y1={horizon} x2="400" y2={horizon} stroke="currentColor" strokeDasharray="5 5"/>{[[70,120],[170,120],[70,200],[170,200]].map(([x,y])=><line key={`${x}-${y}`} x1={x} y1={y} x2="290" y2={horizon} stroke="var(--primary)" opacity=".7"/>)}<rect x="70" y="120" width="100" height="80" fill="var(--card)" stroke="currentColor" strokeWidth="2"/><circle cx="290" cy={horizon} r="4" fill="var(--primary)"/><text x="300" y={horizon-10} fill="currentColor" fontSize="14">VP</text></svg><p>To turn these guides into a box, choose a depth and close it with a smaller parallel rectangle. This construction demonstrates convergence, not a physically simulated camera.</p></div>;
}
export function TopicTool({subjectId,title,category}:{subjectId:SubjectId;title:string;category:string}) {
 if(subjectId==='cooking'&&/heat|brown|sauté|roast|pan|steam|simmer/i.test(title))return <HeatDecisionLab/>;
 if(subjectId==='photography'&&(/exposure|shutter|motion|iso/i.test(title)))return <ExposureLab/>;
 if(subjectId==='video'&&category==='Editing')return <CutLab/>;
 if(subjectId==='drawing'&&category==='Perspective')return <PerspectiveLab/>;
 if(subjectId==='drawing'&&(category==='Light'||/value/i.test(title)))return <ValueLab/>;
 return null;
}
