export function createShell({ model, state, ui, href, icon, esc }) {
  function breadcrumbs() {
    let entries = [{ name: 'Áreas', url: '#/areas' }];
    if (state.route.type === 'areas' && state.route.section)
      entries.push({
        name: state.route.section === 'archived' ? 'Arquivados' : 'Lixeira',
        url: '#/areas/' + state.route.section,
      });
    if (
      state.route.type === 'area' ||
      state.route.type === 'topic' ||
      state.route.type === 'lesson'
    )
      entries.push(
        ...model
          .chain(state.route.id)
          .map((x) => ({ name: x.name, url: href(x) })),
      );
    return entries
      .map(
        (x, i) =>
          `${i ? icon('right') : ''}${i === entries.length - 1 ? `<span class="current">${esc(x.name)}</span>` : `<a href="${x.url}">${esc(x.name)}</a>`}`,
      )
      .join('');
  }
  function sidebar() {
    return `<aside class="sidebar ${ui.mobile ? 'mobile-open' : ''}" aria-label="Navegação principal"><a class="brand" href="#/areas"><span class="brand-mark">${icon('sprout')}</span><span class="nav-text">kaizen<span style="color:#8ca183">.</span></span></a><nav><div class="side-label nav-text">Organização</div><a class="side-link ${state.route.type === 'areas' ? 'active' : ''}" href="#/areas">${icon('grid')}<span class="nav-text">Minhas áreas</span><span class="count nav-text">${model.state.areas.filter((x) => model.active(x.id)).length}</span></a></nav><div class="side-bottom"><div class="profile"><div class="avatar">MR</div><div class="nav-text"><strong style="font-size:11px">Mateus Rodrigues</strong><div class="muted" style="font-size:10px">Espaço pessoal</div></div></div></div></aside>`;
  }

  return { breadcrumbs, sidebar };
}
