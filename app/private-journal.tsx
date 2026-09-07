'use client';
import { useEffect, useState, useRef } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
} from '@/components/ui/alert-dialog';
import {
  attemptFields,
  type AttemptDraft,
  type SavedAttempt,
} from './journal-contract';
import { guideUrl } from './guide-utils';
import type { SubjectId } from './atlas-data';
const blank: AttemptDraft = {
  setup: '',
  prediction: '',
  change: '',
  result: '',
  next: '',
};
const labels: Record<keyof AttemptDraft, string> = {
  setup: 'Setup / baseline',
  prediction: 'What do you predict?',
  change: 'One change to test',
  result: 'What actually happened?',
  next: 'Next adjustment',
};
async function responseData(r: Response) {
  const data = (await r.json()) as {
    error?: string;
    attempt: SavedAttempt;
    attempts: SavedAttempt[];
  };
  if (!r.ok) throw new Error(data.error || 'Request failed.');
  return data;
}
async function prepareImage(file: File) {
  if (
    !['image/jpeg', 'image/png', 'image/webp'].includes(file.type) ||
    file.size > 10000000
  )
    throw new Error('Choose a JPEG, PNG, or WebP under 10 MB.');
  const bitmap = await createImageBitmap(file);
  try {
    if (bitmap.width * bitmap.height > 40000000)
      throw new Error('Choose an image under 40 megapixels.');
    const scale = Math.min(1, 1600 / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Image preparation is unavailable.');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob>((resolve, reject) =>
      canvas.toBlob(
        (b) =>
          b ? resolve(b) : reject(new Error('Image preparation failed.')),
        'image/jpeg',
        0.85,
      ),
    );
    if (blob.size > 2000000)
      throw new Error(
        'Image is still too large after resizing. Use a smaller copy.',
      );
    return blob;
  } finally {
    bitmap.close();
  }
}
export function CloudJournal({
  lesson,
  pathAction,
}: {
  lesson?: string;
  pathAction?: string;
}) {
  const [attempts, setAttempts] = useState<SavedAttempt[]>([]),
    [draft, setDraft] = useState(blank),
    [busy, setBusy] = useState(false),
    [loading, setLoading] = useState(true),
    [error, setError] = useState(''),
    [message, setMessage] = useState(''),
    [remove, setRemove] = useState<{ url: string; label: string } | null>(null);
  const [selected, setSelected] = useState<File[]>([]);
  const input = useRef<HTMLInputElement>(null);
  const endpoint =
    '/api/journal' + (lesson ? '?lesson=' + encodeURIComponent(lesson) : '');
  async function reload() {
    const data = await responseData(
      await fetch(endpoint, { cache: 'no-store' }),
    );
    setAttempts(data.attempts);
  }
  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch(endpoint, { cache: 'no-store' })
      .then(responseData)
      .then((d) => {
        if (active) setAttempts(d.attempts);
      })
      .catch((e) => {
        if (active) setError(e.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [endpoint]);
  async function upload(id: string, files: File[]) {
    for (const file of files) {
      const blob = await prepareImage(file);
      await responseData(
        await fetch('/api/journal/images?attempt=' + encodeURIComponent(id), {
          method: 'POST',
          headers: { 'x-atlas-request': '1', 'Content-Type': 'image/jpeg' },
          body: blob,
        }),
      );
    }
  }
  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!lesson) return;
    setBusy(true);
    setError('');
    setMessage('');
    let saved = false;
    try {
      const data = await responseData(
        await fetch('/api/journal', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-atlas-request': '1',
          },
          body: JSON.stringify({ ...draft, lesson, pathActionId: pathAction }),
        }),
      );
      saved = true;
      setDraft(blank);
      setMessage('Attempt saved privately.');
      await upload(data.attempt.id, selected);
      setSelected([]);
      if (input.current) input.current.value = '';
      await reload();
    } catch (e) {
      setError(
        (e as Error).message +
          (saved
            ? ' The text is saved; use “Attach image” on that attempt to retry.'
            : ''),
      );
      if (saved) {
        try {
          await reload();
        } catch {}
      }
    } finally {
      setBusy(false);
    }
  }
  async function attach(id: string, files: File[]) {
    setBusy(true);
    setError('');
    try {
      await upload(id, files.slice(0, 2));
      await reload();
      setMessage('Image saved privately.');
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }
  async function confirmDelete() {
    if (!remove) return;
    setBusy(true);
    try {
      await responseData(
        await fetch(remove.url, {
          method: 'DELETE',
          headers: { 'x-atlas-request': '1' },
        }),
      );
      await reload();
      setMessage('Removed from your online journal. This cannot be undone.');
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
      setRemove(null);
    }
  }
  function exportText() {
    const blob = new Blob(
      [
        JSON.stringify(
          { exportedAt: new Date().toISOString(), attempts },
          null,
          2,
        ),
      ],
      { type: 'application/json' },
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'making-atlas-private-journal.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return (
    <>
      <div className="journal-toolbar">
        {lesson ? (
          <>
            <h2>{lesson.slice(lesson.indexOf(':') + 1)}</h2>
            <Link href="/journal">All my attempts →</Link>
          </>
        ) : (
          <p>Open “Private journal” from a lesson to record a new attempt.</p>
        )}
        <Button
          variant="outline"
          disabled={!attempts.length}
          onClick={exportText}
        >
          Export text records
        </Button>
      </div>
      {lesson && (
        <form className="attempt-form" onSubmit={save}>
          {pathAction && (
            <p className="practice-linked-note">
              This detailed attempt will also count as evidence for the selected
              Cooking Journey action.
            </p>
          )}
          {attemptFields.map((k) => (
            <label key={k}>
              {labels[k]}
              <textarea
                className="lesson-notes"
                required={k === 'setup' || k === 'result'}
                maxLength={5000}
                value={draft[k]}
                onChange={(e) => setDraft({ ...draft, [k]: e.target.value })}
              />
            </label>
          ))}
          <label className="attachment-input">
            Comparison photos (optional, up to two)
            <input
              ref={input}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              onChange={(e) => {
                const files = Array.from(e.target.files || []);
                if (files.length > 2) {
                  setError('Choose up to two images.');
                  e.target.value = '';
                  setSelected([]);
                } else {
                  setSelected(files);
                  setError('');
                }
              }}
            />
            <span>
              JPEG, PNG, WebP · up to 10 MB each before resizing. Images are
              saved as JPEGs up to 1,600 pixels, without the original file
              metadata. Keep your original files.
            </span>
          </label>
          <Button disabled={busy || loading}>
            {busy ? 'Saving…' : 'Save privately'}
          </Button>
        </form>
      )}
      <p role="status">{message}</p>
      {error && (
        <div role="alert" className="journal-error">
          {error}
          <Button
            variant="outline"
            onClick={() => {
              setError('');
              reload().catch((e) => setError(e.message));
            }}
          >
            Retry loading
          </Button>
        </div>
      )}
      {loading ? (
        <p>Loading your journal…</p>
      ) : attempts.length === 0 ? (
        <p>
          No saved attempts yet. Complete a lesson’s exercise, then record what
          changed.
        </p>
      ) : (
        <div className="saved-attempts">
          {attempts.map((a) => (
            <article key={a.id} className="saved-attempt">
              <div className="saved-attempt-header">
                <Link
                  href={guideUrl(
                    a.lesson.split(':')[0] as SubjectId,
                    a.lesson.slice(a.lesson.indexOf(':') + 1),
                  )}
                >
                  {a.lesson.slice(a.lesson.indexOf(':') + 1)}
                </Link>
                <span>{a.created_at.slice(0, 10)}</span>
              </div>
              <dl>
                {attemptFields.map((k) => (
                  <div key={k}>
                    <dt>{labels[k]}</dt>
                    <dd>{a[k] || 'Not recorded'}</dd>
                  </div>
                ))}
              </dl>
              <div className="evidence-pair">
                {a.images.map((img, i) => (
                  <figure key={img.id}>
                    <img
                      src={`/api/journal/images/${img.id}`}
                      alt={`Your practice comparison ${i === 0 ? 'A' : 'B'}`}
                      loading="lazy"
                    />
                    <figcaption>
                      Comparison {i === 0 ? 'A' : 'B'} ·{' '}
                      <a href={`/api/journal/images/${img.id}?download=1`}>
                        Download image
                      </a>
                      <Button
                        variant="ghost"
                        disabled={busy}
                        onClick={() =>
                          setRemove({
                            url: '/api/journal/images/' + img.id,
                            label: 'this image',
                          })
                        }
                      >
                        Remove image
                      </Button>
                    </figcaption>
                  </figure>
                ))}
              </div>
              <div className="lesson-stage-row">
                {a.images.length < 2 && (
                  <label className="attach-button">
                    Attach image
                    <input
                      disabled={busy}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) void attach(a.id, [file]);
                        e.target.value = '';
                      }}
                    />
                  </label>
                )}
                <Button
                  variant="outline"
                  disabled={busy}
                  onClick={() =>
                    setRemove({
                      url: '/api/journal/' + a.id,
                      label: 'this attempt and its images',
                    })
                  }
                >
                  Delete attempt
                </Button>
              </div>
            </article>
          ))}
        </div>
      )}
      <p className="text-sm text-muted-foreground">
        Limits: 100 attempts per lesson, 500 per account, two images per
        attempt. Text export does not contain image bytes; download images
        separately. Original device-only notes remain in their original browser.
      </p>
      <AlertDialog
        open={!!remove}
        onOpenChange={(open) => {
          if (!open) setRemove(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {remove?.label}?</AlertDialogTitle>
            <AlertDialogDescription>
              This permanently removes the selected record from online storage.
              Download anything you want to keep first.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep it</AlertDialogCancel>
            <AlertDialogAction onClick={() => void confirmDelete()}>
              Delete permanently
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
