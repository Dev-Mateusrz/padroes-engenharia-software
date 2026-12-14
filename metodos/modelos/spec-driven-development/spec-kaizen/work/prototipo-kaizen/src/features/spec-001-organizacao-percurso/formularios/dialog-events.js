export function registerDialogEvents(ctx) {
  const {
    $,
    model,
    ui,
    state,
    href,
    labelFor,
    readEditor,
    navigate,
    render,
    focusHeading,
    persist,
    toast,
    closeModal,
  } = ctx;
  $('#modal').addEventListener('cancel', (event) => {
    event.preventDefault();
    closeModal();
  });
  $('#modal').addEventListener('click', (event) => {
    if (event.target === $('#modal')) {
      const box = $('#modal').getBoundingClientRect();
      if (
        event.clientX < box.left ||
        event.clientX > box.right ||
        event.clientY < box.top ||
        event.clientY > box.bottom
      )
        closeModal();
    }
  });
  $('#modal').addEventListener('submit', (event) => {
    event.preventDefault();
    if (!state.modalState) return;
    if (state.modalState.coverPending) return;
    const data = readEditor(event.target),
      s = { ...state.modalState };
    try {
      const previous = JSON.stringify(model.state);
      let message = 'Alterações salvas na prévia.',
        next = null;
      if (s.type === 'create') {
        const item = model.create(s.kind, data.parent || s.parent, data);
        if (item.kind === 'lesson') ui.tab[item.parent] = 'lessons';
        next = href(item);
        message =
          labelFor(item) +
          (labelFor(item) === 'Subtópico' ? ' criado' : ' criada') +
          ' na prévia.';
      } else if (s.type === 'delete-area') {
        model.trashArea(s.id);
        next = '#/areas/trash';
        message = 'Área movida para a lixeira.';
      } else if (s.type === 'purge-area') {
        model.purgeArea(s.id);
        next = '#/areas/trash';
        message = 'Área excluída definitivamente.';
      } else if (s.type === 'edit') model.edit(s.id, data);
      else if (s.type === 'move') {
        model.move(s.id, data.destination);
        message = 'Conteúdo movido. O caminho foi atualizado.';
      }
      state.undo = s.type === 'purge-area' ? null : previous;
      persist();
      closeModal(true);
      render();
      if (next) navigate(next);
      else focusHeading();
      toast(
        state.storageFailed
          ? message + ' Alteração mantida nesta sessão.'
          : message,
        s.type !== 'purge-area',
        s.type === 'delete-area' ? 20000 : 7000,
      );
    } catch (error) {
      const alert = $('#modal .form-error');
      if (alert) alert.textContent = error.message;
    }
  });
}
