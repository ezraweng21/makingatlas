'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  type PracticeAction,
  type PracticePath,
  type PracticeStatus,
  type SessionPace,
} from './practice-path-data';
import { guideUrl } from './guide-utils';

type ActionState = {
  action_id: string;
  status: PracticeStatus;
  reflection: string;
  updated_at: string;
};
type Repetition = { id: string; action_id: string; created_at: string };
type ServerState = {
  pace: SessionPace;
  states: ActionState[];
  repetitions: Repetition[];
  journalRepetitions: {
    id: string;
    path_action_id: string;
    created_at: string;
  }[];
  error?: string;
};
const paceMinutes: Record<SessionPace, number> = {
  short: 25,
  standard: 50,
  deep: 90,
};
async function data(response: Response) {
  const value = (await response.json()) as ServerState & { error?: string };
  if (!response.ok) throw new Error(value.error || 'Request failed.');
  return value;
}

export function PracticeJourney({
  path,
  signedIn,
  signInPath,
}: {
  path: PracticePath;
  signedIn: boolean;
  signInPath: string;
}) {
  const [pace, setPace] = useState<SessionPace>('standard');
  const [states, setStates] = useState<Record<string, ActionState>>({});
  const [repetitions, setRepetitions] = useState<Repetition[]>([]);
  const [journal, setJournal] = useState<ServerState['journalRepetitions']>([]);
  const [loading, setLoading] = useState(signedIn);
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');
  const allActions = useMemo(
    () =>
      path.levels.flatMap((level) => level.arcs.flatMap((arc) => arc.actions)),
    [path],
  );

  useEffect(() => {
    if (!signedIn) return;
    let active = true;
    fetch(`/api/practice-path?subject=${path.subject}`, { cache: 'no-store' })
      .then(data)
      .then((value) => {
        if (!active) return;
        setPace(value.pace);
        setStates(
          Object.fromEntries(
            value.states.map((state) => [state.action_id, state]),
          ),
        );
        setRepetitions(value.repetitions);
        setJournal(value.journalRepetitions);
      })
      .catch((reason) => active && setError(reason.message))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [signedIn, path.subject]);

  const counts = useMemo(() => {
    const result: Record<string, number> = {};
    for (const repetition of repetitions)
      result[repetition.action_id] = (result[repetition.action_id] || 0) + 1;
    for (const attempt of journal)
      result[attempt.path_action_id] =
        (result[attempt.path_action_id] || 0) + 1;
    return result;
  }, [repetitions, journal]);
  const totalEvidence = repetitions.length + journal.length;
  const readyCount = Object.values(states).filter(
    (state) => state.status === 'Ready',
  ).length;
  const nextAction =
    allActions.find((action) => states[action.id]?.status === 'Practicing') ||
    allActions.find(
      (action) => !states[action.id] || states[action.id].status === 'Revisit',
    ) ||
    allActions.find((action) => states[action.id]?.status !== 'Ready') ||
    allActions[0];
  const plannedAttempts = Math.max(
    1,
    Math.min(
      nextAction.repetitions.maximum,
      Math.floor(paceMinutes[pace] / Math.max(10, nextAction.activeMinutes)),
    ),
  );

  async function setSessionPace(value: SessionPace) {
    setPace(value);
    if (!signedIn) return;
    setBusy('pace');
    setError('');
    try {
      await data(
        await fetch('/api/practice-path', {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'x-atlas-request': '1',
          },
          body: JSON.stringify({ subject: path.subject, pace: value }),
        }),
      );
    } catch (reason) {
      setError((reason as Error).message);
    } finally {
      setBusy('');
    }
  }
  async function saveState(
    actionId: string,
    status: PracticeStatus,
    reflection: string,
  ) {
    if (!signedIn) return;
    setBusy(actionId);
    setError('');
    try {
      const response = (await data(
        await fetch('/api/practice-path', {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            'x-atlas-request': '1',
          },
          body: JSON.stringify({
            subject: path.subject,
            actionId,
            status,
            reflection,
          }),
        }),
      )) as unknown as { state: ActionState };
      setStates((current) => ({ ...current, [actionId]: response.state }));
    } catch (reason) {
      setError((reason as Error).message);
    } finally {
      setBusy('');
    }
  }
  async function log(actionId: string) {
    if (!signedIn) return;
    setBusy(actionId);
    setError('');
    try {
      const response = (await data(
        await fetch('/api/practice-path/repetitions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-atlas-request': '1',
          },
          body: JSON.stringify({ subject: path.subject, actionId }),
        }),
      )) as unknown as { repetition: Repetition };
      setRepetitions((current) => [...current, response.repetition]);
      if (!states[actionId])
        setStates((current) => ({
          ...current,
          [actionId]: {
            action_id: actionId,
            status: 'Practicing',
            reflection: '',
            updated_at: new Date().toISOString(),
          },
        }));
    } catch (reason) {
      setError((reason as Error).message);
    } finally {
      setBusy('');
    }
  }
  async function undo(actionId: string) {
    const repetition = [...repetitions]
      .reverse()
      .find((item) => item.action_id === actionId);
    if (!repetition) return;
    setBusy(actionId);
    setError('');
    try {
      await data(
        await fetch(
          `/api/practice-path/repetitions/${encodeURIComponent(repetition.id)}`,
          { method: 'DELETE', headers: { 'x-atlas-request': '1' } },
        ),
      );
      setRepetitions((current) =>
        current.filter((item) => item.id !== repetition.id),
      );
    } catch (reason) {
      setError((reason as Error).message);
    } finally {
      setBusy('');
    }
  }

  return (
    <>
      <section className="practice-hero" aria-labelledby="next-session-title">
        <div>
          <p className="practice-eyebrow">
            Next suggested session · Session {totalEvidence + 1}
          </p>
          <h2 id="next-session-title">{nextAction.title}</h2>
          <p>{nextAction.instruction}</p>
          <div className="practice-session-meta">
            <span>{nextAction.activeMinutes} min active</span>
            <span>{nextAction.passiveMinutes} min passive</span>
            <span>
              {plannedAttempts} suggested{' '}
              {plannedAttempts === 1 ? 'attempt' : 'attempts'} today
            </span>
          </div>
          <a className="primary-link" href={`#${nextAction.id}`}>
            Open this action
          </a>
        </div>
        <label className="pace-control">
          Session length
          <select
            value={pace}
            disabled={busy === 'pace'}
            onChange={(event) =>
              setSessionPace(event.target.value as SessionPace)
            }
          >
            <option value="short">Short · about 25 min</option>
            <option value="standard">Standard · about 50 min</option>
            <option value="deep">Deep · about 90 min</option>
          </select>
          <small>
            Changing pace only regroups unfinished practice. It never changes
            your evidence.
          </small>
        </label>
      </section>
      <section className="practice-overview" aria-label="Practice summary">
        <div>
          <strong>{readyCount}</strong>
          <span>actions marked Ready</span>
        </div>
        <div>
          <strong>{totalEvidence}</strong>
          <span>recorded repetitions</span>
        </div>
        <div>
          <strong>{allActions.length}</strong>
          <span>open actions</span>
        </div>
      </section>
      {!signedIn && (
        <aside className="practice-account-callout">
          <p>
            You can browse every level now. Sign in to sync pace, status,
            repetitions, reflections, and detailed journal evidence across
            devices.
          </p>
          <a className="primary-link" href={signInPath} target="_top">
            Sign in to save progress
          </a>
        </aside>
      )}
      {loading && (
        <p role="status" className="practice-notice">
          Loading your saved practice evidence…
        </p>
      )}
      {error && (
        <p role="alert" className="journal-error">
          {error}
        </p>
      )}
      <nav className="practice-level-nav" aria-label={`${path.title} levels`}>
        {path.levels.map((level) => (
          <a key={level.id} href={`#practice-${level.id}`}>
            {level.title}
            <small>{level.arcs.length} arcs</small>
          </a>
        ))}
      </nav>
      <div className="practice-method">
        <strong>How every arc works</strong>
        <span>
          {path.subject === 'cooking'
            ? 'Learn → Prepare → Cook → Compare → Repeat → Vary → Demonstrate → Continue'
            : path.subject === 'drawing'
              ? 'Observe → Construct → Draw → Compare → Correct → Repeat → Transfer → Finish'
              : path.subject === 'photography'
                ? 'Predict → Set → Shoot → Compare → Select → Reshoot → Sequence → Present'
                : 'Plan → Rehearse → Record → Review → Edit → Test → Revise → Deliver'}
        </span>
        <p>
          Ranges are guidance, never guarantees or gates. Mark yourself Ready
          below or above a range whenever your observable evidence supports it.
        </p>
      </div>
      {path.levels.map((level) => (
        <section
          className="practice-level"
          id={`practice-${level.id}`}
          key={level.id}
        >
          <header>
            <p>
              Level{' '}
              {level.id === 'beginner'
                ? '1'
                : level.id === 'intermediate'
                  ? '2'
                  : '3'}
            </p>
            <h2>{level.title}</h2>
            <span>{level.purpose}</span>
          </header>
          <div className="practice-arcs">
            {level.arcs.map((arc) => {
              const arcCount = arc.actions.reduce(
                (sum, action) => sum + (counts[action.id] || 0),
                0,
              );
              const arcReady = arc.actions.filter(
                (action) => states[action.id]?.status === 'Ready',
              ).length;
              return (
                <details
                  className="practice-arc"
                  key={arc.id}
                  open={arc.number === 1 || arc.number === 9}
                >
                  <summary>
                    <span className="practice-arc-number">
                      {String(arc.number).padStart(2, '0')}
                    </span>
                    <span>
                      <strong>{arc.title}</strong>
                      <small>{arc.outcome}</small>
                    </span>
                    <span className="practice-arc-progress">
                      {arcReady}/{arc.actions.length} ready · {arcCount} reps
                    </span>
                  </summary>
                  <div className="practice-action-list">
                    {arc.actions.map((action) => (
                      <ActionCard
                        key={action.id}
                        action={action}
                        state={states[action.id]}
                        count={counts[action.id] || 0}
                        quickCount={
                          repetitions.filter(
                            (item) => item.action_id === action.id,
                          ).length
                        }
                        busy={busy === action.id}
                        signedIn={signedIn}
                        signInPath={signInPath}
                        onState={saveState}
                        onLog={log}
                        onUndo={undo}
                        subject={path.subject}
                      />
                    ))}
                  </div>
                </details>
              );
            })}
          </div>
        </section>
      ))}
    </>
  );
}

