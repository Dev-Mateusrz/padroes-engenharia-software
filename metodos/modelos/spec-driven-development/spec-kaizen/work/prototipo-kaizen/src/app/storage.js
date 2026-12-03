export const STORAGE_KEY = 'kaizen-prototype-v12';

function isState(value) {
  if (value?.version !== 2) return false;
  const collections = ['areas', 'topics', 'lessons', 'projects', 'events'];
  if (!collections.every((key) => Array.isArray(value[key]))) return false;
  if (
    !collections.every((key) =>
      value[key].every((item) => item && typeof item === 'object'),
    )
  )
    return false;
  const kinds = { areas: 'area', topics: 'topic', lessons: 'lesson' };
  const records = new Map();
  for (const [key, kind] of Object.entries(kinds)) {
    for (const item of value[key]) {
      if (
        typeof item.id !== 'string' ||
        !item.id ||
        records.has(item.id) ||
        item.kind !== kind ||
        typeof item.name !== 'string'
      )
        return false;
      records.set(item.id, item);
    }
  }
  for (const item of [...value.topics, ...value.lessons]) {
    const parent = records.get(item.parent);
    if (
      !parent ||
      !['area', 'topic'].includes(parent.kind) ||
      (item.kind === 'lesson' && parent.kind !== 'topic')
    )
      return false;
    const seen = new Set([item.id]);
    let cursor = parent;
    while (cursor) {
      if (seen.has(cursor.id)) return false;
      seen.add(cursor.id);
      cursor = records.get(cursor.parent);
    }
  }
  return true;
}

/** Storage access is lazy so blocked localStorage still allows an in-memory session. */
export function createRepository(getStorage = () => globalThis.localStorage) {
  return {
    load() {
      let raw;
      try {
        raw = getStorage().getItem(STORAGE_KEY);
      } catch {
        return { state: null, available: false };
      }
      try {
        const state = JSON.parse(raw);
        return { state: isState(state) ? state : null, available: true };
      } catch {
        return { state: null, available: true };
      }
    },
    save(state) {
      try {
        getStorage().setItem(STORAGE_KEY, JSON.stringify(state));
        return true;
      } catch {
        return false;
      }
    },
  };
}
