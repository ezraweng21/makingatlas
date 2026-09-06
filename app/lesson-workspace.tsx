'use client';
import { useEffect, useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import type { DeepGuide } from './deep-guide-content';

export function LessonWorkspace({ lessonKey, chapters, diagnostics }: { lessonKey: string; chapters: DeepGuide['chapters']; diagnostics: DeepGuide['diagnostics'] }) {
  const [stage, setStage] = useState('Not started');
  const [notes, setNotes] = useState('');
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState('');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState<{ text: string; chapter: number } | null>(null);
  const [problem, setProblem] = useState<number | null>(null);
  const previousPosition = useRef(0);
  useEffect(() => {
    try { const saved = JSON.parse(localStorage.getItem(`atlas-lesson:${lessonKey}`) || '{}'); setStage(['Read','Practiced','Independent'].includes(saved?.stage) ? saved.stage : 'Not started'); setNotes(typeof saved?.notes === 'string' ? saved.notes : ''); } catch { setMessage('Saved notes could not be loaded.'); }
    setReady(true);
  }, [lessonKey]);
  function save(nextStage: string, nextNotes: string) {
    setStage(nextStage); setNotes(nextNotes);
    try { localStorage.setItem(`atlas-lesson:${lessonKey}`, JSON.stringify({ stage: nextStage, notes: nextNotes })); setMessage('Saved on this device.'); } catch { setMessage('Storage is unavailable. Copy your notes before leaving.'); }
  }
  useEffect(() => {
    try { previousPosition.current = Number(sessionStorage.getItem(`atlas-position:${lessonKey}`) || 0); } catch {}
    const onScroll = () => { try { sessionStorage.setItem(`atlas-position:${lessonKey}`, String(window.scrollY)); } catch {} };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [lessonKey]);
  function resume() { window.scrollTo({ top: previousPosition.current, behavior: 'smooth' }); }
  function ask(event: React.FormEvent) {
    event.preventDefault();
    const terms = question.toLowerCase().split(/\W+/).filter(t => t.length > 3 && !['what','does','this','that','with','explain','should','would'].includes(t));
    const ranked = chapters.map((c, i) => ({ c, i, score: terms.reduce((n,t) => n + (`${c.title} ${c.paragraphs.join(' ')}`.toLowerCase().includes(t) ? 1 : 0), 0) })).sort((a,b) => b.score-a.score);
    const best = ranked[0];
    setAnswer(best?.score ? { text: best.c.paragraphs.join('\n\n'), chapter: best.i + 1 } : { text: 'I could not locate an explanation for that question in this lesson. Try a term from the chapter headings or use the library for a different topic.', chapter: 0 });
  }
  return <section className="deep-guide-section lesson-workspace" id="my-practice">
    <p className="deep-guide-kicker">Your learning desk</p><h2>Practice, reflect, repeat</h2>
    <p className="text-muted-foreground">Self-assessed progress and notes stay on this device. Reading does not mark a skill as mastered.</p>
    <div className="lesson-stage-row">{['Not started','Read','Practiced','Independent'].map(s => <Button key={s} disabled={!ready} variant={stage === s ? 'default' : 'outline'} onClick={() => save(s, notes)} aria-pressed={stage === s}>{s}</Button>)}</div>
    <label htmlFor="practice-notes" className="block font-semibold">Your experiment and next adjustment</label>
    <textarea id="practice-notes" className="lesson-notes" value={notes} disabled={!ready} onChange={e => save(stage, e.target.value)} placeholder="What did you try? What happened? What will you change next time?" />
    <p role="status" className="text-sm text-muted-foreground">{message || 'Notes save as you type.'}</p>
    <Button variant="ghost" onClick={resume}>Return to saved reading position</Button>
    <details className="lesson-disclosure"><summary>Help me diagnose my result</summary><p>Choose the closest symptom, then compare the proposed cause with your setup before changing anything.</p><div className="lesson-stage-row">{diagnostics.map((d,i) => <Button key={i} variant="outline" className="h-auto whitespace-normal text-left" onClick={() => setProblem(i)}>{d.symptom}</Button>)}</div>{problem !== null && <div aria-live="polite"><p><strong>Check:</strong> {diagnostics[problem].cause}</p><p><strong>Try:</strong> {diagnostics[problem].correction}</p><p>Repeat once with that single change. If the symptom remains, reconsider the cause before adding another correction.</p></div>}</details>
    <details className="lesson-disclosure"><summary>Find an explanation in this lesson</summary><p className="text-sm text-muted-foreground">Search the written lesson by keyword. This does not use AI or generate answers.</p><form onSubmit={ask} className="flex flex-wrap gap-2"><Input aria-label="Search this lesson" value={question} onChange={e => setQuestion(e.target.value)} placeholder="Enter a concept or question…" /><Button disabled={!question.trim()}>Find explanation</Button></form>{answer && <div className="mt-4 whitespace-pre-line" aria-live="polite"><p>{answer.text}</p>{answer.chapter > 0 && <a className="text-primary underline" href={`#chapter-${answer.chapter}`}>Read chapter {answer.chapter}</a>}</div>}</details>
  </section>;
}

export function ExposureLab() {
  const [stops, setStops] = useState(0);
  const speeds = ['1/125','1/250','1/500','1/1000'];
  return <div className="exposure-lab"><h3>Try the tradeoff: freeze more movement</h3><p>Starting point: 1/125 second · f/4 · ISO 400. Keep aperture fixed and shorten the exposure.</p><div className="lesson-stage-row">{speeds.map((s,i) => <Button key={s} variant={stops === i ? 'default' : 'outline'} onClick={() => setStops(i)} aria-pressed={stops === i}>{s} s</Button>)}</div><p aria-live="polite"><strong>{stops} stops less light · ISO {400 * 2 ** stops} for similar output brightness.</strong> The sensor collects {stops ? `1/${2 ** stops}` : 'the same amount'} of the original light. A shorter exposure reduces motion blur, while reduced captured light can make noise more visible.</p><p className="text-sm text-muted-foreground">A calculation model, not a camera simulation. Available ISO settings and image quality depend on your camera.</p></div>;
}
