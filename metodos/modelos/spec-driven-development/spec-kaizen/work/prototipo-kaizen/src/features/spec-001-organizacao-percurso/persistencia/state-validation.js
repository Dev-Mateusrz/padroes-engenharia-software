export function isState(value) {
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
