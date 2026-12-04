const routeKinds = new Set(['areas', 'area', 'topic', 'lesson']);

/** Resolve hash navigation without throwing on incomplete or malformed URLs. */
export function resolveRoute(hash = '') {
  const [type = '', rawId = '', ...extra] = hash
    .replace(/^#\/?/, '')
    .split('/');
  if (!type || !routeKinds.has(type) || extra.length) return { type: 'areas' };
  if (type === 'areas')
    return ['archived', 'trash'].includes(rawId)
      ? { type: 'areas', section: rawId }
      : { type: 'areas' };
  try {
    const id = decodeURIComponent(rawId);
    return id ? { type, id } : { type: 'areas' };
  } catch {
    return { type: 'areas' };
  }
}