function ActionCard({
  action,
  state,
  count,
  quickCount,
  busy,
  signedIn,
  signInPath,
  onState,
  onLog,
  onUndo,
  subject,
}: {
  action: PracticeAction;
  state?: ActionState;
  count: number;
  quickCount: number;
  busy: boolean;
  signedIn: boolean;
  signInPath: string;
  onState: (id: string, status: PracticeStatus, reflection: string) => void;
  onLog: (id: string) => void;
  onUndo: (id: string) => void;
  subject: PracticePath['subject'];
}) {
  const [reflection, setReflection] = useState(state?.reflection || '');
  useEffect(() => setReflection(state?.reflection || ''), [state?.reflection]);
  const status = state?.status || 'Practicing';
  const lesson = action.lessonReferences[0];
  const journalUrl = `/journal?lesson=${encodeURIComponent(`${subject}:${lesson}`)}&pathAction=${encodeURIComponent(action.id)}`;
  return (
    <article className="practice-action" id={action.id}>
      <header>
        <div>
          <span className="practice-phase">{action.phase}</span>
          <h3>{action.title}</h3>
        </div>
        <span className="practice-rep-count">
          {count} recorded · suggested {action.repetitions.minimum}–
          {action.repetitions.maximum}
        </span>
      </header>
      <p className="practice-exact-task">{action.instruction}</p>
      <div className="practice-facts">
        <span>
          <strong>Active</strong>
          {action.activeMinutes} min
        </span>
        <span>
          <strong>Passive</strong>
          {action.passiveMinutes} min
        </span>
        <span>
          <strong>Change only</strong>
          {action.variable}
        </span>
      </div>
      <details className="practice-action-details">
        <summary>Full setup, cues, corrections, and alternatives</summary>
        <div className="practice-detail-grid">
          <section>
            <h4>
              {subject === 'cooking' ? 'Ingredients' : 'Materials / subjects'}
            </h4>
            <ul>
              {action.ingredients.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section>
            <h4>Equipment</h4>
            <ul>
              {action.equipment.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section>
            <h4>Read the result</h4>
            <ul>
              {action.sensoryCues.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section>
            <h4>Ready when</h4>
            {action.evidence.map((item) => (
              <p key={item.observation}>{item.observation}</p>
            ))}
          </section>
        </div>
        <div className="practice-correction">
          <p>
            <strong>Common failure:</strong> {action.commonFailure}
          </p>
          <p>
            <strong>Next correction:</strong> {action.correction}
          </p>
          <p>
            <strong>Repetition guidance:</strong> {action.repetitions.note}
          </p>
        </div>
        <section className="practice-variations">
          <h4>Practice the same decision four ways</h4>
          <div>
            {action.variations.map((variation) => (
              <article key={variation.kind}>
                <strong>
                  {variation.kind}
                  {variation.parallelSkill ? ' · parallel skill' : ''}
                </strong>
                <p>{variation.instruction}</p>
              </article>
            ))}
          </div>
        </section>
        {action.safetyNotes.map((note) => (
          <p className="practice-safety" key={note.sourceUrl}>
            <strong>Safety:</strong> {note.text}{' '}
            <a href={note.sourceUrl} target="_blank" rel="noreferrer">
              {note.sourceLabel} ↗
            </a>
          </p>
        ))}
        <p className="practice-lessons">
          <strong>Encyclopedia:</strong>{' '}
          {action.lessonReferences.map((title) => (
            <Link key={title} href={guideUrl(subject, title)}>
              {title} →
            </Link>
          ))}
        </p>
      </details>
      <div className="practice-controls">
        {signedIn ? (
          <>
            <label>
              Status
              <select
                value={status}
                disabled={busy}
                onChange={(event) =>
                  onState(
                    action.id,
                    event.target.value as PracticeStatus,
                    reflection,
                  )
                }
              >
                <option>Practicing</option>
                <option>Ready</option>
                <option>Paused</option>
                <option>Revisit</option>
              </select>
            </label>
            <Button disabled={busy} onClick={() => onLog(action.id)}>
              Log repetition
            </Button>
            <Button
              variant="outline"
              disabled={busy || quickCount === 0}
              onClick={() => onUndo(action.id)}
            >
              Undo
            </Button>
            <Link className="secondary-link" href={journalUrl}>
              Detailed journal + photos
            </Link>
          </>
        ) : (
          <a className="secondary-link" href={signInPath} target="_top">
            Sign in to log this action
          </a>
        )}
      </div>
      {signedIn && (
        <label className="practice-reflection">
          Optional reflection
          <textarea
            value={reflection}
            maxLength={2000}
            placeholder="What changed? What will you test next?"
            onChange={(event) => setReflection(event.target.value)}
            onBlur={() => {
              if (reflection !== state?.reflection)
                onState(action.id, status, reflection);
            }}
          />
        </label>
      )}
    </article>
  );
}
