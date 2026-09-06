'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { visualAssets, type VisualAssetId } from './visual-assets';
import type { SubjectId } from './atlas-data';
export function CreditedImage({
  asset,
  caption,
}: {
  asset: VisualAssetId;
  caption?: string;
}) {
  const a = visualAssets[asset];
  return (
    <figure className="teaching-image">
      <a
        href={a.src}
        target="_blank"
        rel="noreferrer"
        aria-label={'Enlarge: ' + a.alt}
      >
        <img src={a.src} alt={a.alt} loading="lazy" />
      </a>
      <figcaption>
        {caption && <p>{caption}</p>}
        <a href={a.source} target="_blank" rel="noreferrer">
          {a.credit}
        </a>{' '}
        ·{' '}
        <a href={a.license} target="_blank" rel="noreferrer">
          License
        </a>
      </figcaption>
    </figure>
  );
}
export function BoxProgression() {
  const [stage, setStage] = useState(0);
  const explanations = [
    'Place the largest front-facing shape. Check width against height before adding depth.',
    'Connect compatible corners to describe depth. The receding edge family should agree on a vanishing direction.',
    'Group the planes into three values. This is a schematic lighting plan, not a rendered photograph.',
    'Clarify visible edges and remove unnecessary construction. Keep the geometry you checked in the earlier stages.',
  ];
  return (
    <div className="box-progress">
      <div className="lesson-stage-row">
        {['1 · Envelope', '2 · Construction', '3 · Values', '4 · Edges'].map(
          (s, i) => (
            <Button
              key={s}
              aria-pressed={i === stage}
              variant={i === stage ? 'default' : 'outline'}
              onClick={() => setStage(i)}
            >
              {s}
            </Button>
          ),
        )}
      </div>
      <svg
        viewBox="0 0 420 250"
        role="img"
        aria-label={'Geometric box study, stage ' + (stage + 1)}
      >
        <rect
          x="85"
          y="100"
          width="135"
          height="110"
          fill={stage >= 2 ? '#c0b5a8' : 'none'}
          stroke="currentColor"
          strokeWidth={stage === 3 ? 2.5 : 1}
        />
        {stage >= 1 && (
          <>
            <path
              d="M85 100L175 55L285 55L220 100Z"
              fill={stage >= 2 ? '#eee9e1' : 'none'}
              stroke="currentColor"
            />
            <path
              d="M220 100L285 55L285 145L220 210Z"
              fill={stage >= 2 ? '#776d64' : 'none'}
              stroke="currentColor"
              strokeWidth={stage === 3 ? 2.5 : 1}
            />
            {stage < 3 && (
              <path
                d="M85 210L175 145L285 145M175 145V55"
                fill="none"
                stroke="currentColor"
                strokeDasharray="5 5"
                opacity=".45"
              />
            )}
          </>
        )}
      </svg>
      <p aria-live="polite">{explanations[stage]}</p>
      <p className="text-sm text-muted-foreground">
        Original instructional geometry. The dashed hidden edges are
        construction checks, not finished outlines.
      </p>
    </div>
  );
}
const repairs: Record<
  SubjectId,
  { problem: string; cause: string; fix: string; test: string }[]
