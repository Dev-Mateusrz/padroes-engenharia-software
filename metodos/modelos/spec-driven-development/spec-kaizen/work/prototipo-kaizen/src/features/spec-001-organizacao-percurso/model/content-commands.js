import { DEFAULT_AREA_PRIORITY } from '../areas/model/area-priority.js';

export function create(model, kind, parent, fields) {
  const prepared = model.prepare(kind, fields),
    name = prepared.name;
  if (kind !== 'area') {
    const owner = model.get(parent);
    if (
      !owner ||
      !model.active(parent) ||
      !['area', 'topic'].includes(owner.kind) ||
      (kind === 'lesson' && owner.kind !== 'topic')
    )
      throw new Error('Escolha um agrupamento ativo.');
  }
  const id =
    kind +
    '-' +
    Date.now().toString(36) +
    '-' +
    Math.random().toString(36).slice(2, 7);
  const item = { id, kind, name, archived: false };
  if (kind === 'area') {
    item.priority = DEFAULT_AREA_PRIORITY;
    item.description = fields.description || '';
    item.color = fields.color || 'emerald';
    model.state.areas.push(item);
  } else if (kind === 'topic') {
    Object.assign(item, {
      parent,
      level: fields.level || '',
      summary: fields.summary || '',
      expected: fields.expected || '',
      source: '',
    });
    model.state.topics.push(item);
  } else {
    Object.assign(item, {
      parent,
      done: false,
      review: false,
      finishMaterial: false,
      completedAt: null,
      source: '',
    });
    model.state.lessons.push(item);
  }
  Object.assign(item, prepared);
  return item;
}

export function edit(model, id, fields) {
  const item = model.get(id);
  if (!item || !model.active(id))
    throw new Error('Restaure este registro antes de editá-lo.');
  Object.assign(item, model.prepare(item.kind, fields));
  return item;
}
