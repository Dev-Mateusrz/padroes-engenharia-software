import { createPreferences } from './preferences.js';
import { Model } from '../domain/model.js';
import { seed } from '../data/seed.js';
import { createRepository } from './storage.js';
import { resolveRoute } from './routes.js';
import { $, esc } from '../shared/ui/html.js';
import { icon } from '../shared/ui/icons.js';
import { button, iconButton } from '../shared/ui/buttons.js';
import { HoverPreview } from '../shared/ui/hover-preview.js';
import { createMenu } from '../shared/ui/menu.js';
import { createPageParts } from '../shared/ui/page-parts.js';
import { createShell } from './shell.js';
import { createContentViews } from '../features/content/views.js';
import { createStudyViews } from '../features/study/views.js';
import { createAreaPages } from '../features/areas/pages.js';
import { createTopicPages } from '../features/topics/pages.js';
import { createDialogs } from '../features/content/dialogs.js';
import { registerEvents } from './events.js';
export function createApp() {
  const repository = createRepository();
  const loaded = repository.load();
  const model = new Model(loaded.state || seed);
  const preferences = createPreferences();
  const ui = {
    page: {},
    tab: {},
    mobile: false,
    collapsed: false,
    areaView: preferences.loadAreaView(),
  };
  const state = {
    route: null,
    modalState: null,
    menu: null,
    toastTimer: null,
    undo: null,
    opener: null,
    storageFailed: !loaded.available,
    hoverPreview: null,
  };
  function display() {
    return { summary: true, progress: true, path: false, source: true };
  }
  const levelClass = (x) =>
    ({ Básico: 'basic', Intermediário: 'intermediate', Avançado: 'advanced' })[
      x
    ] || 'neutral';
  const badge = (x) =>
    `<span class="badge ${levelClass(x)}">${esc(x || 'Sem nível')}</span>`;
  const labelFor = (item) =>
    item?.kind === 'area'
      ? 'Área'
      : item?.kind === 'lesson'
        ? 'Aula'
        : model.get(item?.parent)?.kind === 'area'
          ? 'Disciplina'
          : 'Subtópico';
  const href = (item) =>
    item.kind === 'area'
      ? '#/area/' + encodeURIComponent(item.id)
      : item.kind === 'lesson'
        ? '#/lesson/' + encodeURIComponent(item.id)
        : '#/topic/' + encodeURIComponent(item.id);
  const date = (raw) =>
    raw
      ? new Intl.DateTimeFormat('pt-BR', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        }).format(new Date(raw))
      : '—';
  const views = createContentViews({
    model,
    esc,
    icon,
    button,
    iconButton,
    badge,
    href,
    labelFor,
    date,
    display,
  });
  const studies = createStudyViews({
    model,
    esc,
    icon,
    button,
    iconButton,
    badge,
    href,
    display,
    filters,
  });
  function parseRoute() {
    return resolveRoute(location.hash);
  }
  function filters() {
    const key = location.hash;
    return (ui.page[key] ||= { query: '', level: '', completion: '' });
  }
  function navigate(hash) {
    closeMenu();
    if (location.hash === hash) {
      render();
      focusHeading();
    } else location.hash = hash;
  }
  function focusHeading() {
    const h = $('#content h1');
    if (h) {
      h.setAttribute('tabindex', '-1');
      h.focus({ preventScroll: true });
      h.addEventListener('blur', () => h.removeAttribute('tabindex'), {
        once: true,
      });
    }
  }
  function persist() {
    state.storageFailed = !repository.save(model.state);
  }
  function toast(message, canUndo = false, duration = 7000) {
    clearTimeout(state.toastTimer);
    const el = $('#toast');
    el.hidden = false;
    el.innerHTML = `${icon('check')}<span>${esc(message)}</span>${canUndo ? button('Desfazer', 'undo', '', 'small') : ''}`;
    state.toastTimer = setTimeout(() => {
      el.hidden = true;
      state.undo = null;
    }, duration);
  }
  function commit(change, message, canUndo = true) {
    const previous = JSON.stringify(model.state);
    change();
    if (canUndo) state.undo = previous;
    persist();
    render();
    toast(
      state.storageFailed
        ? message + ' Alteração mantida nesta sessão.'
        : message,
      canUndo,
    );
  }
  const context = {
    model,
    state,
    ui,
    preferences,
    views,
    studies,
    $,
    esc,
    icon,
    button,
    iconButton,
    badge,
    href,
    labelFor,
    date,
    display,
    filters,
  };
  const { breadcrumbs, sidebar } = createShell(context);
  const parts = createPageParts(context);
  const topicPages = createTopicPages({ ...context, ...parts });
  const { topicPage } = topicPages;
  const { areasPage, areaPage } = createAreaPages({
    ...context,
    ...parts,
    ...topicPages,
  });
  const { empty } = parts;
  const { openMenu, closeMenu } = createMenu(context);
  const { showModal, closeModal, readEditor, updateDraft } = createDialogs({
    ...context,
    toast,
    closeMenu,
    focusHeading,
  });
  function render() {
    state.hoverPreview?.close();
    state.route = parseRoute();
    const item = model.get(state.route.id);
    let content;
    if (state.route.type === 'areas') content = areasPage();
    else if (
      state.route.type === 'lesson' &&
      item?.kind === 'lesson' &&
      model.active(item.id)
    )
      content = studies.lessonPage(item);
    else if (item?.kind === state.route.type && model.active(item.id))
      content = state.route.type === 'area' ? areaPage(item) : topicPage(item);
    else
      content = empty(
        'Conteúdo não encontrado',
        'Volte às suas áreas para continuar navegando.',
        '',
        '',
      );
    $('#app').innerHTML =
      `<div class="app-shell ${ui.collapsed ? 'sidebar-collapsed' : ''}">${ui.mobile ? '<div class="sidebar-backdrop" data-action="sidebar-toggle"></div>' : ''}${sidebar()}<div class="workspace-main"><header class="topbar"><div class="row" style="flex-wrap:nowrap;min-width:0">${iconButton('Alternar sidebar', 'sidebar-toggle', '', 'panel')}<nav class="breadcrumb" aria-label="Caminho de navegação">${breadcrumbs()}</nav></div><div class="top-actions"><div class="avatar" aria-label="Espaço de Mateus Rodrigues">MR</div></div></header><main class="content" id="content">${content}${state.storageFailed ? '<p class="storage-notice">Armazenamento indisponível. As alterações desta prévia estão mantidas apenas na sessão atual.</p>' : ''}</main></div></div>`;
  }
  function applyStudyCompletion(id, done) {
    try {
      const active = document.activeElement,
        selector = active?.matches('[data-study-complete]')
          ? '[data-study-complete="' + CSS.escape(id) + '"]'
          : '[data-action="study-complete"][data-id="' + CSS.escape(id) + '"]';
      commit(
        () => model.setCompletion(id, done),
        done ? 'Aula concluída.' : 'Conclusão desmarcada.',
      );
      document.querySelector(selector)?.focus();
    } catch (error) {
      toast(error.message);
    }
  }
  function refreshFiltered() {
    const f = filters(),
      active = document.activeElement,
      selection = active?.selectionStart;
    render();
    const next = $('[data-filter="query"]');
    if (active?.matches('[data-filter="query"]') && next) {
      next.focus();
      if (selection !== null) next.setSelectionRange(selection, selection);
    }
    $('#announcer').textContent =
      $('.result-line')?.textContent || 'Resultados atualizados';
  }
  registerEvents({
    ...context,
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
  });
  state.hoverPreview = new HoverPreview({
    content: (id) => views.hover(model.get(id)),
  });
  if (!location.hash) history.replaceState(null, '', '#/areas');
  render();
}
