'use client';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import type { SubjectId } from './atlas-data';
import { dailyStudies } from './daily-study-data';
import { CreditedImage, BoxProgression } from './visual-lessons';
import { guideUrl } from './guide-utils';
export function DailyStudy({
  subjectId,
  index,
  onNext,
  extraPrompt,
}: {
  subjectId: SubjectId;
  index: number;
  onNext: () => void;
  extraPrompt: { title: string; fact: string; prompt: string; entry: string };
}) {
  const study = dailyStudies[subjectId][index % dailyStudies[subjectId].length];
  return (
    <section className="daily-study" aria-labelledby="daily-study-title">
      <div className="daily-study-media">
        {study.asset ? (
          <CreditedImage asset={study.asset} />
        ) : study.video ? (
          <>
            <div className="video-frame">
              <iframe
                src={'https://www.youtube-nocookie.com/embed/' + study.video}
                title={study.title}
                loading="lazy"
                allowFullScreen
              />
            </div>
            <p className="text-sm mt-2">
              <a
                href={'https://www.youtube.com/watch?v=' + study.video}
                target="_blank"
                rel="noreferrer"
              >
                Open creator’s video on YouTube →
              </a>
            </p>
          </>
        ) : (
          <BoxProgression />
        )}
      </div>
      <div className="daily-study-copy">
        <p className="deep-guide-kicker">Today in the Atlas · {study.label}</p>
        <h2 id="daily-study-title">{study.title}</h2>
        <p>{study.context}</p>
        {study.ingredients && (
          <details className="lesson-disclosure">
            <summary>Ingredients and their role</summary>
            <p>{study.ingredients}</p>
          </details>
        )}
        <div className="notice-box">
          <h3>What to notice</h3>
          <p>{study.notice}</p>
        </div>
        <h3>Try it</h3>
        <p>{study.tryIt}</p>
        {study.source && (
          <a
            href={study.source}
            target="_blank"
            rel="noreferrer"
            className="text-primary underline"
          >
            Collection record →
          </a>
        )}
        <div className="lesson-stage-row">
          <Link
            className="primary-link"
            href={guideUrl(subjectId, study.entry)}
          >
            Learn this technique
          </Link>
          <Button variant="outline" onClick={onNext}>
            Another discovery
          </Button>
        </div>
        <details className="lesson-disclosure">
          <summary>Another practice prompt: {extraPrompt.title}</summary>
          <p>{extraPrompt.fact}</p>
          <p>{extraPrompt.prompt}</p>
          <Link
            className="text-primary underline"
            href={guideUrl(subjectId, extraPrompt.entry)}
          >
            Open related guide →
          </Link>
        </details>
      </div>
    </section>
  );
}
