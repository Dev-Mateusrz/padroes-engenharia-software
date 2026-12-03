export function createMenu({ model, state, icon }) {
  function closeMenu() {
    if (state.menu) {
      state.menu.remove();
      state.menu = null;
    }
  }
  function openMenu(target, id) {
    closeMenu();
    const item = model.get(id),
      isArea = item.kind === 'area';
    state.menu = document.createElement('div');
    state.menu.className = 'menu-pop';
    state.menu.setAttribute('role', 'menu');
    state.menu.setAttribute('aria-label', 'Ações de ' + item.name);
    const entry = (label, action, symbol, cls = '') =>
      `<button type="button" role="menuitem" class="${cls}" data-action="${action}" data-id="${id}">${icon(symbol)}${label}</button>`;
    state.menu.innerHTML = `${!isArea ? entry('Pré-visualizar', 'preview', 'eye') : ''}${entry('Editar', 'edit', 'edit')}${isArea ? '<hr>' + entry('Excluir área', 'delete-area', 'trash', 'destructive') : entry('Mover para...', 'move', 'move')}`;
    document.body.append(state.menu);
    const box = target.getBoundingClientRect();
    state.menu.style.left =
      Math.max(8, Math.min(box.right - 190, window.innerWidth - 198)) + 'px';
    state.menu.style.top =
      Math.min(
        box.bottom + 5,
        window.innerHeight - state.menu.offsetHeight - 8,
      ) + 'px';
    state.menu.querySelector('button').focus();
  }

  return { openMenu, closeMenu };
}
