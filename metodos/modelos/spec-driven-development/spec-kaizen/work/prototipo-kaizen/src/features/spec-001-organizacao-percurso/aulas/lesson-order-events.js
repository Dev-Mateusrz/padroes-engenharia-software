export function registerLessonOrderEvents({ model, persist, render, toast }) {
  let dragged = null;
  const clear = () => {
    dragged = null;
    document
      .querySelectorAll('.lesson-drop-before,.lesson-drop-after')
      .forEach((row) =>
        row.classList.remove('lesson-drop-before', 'lesson-drop-after'),
      );
  };
  const targetRow = (event) => {
    const row = event.target.closest('[data-lesson-row]');
    const source = model.get(dragged),
      target = model.get(row?.dataset.lessonRow);
    return source?.kind === 'lesson' &&
      target?.kind === 'lesson' &&
      source.parent === target.parent &&
      source.id !== target.id
      ? row
      : null;
  };
  document.addEventListener('dragstart', (event) => {
    const handle = event.target.closest('[data-lesson-drag]');
    if (!handle) return;
    dragged = handle.dataset.lessonDrag;
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', dragged);
  });
  document.addEventListener('dragover', (event) => {
    const row = targetRow(event);
    document
      .querySelectorAll('.lesson-drop-before,.lesson-drop-after')
      .forEach((item) =>
        item.classList.remove('lesson-drop-before', 'lesson-drop-after'),
      );
    if (!row) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
    const bounds = row.getBoundingClientRect();
    row.classList.add(
      event.clientY < bounds.top + bounds.height / 2
        ? 'lesson-drop-before'
        : 'lesson-drop-after',
    );
  });
  document.addEventListener('drop', (event) => {
    const row = targetRow(event);
    if (!row) {
      clear();
      return;
    }
    event.preventDefault();
    const bounds = row.getBoundingClientRect();
    try {
      model.place(
        dragged,
        row.dataset.lessonRow,
        event.clientY < bounds.top + bounds.height / 2 ? 'before' : 'after',
      );
      persist();
      render();
      toast('Ordem das aulas atualizada.');
    } catch (error) {
      toast(error.message);
    }
    clear();
  });
  document.addEventListener('dragend', clear);
  document.addEventListener('keydown', (event) => {
    const handle = event.target.closest('[data-lesson-drag]');
    if (
      !handle ||
      !event.altKey ||
      !['ArrowUp', 'ArrowDown'].includes(event.key)
    )
      return;
    event.preventDefault();
    const id = handle.dataset.lessonDrag;
    if (!model.reorder(id, event.key === 'ArrowUp' ? -1 : 1)) return;
    persist();
    render();
    [...document.querySelectorAll('[data-lesson-drag]')]
      .find((item) => item.dataset.lessonDrag === id)
      ?.focus();
    toast('Ordem das aulas atualizada.');
  });
}
