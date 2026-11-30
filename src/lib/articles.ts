import { getCollection, type CollectionEntry } from 'astro:content';
import type { PillarKey } from '../config/site';

export type NlArticle = CollectionEntry<'nl'>;

// File src/content/nl/buying-renting/kosten-koper-2026.md → pillar "buying-renting", slug "kosten-koper-2026"
export function splitId(id: string) {
  const [pillar, ...rest] = id.split('/');
  return { pillar: pillar as PillarKey, slug: rest.join('/') };
}
export const articleUrl = (a: NlArticle) => {
  const { pillar, slug } = splitId(a.id);
  return `/nl/${pillar}/${slug}/`;
};

export async function getNlArticles() {
  const all = await getCollection('nl', (a) => import.meta.env.DEV || !a.data.draft);
  return all.sort(
    (a, b) => +(b.data.updated ?? b.data.published) - +(a.data.updated ?? a.data.published),
  );
}
