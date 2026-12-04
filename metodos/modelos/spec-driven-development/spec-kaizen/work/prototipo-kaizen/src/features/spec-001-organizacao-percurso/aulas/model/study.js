export function studyOrder(model, scopeId) {
  const scope = model.get(scopeId);
  if (
    !scope ||
    !model.active(scopeId) ||
    !['area', 'topic'].includes(scope.kind)
  )
    return [];
  const result = [],
    seen = new Set();
  const visit = (id) => {
    if (seen.has(id) || !model.active(id)) return;
    seen.add(id);
    if (model.get(id)?.kind === 'topic') result.push(...model.lessons(id));
    for (const topic of model.topics(id)) visit(topic.id);
  };
  visit(scopeId);
  return result;
}

export function recordLessonVisit(model, id) {
  const lesson = model.get(id);
  if (lesson?.kind !== 'lesson' || !model.active(id)) return false;
  lesson.lastAccessedAt = new Date().toISOString();
  return true;
}

export function studyLessons(model, areaId = '') {
  return areaId
    ? model.studyOrder(areaId)
    : model.state.areas
        .filter((x) => model.active(x.id))
        .flatMap((x) => model.studyOrder(x.id));
}

export function setCompletion(model, id, done) {
  const lesson = model.get(id);
  if (lesson?.kind !== 'lesson' || !model.active(id))
    throw new Error('Abra uma aula ativa para alterar sua conclusão.');
  if (lesson.done === !!done) return lesson;
  const date = new Date().toISOString();
  lesson.done = !!done;
  lesson.completedAt = done ? date : null;
  model.state.events.push({
    id: 'e-' + Math.random().toString(36).slice(2),
    target: id,
    action: done ? 'Concluída' : 'Conclusão desmarcada',
    date,
  });
  return lesson;
}

export function setStudyFlag(model, id, flag, value) {
  const lesson = model.get(id);
  if (
    lesson?.kind !== 'lesson' ||
    !model.active(id) ||
    !['review', 'finishMaterial'].includes(flag)
  )
    throw new Error('Marcação de estudo inválida.');
  lesson[flag] = !!value;
  return lesson;
}
