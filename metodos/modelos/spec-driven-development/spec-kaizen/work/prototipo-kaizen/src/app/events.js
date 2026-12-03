import { normalize } from '../domain/model.js';
import { importAreaCover } from '../features/areas/import-cover.js';
export function registerEvents(ctx) {
  const {
    model,
    state,
    ui,
    preferences,
    views,
    $,
    href,
    labelFor,
    filters,
    refreshFiltered,
    applyStudyCompletion,
    updateDraft,
    readEditor,
    navigate,
    render,
    focusHeading,
    persist,
    toast,
    openMenu,
    closeMenu,
    showModal,
    closeModal,
  } = ctx;
  document.addEventListener('input', (event) => {
    const target = event.target;
    if (target.matches('[data-filter=query]')) {
      filters().query = target.value;
      refreshFiltered();
    }
    if (
      target.closest('#modal') &&
      target.matches('input,textarea,select') &&
      state.modalState &&
      !target.matches('[data-destination-search]')
    )
      state.modalState.dirty = true;
    if (target.closest('.editor-form')) updateDraft();
    if (target.matches('[data-destination-search]')) {
      const q = normalize(target.value);
      document
        .querySelectorAll('[data-destination-name]')
        .forEach(
          (row) => (row.hidden = !row.dataset.destinationName.includes(q)),
        );
    }
  });
  async function readCover(input) {
    const file = input.files?.[0];
    const session = state.modalState;
    const form = input.closest('form');
    if (!file || !session || session.coverPending) return;
    session.coverPending = true;
    form.querySelector('.area-cover-error').textContent = '';
    form.querySelector('.area-cover-feedback').textContent =
      'Preparando imagem…';
    form.querySelector('button[type=submit]').disabled = true;
    form
      .querySelectorAll(
        '[data-action=import-area-cover],[data-action=remove-area-cover]',
      )
      .forEach((button) => (button.disabled = true));
    try {
      const cover = await importAreaCover(file);
      if (state.modalState !== session || !form.isConnected) return;
      $('#area-cover-field').innerHTML = views.coverField(cover);
      session.dirty = true;
      updateDraft();
      form.querySelector('.area-cover-feedback').textContent =
        'Imagem pronta. Salve para aplicar à área.';
    } catch (error) {
      if (state.modalState === session && form.isConnected) {
        form.querySelector('.area-cover-error').textContent = error.message;
        form.querySelector('.area-cover-feedback').textContent = '';
      }
    } finally {
      session.coverPending = false;
      if (state.modalState === session && form.isConnected) {
        input.value = '';
        form.querySelector('button[type=submit]').disabled = false;
        form
          .querySelectorAll(
            '[data-action=import-area-cover],[data-action=remove-area-cover]',
          )
          .forEach((button) => (button.disabled = false));
      }
    }
  }
  document.addEventListener('change', (event) => {
    if (event.target.matches('[data-area-cover]')) {
      readCover(event.target);
      return;
    }
    if (event.target.dataset.studyComplete) {
      applyStudyCompletion(
        event.target.dataset.studyComplete,
        event.target.checked,
      );
      return;
    }
    if (event.target.dataset.filter) {
      filters()[event.target.dataset.filter] = event.target.value;
      refreshFiltered();
    }
    if (event.target.closest('.editor-form')) updateDraft();
    if (event.target.name === 'destination') {
      $('#move-path').textContent =
        model.path(event.target.value) +
        ' / ' +
        model.get(state.modalState.id).name;
      state.modalState.dirty = true;
    }
  });
  document.addEventListener('click', (event) => {
    if (event.target.closest('[data-preview-path],[data-open-preview-page]')) {
      closeModal(true);
      return;
    }
    const areaCard = event.target.closest('[data-area-card]');
    if (areaCard && !event.target.closest('a,button,input,select,textarea')) {
      navigate(areaCard.dataset.areaCard);
      return;
    }
    const target = event.target.closest('[data-action]');
    if (!target) {
      if (state.menu && !event.target.closest('.menu-pop')) closeMenu();
      return;
    }
    const action = target.dataset.action,
      id = target.dataset.id || '',
      item = model.get(id);
    if (target.tagName === 'A') event.preventDefault();
    if (action === 'menu') {
      openMenu(target, id);
      return;
    }
    closeMenu();
    if (action === 'area-view') {
      ui.areaView = id === 'table' ? 'table' : 'grid';
      preferences.saveAreaView(ui.areaView);
      render();
      $(`[data-action=area-view][data-id="${ui.areaView}"]`)?.focus();
    } else if (action === 'import-area-cover') {
      $('#area-cover-file').click();
    } else if (action === 'remove-area-cover') {
      $('#area-cover-field').innerHTML = views.coverField('');
      state.modalState.dirty = true;
      updateDraft();
      $('[data-action=import-area-cover]')?.focus();
    } else if (action === 'editor-delete-area') {
      showModal('delete-area', id);
    } else if (action === 'study-complete') {
      applyStudyCompletion(id, !item.done);
    } else if (action === 'preview' || action === 'preview-child') {
      showModal('preview', id);
    } else if (action === 'add-material') {
      $('#material-rows').insertAdjacentHTML(
        'beforeend',
        views.linkRow({}, $('#material-rows').children.length),
      );
      $('#materials-empty').hidden = true;
      state.modalState.dirty = true;
      updateDraft();
    } else if (action === 'remove-material') {
      target.closest('[data-material-row]').remove();
      $('#materials-empty').hidden = $('#material-rows').children.length > 0;
      state.modalState.dirty = true;
      updateDraft();
    } else if (action === 'sidebar-toggle') {
      if (matchMedia('(max-width:800px)').matches) ui.mobile = !ui.mobile;
      else ui.collapsed = !ui.collapsed;
      render();
      $('[data-action=sidebar-toggle]')?.focus();
    } else if (action === 'new-area') showModal('create', '', 'area');
    else if (action === 'new-topic') showModal('create', '', 'topic', id);
    else if (action === 'new-lesson') showModal('create', '', 'lesson', id);
    else if (action === 'edit') showModal('edit', id);
    else if (action === 'delete-area') showModal('delete-area', id);
    else if (action === 'move') showModal(action, id);
    else if (action === 'clear-filter') {
      filters()[id] = '';
      render();
    } else if (action === 'clear-filters') {
      Object.assign(filters(), { query: '', level: '', completion: '' });
      render();
    } else if (action.startsWith('tab-')) {
      ui.tab[state.route.id] = action.slice(4);
      Object.assign(filters(), { query: '', level: '' });
      render();
      $(`[data-action="${action}"]`)?.focus();
    } else if (action === 'close-modal') closeModal();
    else if (action === 'keep-editing') $('#discard').close();
    else if (action === 'discard-edits') {
      $('#discard').close();
      closeModal(true);
    } else if (action === 'modal-edit') {
      closeModal(true);
      showModal('edit', id);
    } else if (action === 'undo' && state.undo) {
      model.state = JSON.parse(state.undo);
      state.undo = null;
      persist();
      if (
        ['area', 'topic', 'lesson'].includes(state.route.type) &&
        !model.get(state.route.id)
      ) {
        const first = model.state.areas.find((x) => model.active(x.id));
        navigate(first ? href(first) : '#/areas');
      } else render();
      toast('Última alteração desfeita.');
    }
  });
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
        next = href(item);
        message =
          labelFor(item) +
          (labelFor(item) === 'Subtópico' ? ' criado' : ' criada') +
          ' na prévia.';
      } else if (s.type === 'delete-area') {
        model.removeArea(s.id);
        next = '#/areas';
        message = 'Área excluída.';
      } else if (s.type === 'edit') model.edit(s.id, data);
      else if (s.type === 'move') {
        model.move(s.id, data.destination);
        message = 'Conteúdo movido. O caminho foi atualizado.';
      }
      state.undo = previous;
      persist();
      closeModal(true);
      render();
      if (next) navigate(next);
      else focusHeading();
      toast(
        state.storageFailed
          ? message + ' Alteração mantida nesta sessão.'
          : message,
        true,
        s.type === 'delete-area' ? 20000 : 7000,
      );
    } catch (error) {
      const alert = $('#modal .form-error');
      if (alert) alert.textContent = error.message;
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && state.menu) {
      event.preventDefault();
      closeMenu();
    }
    if (
      state.menu &&
      ['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)
    ) {
      event.preventDefault();
      const rows = [...state.menu.querySelectorAll('button')],
        i = rows.indexOf(document.activeElement);
      rows[
        event.key === 'Home'
          ? 0
          : event.key === 'End'
            ? rows.length - 1
            : (i + (event.key === 'ArrowDown' ? 1 : -1) + rows.length) %
              rows.length
      ]?.focus();
    }
    const tab = event.target.closest('[role=tab]');
    if (tab && ['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) {
      event.preventDefault();
      const rows = [...tab.parentElement.querySelectorAll('[role=tab]')],
        i = rows.indexOf(tab),
        next =
          rows[
            event.key === 'Home'
              ? 0
              : event.key === 'End'
                ? rows.length - 1
                : (i + (event.key === 'ArrowRight' ? 1 : -1) + rows.length) %
                  rows.length
          ];
      next.click();
    }
  });
  window.addEventListener('hashchange', () => {
    ui.mobile = false;
    render();
    window.scrollTo(0, 0);
    focusHeading();
  });
}
