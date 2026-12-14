export function createMenu({ model, state, icon }) {
  function closeMenu(restoreFocus = false) {
    if (state.menu) {
      state.menu.remove();
      state.menu = null;
      state.menuTarget?.setAttribute('aria-expanded', 'false');
      if (restoreFocus && state.menuTarget?.isConnected)
        state.menuTarget.focus({ preventScroll: true });
      state.menuTarget = null;
    }
  }
  function openMenu(target, id, mode = 'actions') {
    if (state.menu && state.menuTarget === target) {
      closeMenu(true);
      return;
    }
    closeMenu();
    const item = model.get(id),
      isArea = item.kind === 'area';
    state.menu = document.createElement('div');
    state.menu.className = 'menu-pop';
    state.menu.setAttribute('role', 'menu');
    state.menu.setAttribute(
      'aria-label',
      mode === 'create' ? 'Criar conteúdo' : 'Ações de ' + item.name,
    );
    state.menuTarget = target;
    if (mode === 'create') {
      state.menu.id = 'area-create-menu';
      state.menu.classList.add('area-create-menu');
      target.setAttribute('aria-expanded', 'true');
    }
    const entry = (label, action, symbol, cls = '') =>
      `<button type="button" role="menuitem" class="${cls}" data-action="${action}" data-id="${id}">${icon(symbol)}${label}</button>`;
    if (mode === 'create')
      state.menu.innerHTML =
        entry('Criar Tema', 'new-topic', 'folder') +
        entry('Criar Aula', 'new-lesson', 'file');
    else if (isArea) {
      const section = model.areaSection(id);
      state.menu.innerHTML =
        section === 'trash'
          ? entry('Restaurar área', 'restore-area', 'restore') +
            '<hr>' +
            entry(
              'Excluir definitivamente',
              'purge-area',
              'trash',
              'destructive',
            )
          : section === 'archived'
            ? entry('Restaurar área', 'restore-area', 'restore') +
              '<hr>' +
              entry('Excluir área', 'delete-area', 'trash', 'destructive')
            : entry('Editar', 'edit', 'edit') +
              entry('Arquivar', 'archive-area', 'archive') +
              '<hr>' +
              entry('Excluir área', 'delete-area', 'trash', 'destructive');
    } else
      state.menu.innerHTML =
        entry('Pré-visualizar', 'preview', 'eye') +
        entry(
          item.kind === 'lesson' ? 'Editar título' : 'Editar tema',
          'edit',
          'edit',
        ) +
        entry('Mover para...', 'move', 'move');
    document.body.append(state.menu);
    const box = target.getBoundingClientRect();
    state.menu.style.left =
      Math.max(
        8,
        Math.min(
          box.right - state.menu.offsetWidth,
          window.innerWidth - state.menu.offsetWidth - 8,
        ),
      ) + 'px';
    state.menu.style.top =
      Math.min(
        box.bottom + 5,
        window.innerHeight - state.menu.offsetHeight - 8,
      ) + 'px';
    state.menu.querySelector('button').focus();
  }

  return { openMenu, closeMenu };
}
