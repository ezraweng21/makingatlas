export const attemptFields = [
  'setup',
  'prediction',
  'change',
  'result',
  'next',
] as const;
export type AttemptDraft = Record<(typeof attemptFields)[number], string>;
export type EvidenceRecord = {
  id: string;
  attempt_id: string;
  filename: string;
  content_type: string;
  size: number;
};
export type SavedAttempt = AttemptDraft & {
  id: string;
  lesson: string;
  created_at: string;
  path_action_id?: string | null;
  images: EvidenceRecord[];
};
export function validDraft(value: unknown): value is AttemptDraft {
  if (!value || typeof value !== 'object') return false;
  const v = value as Record<string, unknown>;
  return (
    attemptFields.every(
      (k) => typeof v[k] === 'string' && (v[k] as string).length <= 5000,
    ) &&
    !!(v.setup as string).trim() &&
    !!(v.result as string).trim()
  );
}
export function imageType(bytes: Uint8Array): string | null {
  if (
    bytes.length >= 8 &&
    [137, 80, 78, 71, 13, 10, 26, 10].every((v, i) => bytes[i] === v)
  )
    return 'image/png';
  if (
    bytes.length >= 3 &&
    bytes[0] === 255 &&
    bytes[1] === 216 &&
    bytes[2] === 255
  )
    return 'image/jpeg';
  if (
    bytes.length >= 12 &&
    String.fromCharCode(...bytes.slice(0, 4)) === 'RIFF' &&
    String.fromCharCode(...bytes.slice(8, 12)) === 'WEBP'
  )
    return 'image/webp';
  return null;
}
