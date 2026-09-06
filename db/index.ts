import { env } from 'cloudflare:workers';
export function database() {
  if (!env.DB) throw new Error('Private journal storage is unavailable.');
  return env.DB;
}
export function bucket() {
  if (!env.EVIDENCE) throw new Error('Private image storage is unavailable.');
  return env.EVIDENCE;
}
