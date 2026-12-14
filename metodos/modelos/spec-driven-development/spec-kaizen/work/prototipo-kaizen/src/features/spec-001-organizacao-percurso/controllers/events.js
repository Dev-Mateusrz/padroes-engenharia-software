import { createImportActions } from '../areas/import-actions.js';
import { registerLessonOrderEvents } from '../aulas/lesson-order-events.js';
import { createAreaActions } from '../areas/area-actions.js';
import { createArchiveActions } from '../arquivo/archive-actions.js';
import { createFormActions } from '../formularios/form-actions.js';
import { createMoveActions } from '../movimentacao/move-actions.js';
import { createFilterActions } from '../busca/filter-actions.js';
import { createNavigationActions } from '../navegacao/navigation-actions.js';
import { createPreviewActions } from '../previas/preview-actions.js';
import { createStudyActions } from '../aulas/study-actions.js';
import { createUndoActions } from '../persistencia/undo-actions.js';
import { createCoverController } from '../areas/cover-controller.js';
import { registerDialogEvents } from '../formularios/dialog-events.js';
import { normalize } from '@/utils/normalize-text.js';
export function registerEvents(ctx) {
  const {
    $,
    model,
    state,
    ui,
    filters,
    refreshFiltered,
    applyStudyCompletion,
    updateDraft,
    navigate,
    render,
    focusHeading,
    openMenu,
    closeMenu,
    closeModal,
  } = ctx;
  const actions = {
    ...createAreaActions(ctx),
    ...createImportActions(ctx),
    ...createArchiveActions(ctx),
    ...createFormActions(ctx),
    ...createMoveActions(ctx),
    ...createFilterActions(ctx),
    ...createNavigationActions(ctx),
    ...createPreviewActions(ctx),
    ...createStudyActions(ctx),
    ...createUndoActions(ctx),
  };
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
  const { readCover } = createCoverController(ctx);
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
    if (action === 'menu' || action === 'create-menu') {
      openMenu(target, id, action === 'create-menu' ? 'create' : 'actions');
      return;
    }
    closeMenu(action === 'new-topic' || action === 'new-lesson');
    const handler =
      actions[action] || (action.startsWith('tab-') ? actions.tab : null);
    handler?.({ action, id, item, target });
  });
  registerDialogEvents(ctx);
  registerLessonOrderEvents(ctx);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && state.menu) {
      event.preventDefault();
      closeMenu(true);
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
