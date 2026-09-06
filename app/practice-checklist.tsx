'use client';
import { useState } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
export function PracticeChecklist({ steps }: { steps: string[] }) {
  const [done, setDone] = useState<Record<number, boolean>>({});
  return (
    <section className="focus-steps">
      <div className="journal-toolbar">
        <h2>Work through the exercise</h2>
        <Button variant="ghost" onClick={() => setDone({})}>
          Reset checks
        </Button>
      </div>
      <p className="text-sm text-muted-foreground">
        Checks are temporary for this session; they do not mark the lesson
        mastered.
      </p>
      <ol>
        {steps.map((step, i) => (
          <li key={step} className={done[i] ? 'step-done' : ''}>
            <Checkbox
              id={'step-' + i}
              checked={!!done[i]}
              onCheckedChange={(checked) =>
                setDone({ ...done, [i]: checked === true })
              }
            />
            <label htmlFor={'step-' + i}>
              <span>Step {i + 1}</span>
              {step}
            </label>
          </li>
        ))}
      </ol>
      <p aria-live="polite">
        {Object.values(done).filter(Boolean).length} of {steps.length} steps
        checked
      </p>
    </section>
  );
}
