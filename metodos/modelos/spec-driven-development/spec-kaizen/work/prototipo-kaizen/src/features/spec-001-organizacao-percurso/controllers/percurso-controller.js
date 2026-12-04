import { bindLessonEditor } from '../aulas/components/lesson-editor.js';
import { createLocationPicker } from '../formularios/components/location-picker.js';
import { createPriorityPicker } from '../areas/components/priority-picker.js';
import { createPreferences } from '../busca/view-preferences.js';
import { Model } from '../model/percurso.js';
import { seed } from '../catalogo/seed.js';
import { createRepository } from '../persistencia/percurso-repository.js';
import { esc } from '@/utils/html.js';
import { $ } from '@/components/ui/dom.js';
import { icon } from '@/components/ui/icons.js';
import { button, iconButton } from '@/components/ui/buttons.js';
import { createPercursoHoverPreview } from '../previas/hover-controller.js';
import { createMenu } from '../components/content-menu.js';
import { createPageParts } from '../components/page-parts.js';
import { createShell } from '../navegacao/navigation.js';
import { createContentViews } from '../components/content-views.js';
import { createStudyViews } from '../aulas/screens/study-views.js';
import { createAreaPages } from '../areas/screens/area-pages.js';
import { createTopicPages } from '../temas/screens/topic-pages.js';
import { createDialogs } from '../formularios/dialog-controller.js';
import { registerEvents } from './events.js';
export function createPercursoFeature({ resolveRoute, renderWorkspace }) {
  const priorityPicker = createPriorityPicker($('#modal'));
  const repository = createRepository();
  const loaded = repository.load();
  const model = new Model(loaded.state || seed);
  const locationPicker = createLocationPicker($('#modal'), model);
  bindLessonEditor($('#modal'));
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
    priorityPicker,
    locationPicker,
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
    const previousRoute = state.route;
    state.route = parseRoute();
    const item = model.get(state.route.id);
    if (
      state.route.type === 'lesson' &&
      (previousRoute?.type !== 'lesson' || previousRoute.id !== item?.id) &&
      model.recordLessonVisit(item?.id)
    )
      persist();
    let content;
    if (state.route.type === 'areas') content = areasPage();
    else if (
      model.area(item?.id)?.kind === 'area' &&
      !model.active(model.area(item.id).id)
    ) {
      const root = model.area(item.id),
        section = model.areaSection(root.id),
        label = section === 'trash' ? 'Lixeira' : 'Arquivados';
      content = `<div class="empty-state">${icon(section === 'trash' ? 'trash' : 'archive')}<h1>${section === 'trash' ? 'Área na lixeira' : 'Área arquivada'}</h1><p>Restaure esta área para acessar seus conteúdos.</p><a class="btn" href="#/areas/${section}">Ver ${label}</a></div>`;
    } else if (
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
    $('#app').innerHTML = renderWorkspace({
      ui,
      sidebar: sidebar(),
      breadcrumbs: breadcrumbs(),
      content,
      storageFailed: state.storageFailed,
      toggle: iconButton('Alternar sidebar', 'sidebar-toggle', '', 'panel'),
    });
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
    commit,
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
  state.hoverPreview = createPercursoHoverPreview({
    content: (id) => views.hover(model.get(id)),
  });
  if (!location.hash) history.replaceState(null, '', '#/areas');
  render();
}
