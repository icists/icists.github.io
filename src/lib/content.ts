import { getCollection, type CollectionKey } from 'astro:content';

/** Collections made of a single YAML file: return that file's data. */
export async function getSingle<C extends CollectionKey>(collection: C) {
  const [entry] = await getCollection(collection);
  if (!entry) throw new Error(`No content found for "${collection}"`);
  return entry.data;
}
