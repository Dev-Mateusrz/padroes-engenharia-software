export function areaResume(model, areaId) {
  const lessons = model.scope(areaId);
  const visited = lessons
    .filter((lesson) => Number.isFinite(Date.parse(lesson.lastAccessedAt)))
    .sort(
      (a, b) => Date.parse(b.lastAccessedAt) - Date.parse(a.lastAccessedAt),
    );
  const lesson = visited[0] || model.nextPending(areaId);
  if (!lesson) return null;
  const discipline = model
    .chain(lesson.id)
    .find((item) => item.kind === 'topic');
  return { lesson, discipline, visited: visited.length > 0 };
}

export function nextPending(model, areaId) {
  return model.studyOrder(areaId).find((x) => !x.done) || null;
}