> = {
  cooking: [
    {
      problem: 'Dark outside, firm inside',
      cause: 'The exterior is changing faster than heat reaches the center.',
      fix: 'Reduce heat; adjust cut thickness next time. Follow the recipe’s appropriate finishing method.',
      test: 'Compare center texture separately from surface color. For animal foods, use the applicable internal-temperature check.',
    },
    {
      problem: 'Pale food sitting in liquid',
      cause: 'The batch releases water faster than it can evaporate.',
      fix: 'Use a wider surface or smaller batches. Wait for pooled moisture to evaporate before expecting browning.',
      test: 'Compare equal cuts in a single layer with a crowded batch.',
    },
    {
      problem: 'Sauce is salty after reducing',
      cause: 'Water left the pan, but the dissolved salt remained.',
      fix: 'Test dilution with an unsalted compatible ingredient in a small sample. Season more cautiously before reduction next time.',
      test: 'Taste the complete bite, not just the concentrated sauce.',
    },
  ],
  photography: [
    {
      problem: 'The intended subject is out of focus',
      cause:
        'The focus plane may be on another object, or the chosen depth of field may be too shallow.',
      fix: 'Put the active focus area on the important detail. Stop down when more near-to-far detail is needed, compensating exposure appropriately.',
      test: 'Compare the subject and background at the same magnification.',
    },
    {
      problem: 'A sharp background, but a smeared moving subject',
      cause: 'Motion during the exposure is different from missed focus.',
      fix: 'Shorten exposure duration for less motion blur; account for the resulting light loss.',
      test: 'Keep the focus method unchanged for the first comparison.',
    },
    {
      problem: 'The frame feels cluttered',
      cause:
        'Bright edges, tangencies, and background detail compete with the intended subject.',
      fix: 'Move the camera, change the crop, or change the subject-to-background relationship.',
      test: 'Compare both frames as small thumbnails before editing.',
    },
  ],
  video: [
    {
      problem: 'The sequence jumps from setup to result',
      cause: 'The important action or reaction was never covered.',
      fix: 'Record a pickup with a clear editorial job, with overlapping action around the intended cut.',
      test: 'Assemble with simple cuts and no music. Can a viewer explain the action?',
    },
    {
      problem: 'Dialogue sounds distant and hollow',
      cause: 'Too much reflected sound compared with the direct voice.',
      fix: 'Move a suitable microphone closer and improve the location before relying on cleanup.',
      test: 'Listen to matched-volume recordings, not just the louder take.',
    },
    {
      problem: 'The sound drops abruptly at a cut',
      cause: 'The background sound bed changes or disappears.',
      fix: 'Use matching room tone and appropriate audio handles; consider a J- or L-cut where meaning supports it.',
      test: 'Listen without looking at the picture to find the discontinuity.',
    },
  ],
  drawing: [
    {
      problem: 'Detailed contours, wrong overall proportion',
      cause:
        'Small shapes were refined before the enclosing height and width were checked.',
      fix: 'Return to the outer envelope and two independent landmark comparisons.',
      test: 'Make a second small block-in with no texture or facial detail.',
    },
    {
      problem: 'Every surface looks equally dark',
      cause: 'The light and shadow families have lost their separation.',
      fix: 'Group the image into three values before blending transitions.',
      test: 'Squint or reduce the drawing to thumbnail size.',
    },
    {
      problem: 'A constructed object looks twisted',
      cause:
        'Edges that should share a spatial direction converge inconsistently.',
      fix: 'Identify the edge families and extend a few lines to check their vanishing behavior.',
      test: 'Correct the construction before adding shading.',
    },
  ],
};
export function MistakeGallery({ subjectId }: { subjectId: SubjectId }) {
  const [selected, setSelected] = useState(0);
  const r = repairs[subjectId][selected];
  return (
    <section className="mistake-gallery">
      <p className="deep-guide-kicker">Recognize → diagnose → correct</p>
      <h2>Common mistakes, useful corrections</h2>
      <div className="lesson-stage-row">
        {repairs[subjectId].map((v, i) => (
          <Button
            key={v.problem}
            variant={i === selected ? 'default' : 'outline'}
            aria-pressed={i === selected}
            className="h-auto whitespace-normal"
            onClick={() => setSelected(i)}
          >
            {v.problem}
          </Button>
        ))}
      </div>
      <div className="repair-pair" aria-live="polite">
        <div>
          <span className="repair-label">What went wrong</span>
          <h3>{r.problem}</h3>
          <p>{r.cause}</p>
        </div>
        <div>
          <span className="repair-label">What to change</span>
          <p>{r.fix}</p>
          <p>
            <strong>Check it:</strong> {r.test}
          </p>
        </div>
      </div>
    </section>
  );
}
export function VisualLesson({
  subjectId,
  title,
}: {
  subjectId: SubjectId;
  title: string;
}) {
  const cooking =
    subjectId === 'cooking' &&
    /heat|brown|sauté|onion|flavor in layers/i.test(title);
  const photo =
    subjectId === 'photography' &&
    /depth|focus|aperture|exposure triangle/i.test(title);
  const drawing =
    subjectId === 'drawing' &&
    /form|construct|perspective|shape|value|line/i.test(title);
  if (!cooking && !photo && !drawing) return null;
  return (
    <section className="deep-guide-section" id="visual-study">
      <p className="deep-guide-kicker">Look closely</p>
      <h2>
        {cooking
          ? 'Read the onion, not just the timer'
          : photo
            ? 'Which details remain sharp?'
            : 'From construction to a readable form'}
      </h2>
      {cooking ? (
        <>
          <div className="visual-pair">
            <CreditedImage
              asset="onions-pale"
              caption="Pale pieces with visible moisture and varying cut sizes."
            />
            <CreditedImage
              asset="onions-sweating"
              caption="Glossy pieces with translucent edges and little browning."
            />
          </div>
          <p>
            These are independent preparations, not before-and-after frames of
            the same batch. If the goal is softened, pale onions, turning up the
            heat simply to make them brown would move away from that goal. Check
            tenderness as well as appearance.
          </p>
          <details className="lesson-disclosure">
            <summary>Compare a browned preparation</summary>
            <CreditedImage
              asset="onions-browned"
              caption="Browned fried strips: a different cut and preparation, not the final frame of the diced-onion examples."
            />
            <p>
              Notice the color and narrower cut. An image cannot establish
              taste, exact temperature, or whether a dark edge is pleasantly
              browned or bitter.
            </p>
          </details>
        </>
      ) : photo ? (
        <>
          <CreditedImage
            asset="dof-comparison"
            caption="Left: more of the receding blocks remains legible. Right: the distant stacks blur more strongly."
          />
          <div className="repair-pair">
            <div>
              <h3>When deeper focus helps</h3>
              <p>
                Choose a greater acceptable sharpness range when several
                distances contain important information. A smaller aperture may
                require a longer exposure or another brightness adjustment.
              </p>
            </div>
            <div>
              <h3>When shallow focus helps</h3>
              <p>
                Let other distances soften when one subject should dominate. The
                same choice becomes a mistake if an important face or product
                detail falls outside the sharp region.
              </p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            The source describes an aperture comparison. Exact f-stops are
            omitted because the underlying file metadata conflicts. Neither side
            is universally “better.”
          </p>
        </>
      ) : (
        <BoxProgression />
      )}
      <Link
        className="text-primary underline"
        href={'/references/' + subjectId}
      >
        Open the {subjectId} reference desk →
      </Link>
    </section>
  );
}
