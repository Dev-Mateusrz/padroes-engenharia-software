export function createStudyViews({ esc, icon, iconButton }) {
  function completion(lesson) {
    return `<label class="lesson-check" title="${lesson.done ? 'Desmarcar conclusão' : 'Marcar aula como concluída'}"><input type="checkbox" data-study-complete="${lesson.id}" ${lesson.done ? 'checked' : ''} aria-label="Concluir ${esc(lesson.name)}"><span aria-hidden="true">${icon('check')}</span></label>`;
  }
  function lessonList(rows) {
    return `<ul class="topic-lesson-list" aria-label="Aulas">${rows.map((item) => `<li data-lesson-row="${esc(item.id)}" class="topic-lesson-row ${item.done ? 'is-complete' : ''}"><button type="button" class="lesson-drag-handle" draggable="true" data-lesson-drag="${esc(item.id)}" aria-label="Mover ${esc(item.name)}" title="Arraste para mover ou use Alt + seta para cima/baixo">⠿</button>${completion(item)}<span class="lesson-study-link">${esc(item.name)}</span>${iconButton('Editar título de ' + item.name, 'edit', item.id, 'edit')}</li>`).join('')}</ul>`;
  }
  return { lessonList };
}
