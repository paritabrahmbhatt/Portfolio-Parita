import { getCollection, getEntry } from 'astro:content';
import type { CollectionEntry, CollectionKey } from 'astro:content';

/** Drafts show [VERIFY / ADD] markers; the live build removes them. */
export const DRAFT = import.meta.env.DEV || import.meta.env.MODE === 'draft';

const MARKER = /\[VERIFY/i;
export const isMissing = (v: unknown): boolean => typeof v === 'string' && MARKER.test(v);

/** Live build only: blanks marked text and drops marked list items and links. */
export function clean<T>(value: T): T {
  if (DRAFT) return value;
  if (typeof value === 'string') return (isMissing(value) ? '' : value) as T;
  if (Array.isArray(value)) {
    return value
      .filter((v) => !isMissing(v) && !(v && typeof v === 'object' && 'url' in v && isMissing(v.url)))
      .map(clean) as T;
  }
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, clean(v)])) as T;
  }
  return value;
}

/** One collection, cleaned. Entries whose `key` field is still missing are left out of the live build. */
export async function load<C extends CollectionKey>(name: C, key: string) {
  const entries = (await getCollection(name)) as { id: string; data: CollectionEntry<C>['data'] }[];
  return entries
    .filter((e) => DRAFT || !isMissing((e.data as Record<string, unknown>)[key]))
    .map((e) => ({ id: e.id, data: clean(e.data) }));
}

export async function loadProfile() {
  const entry = await getEntry('profile', 'profile');
  if (!entry) throw new Error('src/content/data/profile.yaml is missing');
  return clean(entry.data);
}

export async function loadProjects() {
  const all = await getCollection('projects', (p) => !p.data.hidden);
  return all
    .sort((a, b) => a.data.order - b.data.order)
    .map((entry) => ({ id: entry.id, entry, data: clean(entry.data) }));
}

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const path = (p: string) => (/^(https?:|mailto:|#)/.test(p) ? p : `${base}/${p.replace(/^\//, '')}`);
