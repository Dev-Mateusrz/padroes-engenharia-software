export function place(model, id, targetId, position = 'before') {
  const item = model.get(id),
    target = model.get(targetId);
  if (
    !item ||
    !target ||
    !model.active(id) ||
    !model.active(targetId) ||
    item.kind !== target.kind ||
    item.parent !== target.parent ||
    !['before', 'after'].includes(position)
  )
    throw new Error('Reordene apenas registros do mesmo agrupamento.');
  if (id === targetId) return item;
  const list =
    item.kind === 'area'
      ? model.state.areas
      : item.kind === 'lesson'
        ? model.state.lessons
        : model.state.topics;
  list.splice(list.indexOf(item), 1);
  list.splice(list.indexOf(target) + (position === 'after' ? 1 : 0), 0, item);
  return item;
}

export function destinations(model, id) {
  const item = model.get(id);
  if (!item || item.kind === 'area' || !model.active(id)) return [];
  return [...model.state.areas, ...model.state.topics].filter(
    (target) =>
      model.active(target.id) &&
      model.area(target.id)?.id === model.area(id)?.id &&
      target.id !== id &&
      !model.chain(target.id).some((x) => x.id === id) &&
      (item.kind !== 'lesson' || target.kind === 'topic'),
  );
}

export function move(model, id, parent) {
  const item = model.get(id);
  if (!model.destinations(id).some((x) => x.id === parent))
    throw new Error(
      'O destino deve estar ativo, na mesma área e fora do próprio ramo.',
    );
  if (item.parent === parent) return item;
  const list =
    item.kind === 'lesson' ? model.state.lessons : model.state.topics;
  list.splice(list.indexOf(item), 1);
  item.parent = parent;
  list.push(item);
  return item;
}

export function reorder(model, id, offset) {
  const item = model.get(id),
    siblings = model.siblings(id),
    at = siblings.findIndex((x) => x.id === id),
    next = at + offset;
  if (
    !item ||
    at < 0 ||
    next < 0 ||
    next >= siblings.length ||
    ![-1, 1].includes(offset)
  )
    return false;
  const list =
    item.kind === 'area'
      ? model.state.areas
      : item.kind === 'lesson'
        ? model.state.lessons
        : model.state.topics;
  const a = list.indexOf(item),
    b = list.indexOf(siblings[next]);
  [list[a], list[b]] = [list[b], list[a]];
  return true;
}
