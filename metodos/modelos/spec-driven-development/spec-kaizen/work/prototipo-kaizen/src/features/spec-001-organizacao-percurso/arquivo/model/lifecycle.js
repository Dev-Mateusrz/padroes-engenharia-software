export function areaSection(model, id) {
  const item = model.get(id);
  if (item?.kind !== 'area') throw new Error('Escolha uma área.');
  return item.deletedAt ? 'trash' : item.archived ? 'archived' : 'active';
}

export function areaList(model, section = 'active') {
  return model.state.areas.filter(
    (item) => model.areaSection(item.id) === section,
  );
}

export function trashArea(model, id) {
  const item = model.get(id);
  if (item?.kind !== 'area' || item.deletedAt)
    throw new Error('Escolha uma área que ainda não esteja na lixeira.');
  item.deletedAt = new Date().toISOString();
  model.state.events.push({
    id: 'e-' + Math.random().toString(36).slice(2),
    target: id,
    action: 'Movida para a lixeira',
    date: item.deletedAt,
  });
  return item;
}

export function restoreArea(model, id) {
  const item = model.get(id);
  if (item?.kind !== 'area' || (!item.archived && !item.deletedAt))
    throw new Error('Esta área já está na lista de áreas ativas.');
  if (item.deletedAt) delete item.deletedAt;
  else {
    item.archived = false;
    delete item.archivedAt;
  }
  model.state.events.push({
    id: 'e-' + Math.random().toString(36).slice(2),
    target: id,
    action: 'Área restaurada',
    date: new Date().toISOString(),
  });
  return item;
}

export function purgeArea(model, id) {
  const item = model.get(id);
  if (item?.kind !== 'area' || !item.deletedAt)
    throw new Error('A exclusão definitiva só está disponível na lixeira.');
  const ids = new Set(
    model
      .all()
      .filter((x) => model.chain(x.id).some((parent) => parent.id === id))
      .map((x) => x.id),
  );
  model.state.areas = model.state.areas.filter((x) => !ids.has(x.id));
  model.state.topics = model.state.topics.filter((x) => !ids.has(x.id));
  model.state.lessons = model.state.lessons.filter((x) => !ids.has(x.id));
  model.state.projects = model.state.projects.filter((x) => !ids.has(x.parent));
  model.state.events = model.state.events.filter((x) => !ids.has(x.target));
  return item;
}

export function archive(model, id) {
  const item = model.get(id);
  if (!item || !model.active(id))
    throw new Error('Este registro já está fora do percurso ativo.');
  item.archived = true;
  item.archivedAt = new Date().toISOString();
  model.state.events.push({
    id: 'e-' + Math.random().toString(36).slice(2),
    target: id,
    action: 'Arquivado',
    date: item.archivedAt,
  });
  return item;
}

export function blocker(model, id) {
  return model
    .chain(id)
    .slice(0, -1)
    .find((x) => x.archived || x.deletedAt);
}

export function restore(model, id) {
  const item = model.get(id),
    blocker = model.blocker(id);
  if (!item || !item.archived || item.deletedAt)
    throw new Error('Este item não tem arquivamento próprio.');
  if (blocker) throw new Error('Restaure primeiro: ' + blocker.name + '.');
  item.archived = false;
  model.state.events.push({
    id: 'e-' + Math.random().toString(36).slice(2),
    target: id,
    action: 'Restaurado',
    date: new Date().toISOString(),
  });
  return item;
}
