import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, CircleAlert, Clock3, Compass, ExternalLink, PlayCircle, Target } from 'lucide-react';

import { subjectOrder, subjects } from '../../../atlas-data';
import { createDeepGuide } from '../../../deep-guide-content';
import { findGuide, guideSlug, guideUrl } from '../../../guide-utils';
import { SubjectTheme } from '../../../subject-theme';
import { getLesson } from '../../../field-lessons';
import { LessonWorkspace } from '../../../lesson-workspace';
import { KnowledgeCheck, PracticeJournal, TopicTool } from '../../../learning-tools';
import { learningPath } from '../../../learning-path';
import { videoScope } from '../../../video-curation';
import { lessonSources } from '../../../lesson-sources';
import { SafetyReference } from '../../../safety-reference';
import { VisualLesson } from '../../../visual-lessons';
import { TopicPreview } from '../../../topic-preview';

type GuidePageProps = { params: Promise<{ subject: string; slug: string }> };

export function generateStaticParams() {
  return subjectOrder.flatMap((subjectId) => subjects[subjectId].entries.map((entry) => ({ subject: subjectId, slug: guideSlug(entry.title) })));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { subject, slug } = await params;
  const found = findGuide(subject, slug);
  if (!found) return { title: 'Guide not found — Making Atlas' };
  return {
    title: `${found.entry.title} — ${found.subject.name} Atlas`,
    description: found.entry.summary,
  };
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { subject, slug } = await params;
  const found = findGuide(subject, slug);
  if (!found) notFound();

  const { subjectId, entry } = found;
  const subjectConfig = subjects[subjectId];
  const guide = createDeepGuide(subjectId, entry);
  const lessonKey = `${subjectId}:${entry.title}`;
  const lesson = getLesson(subjectId, entry);
  const path = learningPath(subjectId);
  const currentIndex = path.findIndex((candidate) => candidate.title === entry.title);
  const previous = currentIndex > 0 ? path[currentIndex - 1] : null;
  const next = currentIndex < path.length - 1 ? path[currentIndex + 1] : null;
  const relatedEntries = entry.related
    .map((title) => subjectConfig.entries.find((candidate) => candidate.title === title))
    .filter((candidate): candidate is (typeof subjectConfig.entries)[number] => Boolean(candidate));

  return (
    <>
      <SubjectTheme subjectId={subjectId} />
      <a href="#guide-article" className="skip-link">Skip to guide</a>
      <header className="guide-page-header">
        <div className="mx-auto flex min-h-14 max-w-[1320px] items-center gap-4 px-4 sm:px-6">
          <Link href={`/?subject=${subjectId}`} className="flex shrink-0 items-center gap-2.5" aria-label="Making Atlas home">
            <span className="grid size-8 place-items-center rounded-md bg-primary text-primary-foreground"><Compass className="size-4" /></span>
            <span className="font-semibold tracking-[-0.02em]" translate="no">Making Atlas</span>
          </Link>
          <nav className="scrollbar-none flex min-w-0 flex-1 items-center gap-1 overflow-x-auto" aria-label="Atlas subjects">
            {subjectOrder.map((id) => <Link key={id} href={`/?subject=${id}`} className={`subject-tab ${id === subjectId ? 'subject-tab-active' : ''}`}>{subjects[id].name}</Link>)}
          </nav>
          <Link href={`/?subject=${subjectId}#library`} className="ask-nav-button"><ArrowLeft className="size-4" /> Library</Link>
        </div>
      </header>

      <main className="guide-page-main">
        <nav className="guide-breadcrumb" aria-label="Breadcrumb"><Link href={`/?subject=${subjectId}`}>{subjectConfig.name} Atlas</Link><span>/</span><Link href={`/?subject=${subjectId}#library`}>{entry.category}</Link><span>/</span><span aria-current="page">{entry.title}</span></nav>

        <div className="guide-page-layout">
          <aside className="guide-page-toc" aria-label="On this page">
            <p className="section-label">On this page</p>
            <nav>
              <a href="#overview">Overview</a>
              {lesson.examples.length > 0 && <a href="#worked-examples">Worked examples</a>}
              {guide.chapters.map((chapter, index) => <a key={chapter.title} href={`#chapter-${index + 1}`}>{index + 1}. {chapter.title}</a>)}
              <a href="#concepts">Key concepts</a>
              <a href="#diagnostics">Troubleshooting</a>
              <a href="#practice">Practice lab</a>
              <a href="#video">Video lesson</a>
              <a href="#review">Review</a>
              <a href="#my-practice">My practice & notes</a>
              <a href="#attempt-journal">Attempt journal</a>
              <Link href={`/journey/${subjectId}`}>Full learning path →</Link>
            </nav>
          </aside>

          <article id="guide-article" className="deep-guide-article">
            <header className="deep-guide-hero">
              <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-primary"><BookOpen className="size-4" /><span>{entry.category}</span><span className="text-muted-foreground">·</span><span className="text-muted-foreground">{entry.kind}</span><span className="text-muted-foreground">·</span><span className="text-muted-foreground">{entry.level}</span></div>
              <h1>{entry.title}</h1>
              <p className="deep-guide-deck">{entry.summary}</p>
              <TopicPreview subjectId={subjectId} entry={entry} hero />
              <div className="deep-guide-meta"><span><Clock3 className="size-4" /> About {guide.readingMinutes} min reading</span><span><Target className="size-4" /> {entry.time} practice</span><span>{guide.chapters.length} teaching chapters</span></div>
              <div className="lesson-stage-row"><Link className="primary-link" href={`/practice/${subjectId}/${slug}`}>Practice mode</Link><Link className="secondary-link" href={'/references/'+subjectId}>Reference desk</Link><Link className="secondary-link" href={'/journal?lesson='+encodeURIComponent(lessonKey)}>Private journal + photos</Link></div>
            </header>

            <section id="overview" className="deep-guide-section scroll-mt-24">
              {lesson && <div className="lesson-orientation"><p className="deep-guide-kicker">Workshop lesson</p><p><strong>Have ready:</strong> {lesson.equipment}</p><p><strong>Before this:</strong> {lesson.prerequisites.length ? lesson.prerequisites.map(title => <Link key={title} href={guideUrl(subjectId,title)} className="mr-3 text-primary underline">{title}</Link>) : 'No earlier lesson required.'}</p><p><strong>Ready to advance when:</strong> {lesson.mastery}</p><details><summary>Need an easier starting point?</summary><p>{lesson.simpler}</p></details></div>}
              <p className="deep-guide-kicker">Start here</p>
              <div className="deep-guide-objectives"><div><Target className="size-5 text-primary" /><h3>By the end, you should be able to</h3></div><ul>{guide.objectives.map((objective) => <li key={objective}><CheckCircle2 className="size-4" />{objective}</li>)}</ul></div>
            </section>

            {lesson.examples.length > 0 && <section className="deep-guide-section" id="worked-examples"><p className="deep-guide-kicker">See the decisions in context</p><h2>Worked examples</h2>{lesson.examples.map(example => <div key={example.title} className="worked-example"><h3>{example.title}</h3><ol>{example.steps.map(step => <li key={step}>{step}</li>)}</ol><p className="example-result"><strong>What to look for:</strong> {example.result}</p></div>)}</section>}

            {guide.chapters.map((chapter, index) => <section key={chapter.title} id={`chapter-${index + 1}`} className="deep-guide-section deep-guide-chapter scroll-mt-24">
              <div className="deep-guide-chapter-heading"><span>{String(index + 1).padStart(2, '0')}</span><div><p className="deep-guide-kicker">{chapter.mechanism}</p><h2>{chapter.title}</h2></div></div>
              <div className="deep-guide-copy">{chapter.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
              {chapter.actions.length > 0 && <div className="deep-guide-procedure"><p className="section-label text-primary">Do it step by step</p><ol>{chapter.actions.map((action, actionIndex) => <li key={action}><span>{actionIndex + 1}</span><p>{action}</p></li>)}</ol></div>}
              <div className="deep-guide-checkpoint"><CheckCircle2 className="size-5" /><p><strong>Checkpoint:</strong> {chapter.checkpoint}</p></div>
            </section>)}

            <TopicTool subjectId={subjectId} title={entry.title} category={entry.category} />
            <VisualLesson subjectId={subjectId} title={entry.title}/>
            {subjectId === 'cooking' && <SafetyReference />}

            <section id="concepts" className="deep-guide-section scroll-mt-24">
              <p className="deep-guide-kicker">Working vocabulary</p><h2>Key concepts you should understand</h2>
              <dl className="deep-guide-concepts">{guide.concepts.map((concept) => <div key={concept.term}><dt>{concept.term}</dt><dd>{concept.definition}</dd></div>)}</dl>
            </section>

            <section id="diagnostics" className="deep-guide-section scroll-mt-24">
              <p className="deep-guide-kicker">Troubleshooting</p><h2>Diagnose the result instead of guessing</h2>
              <div className="deep-guide-diagnostics">{guide.diagnostics.map((item, index) => <article key={`${item.symptom}-${index}`}><div><CircleAlert className="size-5 text-primary" /><h3>Problem {index + 1}</h3></div><p><strong>What you notice:</strong> {item.symptom}</p><p><strong>Likely cause:</strong> {item.cause}</p><p><strong>Correction:</strong> {item.correction}</p></article>)}</div>
            </section>

            <section id="practice" className="deep-guide-section scroll-mt-24">
              <p className="deep-guide-kicker">Practice lab</p><h2>Turn the explanation into a repeatable skill</h2>
              <div className="deep-practice-lab"><p className="deep-practice-setup">{guide.practice.setup}</p><div><h3>Three rounds</h3><ol>{guide.practice.rounds.map((round, index) => <li key={round}><span>{index + 1}</span><p>{round}</p></li>)}</ol></div><div><h3>Evidence to keep</h3><ul>{guide.practice.evidence.map((item) => <li key={item}><CheckCircle2 className="size-4" />{item}</li>)}</ul></div></div>
            </section>

            <section id="video" className="deep-guide-section scroll-mt-24">
              <p className="deep-guide-kicker">Watch alongside the lesson</p><h2>Supplementary video</h2>
              <p className="mb-4 text-muted-foreground">{videoScope(subjectId,entry.title) || lesson.videoScope}</p>
              <p className="mb-4 text-sm text-muted-foreground">Availability and title checked September 6, 2026. Topic fit was screened from metadata; videos have not been reviewed end to end. Scope and teaching quality can vary.</p>
              {guide.video ? <div className="deep-video-card"><div className="video-frame"><iframe src={`https://www.youtube-nocookie.com/embed/${guide.video.id}`} title={`${guide.video.title} by ${guide.video.channel}`} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen /></div><div className="deep-video-meta"><div><h3>{guide.video.title}</h3><p>{guide.video.channel} · {guide.video.duration}</p></div><a href={`https://www.youtube.com/watch?v=${guide.video.id}`} target="_blank" rel="noreferrer" className="web-source-link"><PlayCircle className="size-4" /> Watch on YouTube</a></div></div> : <div className="deep-video-empty"><CircleAlert className="size-5 text-primary" /><div><h3>No video attached yet</h3><p>The available results did not match this lesson closely enough, so the site does not pretend that a generic video is specific. Use the exact-topic search below if you want to compare current options.</p></div></div>}
              <a href={guide.videoSearchUrl} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">Search YouTube for this exact lesson <ExternalLink className="size-3.5" /></a>
            </section>

            <section id="review" className="deep-guide-section scroll-mt-24">
              <p className="deep-guide-kicker">Retrieval practice</p><h2>Explain it without looking back</h2>
              <KnowledgeCheck key={lessonKey} questions={lesson.questions} />
              {!lesson && <p className="mb-3 text-muted-foreground">Use the chapter checkpoints to check your answers. A question-specific answer key is not yet available for this reference guide.</p>}
              {!lesson && <ol className="deep-guide-review">
                <li><span>1</span><p>What is the main mechanism behind {entry.title.toLowerCase()}, and which variable has the greatest effect?</p></li>
                <li><span>2</span><p>Which observable cue tells you the process is moving in the intended direction?</p></li>
                <li><span>3</span><p>How would you diagnose and correct the most common failure without changing several variables at once?</p></li>
                <li><span>4</span><p>What evidence from your practice would prove that you can repeat the result?</p></li>
              </ol>}
            </section>

            {lesson && <details className="lesson-disclosure advanced-reading"><summary>Go further: {lesson.advanced.title}</summary><p>{lesson.advanced.text}</p></details>}
            <LessonWorkspace lessonKey={lessonKey} chapters={guide.chapters} diagnostics={guide.diagnostics} />
            <section className="deep-guide-section" id="attempt-journal"><p className="deep-guide-kicker">Keep your evidence</p><h2>Private journal and comparison photos</h2><p className="mb-4 leading-8">Save attempts and up to two images privately with sign-in. Access the new journal across devices; existing browser notes are not automatically uploaded.</p><Link className="primary-link" href={'/journal?lesson='+encodeURIComponent(lessonKey)}>Open private journal</Link></section>
            <details className="lesson-disclosure"><summary>Previous device-only journal</summary><PracticeJournal key={lessonKey} lessonKey={lessonKey} /></details>

            <section className="deep-guide-section">
              <p className="deep-guide-kicker">Continue learning</p><h2>Related guides</h2>
              <div className="deep-related-grid">{relatedEntries.map((relatedEntry) => <Link key={relatedEntry.title} href={guideUrl(subjectId, relatedEntry.title)}><span>{relatedEntry.title}</span><ArrowRight className="size-4" /></Link>)}</div>
              {lessonSources[subjectId] && <div className="deep-source-row"><p className="section-label">Subject references</p><div>{lessonSources[subjectId].map(source => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.title}<ExternalLink className="size-3" /></a>)}</div></div>}
              <div className="deep-source-row"><p className="section-label">Trusted starting points</p><div>{subjectConfig.sources.map((source) => <a key={source.label} href={source.url} target="_blank" rel="noreferrer">{source.label}<ExternalLink className="size-3" /></a>)}</div></div>
            </section>
          </article>

          <aside className="guide-page-rail">
            <div className="guide-rail-card"><p className="section-label text-primary">Your learning path</p><p className="mt-2 text-sm leading-6 text-muted-foreground">Suggested lesson {currentIndex+1} of {path.length}. No deadlines or locked lessons. Advance when your practice meets the criterion.</p><Link href={`/journey/${subjectId}`} className="text-primary underline">See every step →</Link></div>
            <div className="guide-rail-card"><p className="section-label">Terms in this guide</p><div className="mt-3 flex flex-wrap gap-1.5">{guide.concepts.map((concept) => <a key={concept.term} href="#concepts" className="problem-chip">{concept.term}</a>)}</div></div>
          </aside>
        </div>

        <nav className="guide-page-pagination" aria-label="Adjacent guides">
          {previous ? <Link href={guideUrl(subjectId, previous.title)}><ArrowLeft className="size-4" /><span><small>Previous</small>{previous.title}</span></Link> : <span />}
          {next ? <Link href={guideUrl(subjectId, next.title)}><span><small>Next</small>{next.title}</span><ArrowRight className="size-4" /></Link> : <span />}
        </nav>
      </main>
    </>
  );
}
