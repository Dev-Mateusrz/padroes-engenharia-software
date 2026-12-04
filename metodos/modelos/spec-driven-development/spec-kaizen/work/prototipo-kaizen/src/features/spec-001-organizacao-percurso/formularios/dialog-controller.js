import { normalize } from '@/utils/normalize-text.js';
export function createDialogs(ctx) {
  const {
    model,
    priorityPicker,
    locationPicker,
    state,
    views,
    $,
    esc,
    icon,
    button,
    iconButton,
    labelFor,
    toast,
    closeMenu,
    focusHeading,
  } = ctx;
  function modalHeader(title, sub, symbol = 'edit') {
    return `<header class="modal-head"><div><div class="row"><span class="topic-symbol" style="width:30px;height:30px">${icon(symbol)}</span><h2 id="modal-title">${esc(title)}</h2></div>${sub ? `<p>${esc(sub)}</p>` : ''}</div>${iconButton('Fechar modal', 'close-modal', '', 'close')}</header>`;
  }
  function field(label, name, value = '', type = 'input', optional = false) {
    return `<label class="field"><span>${label}${optional ? ' <span class="optional">Opcional</span>' : ''}</span>${type === 'textarea' ? `<textarea name="${name}" rows="3">${esc(value)}</textarea>` : `<input name="${name}" value="${esc(value)}" ${optional ? '' : 'required'} autocomplete="off">`}</label>`;
  }
  function footer(
    label = 'Salvar alterações',
    style = 'primary',
    hint = 'Alterações nesta prévia',
  ) {
    return `<footer class="modal-foot"><span class="muted small">${hint}</span><div class="row">${button('Cancelar', 'close-modal')}<button type="submit" class="btn ${style}">${esc(label)}</button></div></footer>`;
  }
  function showModal(type, id = '', kind = '', parent = '') {
    priorityPicker.close();
    locationPicker.close();
    if (type === 'preview' && model.get(id)?.kind === 'area') return;
    if (
      ['delete-area', 'purge-area'].includes(type) &&
      (model.get(id)?.kind !== 'area' ||
        (type === 'purge-area'
          ? !model.get(id).deletedAt
          : !!model.get(id).deletedAt))
    ) {
      toast('Esta área não está disponível.');
      return;
    }
    state.hoverPreview?.close();
    if (type === 'lesson') type = 'preview';
    closeMenu();
    const previousOpener = state.opener;
    state.opener = {
      action: document.activeElement?.dataset.action,
      id: document.activeElement?.dataset.id,
    };
    const previous = state.modalState;
    const returnEditor =
      type === 'delete-area' &&
      previous?.type === 'edit' &&
      previous?.editorKind === 'area'
        ? {
            id: previous.id,
            data: readEditor($('#modal .editor-form')),
            dirty: previous.dirty,
            opener: previousOpener,
          }
        : null;
    state.modalState = { type, id, kind, parent, dirty: false, returnEditor };
    const item = model.get(id);
    let html = '';
    if (type === 'create' || type === 'edit') {
      const isEdit = type === 'edit',
        actual = isEdit ? item.kind : kind,
        where = isEdit ? item.parent : parent;
      state.modalState.editorKind = actual;
      state.modalState.parent = where;
      html = views.editor(isEdit ? item : null, actual, where, isEdit);
    } else if (type === 'delete-area' || type === 'purge-area') {
      const permanent = type === 'purge-area';
      const related = model
          .all()
          .filter((x) => model.chain(x.id).some((parent) => parent.id === id)),
        ids = new Set(related.map((x) => x.id));
      const count = (total, label) =>
        `<div><strong>${total}</strong><span>${label}</span></div>`;
      html = `<form data-form="delete-area">${modalHeader(permanent ? 'Excluir definitivamente?' : 'Mover para a lixeira?', '', 'trash')}<div class="modal-body delete-area-body"><p class="delete-area-name">${esc(item.name)}</p><p id="delete-area-description">${permanent ? 'A área e todos os seus conteúdos serão apagados definitivamente, incluindo os itens arquivados. Esta ação não pode ser desfeita.' : 'A área e todos os seus conteúdos serão movidos para a lixeira. Você poderá restaurá-los depois.'}</p><div class="delete-area-counts">${count(related.filter((x) => x.kind === 'lesson').length, 'Aulas')}${count(related.filter((x) => x.kind === 'topic' && x.parent === id).length, 'Disciplinas')}${count(model.state.projects.filter((x) => ids.has(x.parent)).length, 'Projetos')}</div><p class="delete-area-undo">${permanent ? 'Revise os conteúdos afetados antes de confirmar.' : 'Você pode desfazer por 20 segundos ou restaurar pela Lixeira a qualquer momento.'}</p><div class="form-error" role="alert"></div></div><footer class="modal-foot">${button('Cancelar', 'close-modal')}<button type="submit" class="btn danger">${icon('trash')}${permanent ? 'Excluir definitivamente' : 'Mover para a lixeira'}</button></footer></form>`;
    } else if (type === 'preview') {
      html = views.preview(item);
    } else if (type === 'move') {
      const destinations = model.destinations(id);
      state.modalState.destination = item.parent;
      html = `<form data-form="move">${modalHeader('Mover ' + labelFor(item).toLowerCase(), 'Escolha um destino dentro da mesma área.', 'move')}<div class="modal-body"><div><div class="location-label">MOVENDO</div><strong class="small">${esc(item.name)}</strong><div class="muted small" style="margin-top:5px">De: ${esc(model.path(item.parent))}</div></div><label class="field">Buscar destino<input data-destination-search placeholder="Nome do agrupamento..." autocomplete="off"></label><div class="destination-list" role="radiogroup" aria-label="Destino do conteúdo">${destinations.map((x) => `<label class="destination-item" data-destination-name="${esc(normalize(model.path(x.id)))}"><input type="radio" name="destination" value="${x.id}" ${x.id === item.parent ? 'checked' : ''}><span>${esc(x.name)}<small>${esc(model.path(x.id))}</small></span></label>`).join('')}</div><div class="move-preview"><div class="location-label">NOVO CAMINHO</div><div class="path-block" id="move-path">${esc(model.path(item.parent) + ' / ' + item.name)}</div></div><div class="modal-callout">O conteúdo será colocado no fim da sequência. Identidade, marcações e vínculos são preservados.${item.kind === 'topic' ? ' Todos os descendentes acompanham o tópico.' : ''}</div><p class="form-error" role="alert"></p></div>${footer('Confirmar movimento')}</form>`;
    }
    const el = $('#modal');
    el.className =
      type === 'preview'
        ? 'preview-drawer'
        : type === 'create' || type === 'edit'
          ? 'editor-modal'
          : ['delete-area', 'purge-area'].includes(type)
            ? 'delete-area-dialog'
            : '';
    if (
      (type === 'create' || type === 'edit') &&
      (kind === 'area' || item?.kind === 'area')
    )
      el.className = 'editor-modal area-dialog';
    if (type === 'create' && ['topic', 'lesson'].includes(kind))
      el.className =
        'editor-modal theme-dialog' +
        (kind === 'lesson' ? ' lesson-dialog' : '');
    el.innerHTML = html;
    if (['delete-area', 'purge-area'].includes(type))
      el.setAttribute('aria-describedby', 'delete-area-description');
    else el.removeAttribute('aria-describedby');
    if (!el.open) el.showModal();
    if (type === 'create' || type === 'edit') updateDraft();
    setTimeout(
      () =>
        (['delete-area', 'purge-area'].includes(type)
          ? el.querySelector('.modal-foot [data-action=close-modal]')
          : el.querySelector('input:not([type=radio]),textarea') ||
            el.querySelector('button')
        )?.focus(),
      0,
    );
  }
  function closeModal(force = false) {
    if (!force && state.modalState?.returnEditor) {
      const previous = state.modalState.returnEditor;
      showModal('edit', previous.id);
      const form = $('#modal .editor-form');
      form.elements.namedItem('name').value = previous.data.name;
      form.elements.namedItem('description').value = previous.data.description;
      form.elements.namedItem('priority').value = previous.data.priority;
      $('#area-cover-field').innerHTML = views.coverField(
        previous.data.coverImage,
      );
      state.modalState.dirty = previous.dirty;
      state.opener = previous.opener;
      updateDraft();
      return;
    }
    if (
      !force &&
      state.modalState?.dirty &&
      ['create', 'edit', 'move'].includes(state.modalState.type)
    ) {
      const d = $('#discard');
      d.innerHTML = `<div class="modal-head"><h2 id="discard-title">Descartar alterações?</h2></div><div class="modal-body"><p class="muted small">Você tem alterações que ainda não foram aplicadas. Pode continuar editando ou descartá-las.</p></div><div class="modal-foot">${button('Continuar editando', 'keep-editing')}${button('Descartar', 'discard-edits', '', 'danger')}</div>`;
      d.showModal();
      return;
    }
    const previousModal = state.modalState;
    $('#modal').close();
    $('#modal').innerHTML = '';
    state.modalState = null;
    const selector = state.opener?.action
      ? `[data-action="${CSS.escape(state.opener.action)}"][data-id="${CSS.escape(state.opener.id || '')}"]`
      : null;
    const fallback = previousModal?.id
      ? document.querySelector(
          '[data-action=edit][data-id="' + CSS.escape(previousModal.id) + '"]',
        ) ||
        document.querySelector(
          '[data-action=menu][data-id="' + CSS.escape(previousModal.id) + '"]',
        )
      : null;
    const focusTarget = (selector && $(selector)) || fallback;
    if (focusTarget) focusTarget.focus({ preventScroll: true });
    else focusHeading();
  }
  function readEditor(form) {
    const data = Object.fromEntries(new FormData(form));
    if (form.querySelector('#material-rows'))
      data.links = [...form.querySelectorAll('[data-material-row]')].map(
        (x) => ({
          label: x.querySelector('[data-link-label]').value,
          url: x.querySelector('[data-link-url]').value,
        }),
      );
    return data;
  }
  function updateDraft() {
    const form = $('#modal .editor-form');
    if (!form || !state.modalState) return;
    priorityPicker.sync(form);
    locationPicker.sync(form);
    const data = readEditor(form),
      parent = data.parent || state.modalState.parent;
    $('#draft-preview').innerHTML = views.draft(
      data,
      state.modalState.editorKind,
      parent,
      model.get(state.modalState.id),
    );
    if (form.matches('.lesson-editor')) {
      const count = (data.links || []).filter((link) =>
        link.url?.trim(),
      ).length;
      form.querySelector('[data-lesson-material-count]').textContent = count;
      form.querySelector('button[type=submit]').disabled =
        model.get(data.parent)?.kind !== 'topic';
    }
    if (
      state.modalState.type === 'create' &&
      state.modalState.editorKind === 'topic'
    ) {
      const name = model.get(parent)?.kind === 'area' ? 'Tema' : 'subtópico';
      $('#modal-title').textContent = 'Novo ' + name;
      form.querySelector('button[type=submit]').innerHTML =
        icon('check') + 'Criar ' + name;
    }
  }

  return { showModal, closeModal, readEditor, updateDraft };
}
