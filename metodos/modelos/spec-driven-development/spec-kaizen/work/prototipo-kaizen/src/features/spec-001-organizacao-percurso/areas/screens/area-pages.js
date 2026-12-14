export function createAreaPages(ctx) {
  const {
    model,
    state,
    ui,
    views,
    filters,
    esc,
    icon,
    button,
    iconButton,
    href,
    chips,
    empty,
  } = ctx;
  const card = (item, index) => views.card(item, index);
  function areasPage() {
    const section = state.route?.section || 'active';
    const rows = model.areaList(section);
    const sections = [
      ['active', 'Áreas', 'grid'],
      ['archived', 'Arquivados', 'archive'],
      ['trash', 'Lixeira', 'trash'],
    ];
    const tabs = `<nav class="area-section-tabs" aria-label="Organização das áreas">${sections.map(([key, label, symbol]) => `<a class="area-section-tab ${section === key ? 'is-current' : ''}" href="${key === 'active' ? '#/areas' : '#/areas/' + key}" ${section === key ? 'aria-current="page"' : ''}>${icon(symbol)}<span>${label}</span><span class="area-section-count">${model.areaList(key).length}</span></a>`).join('')}</nav>`;
    const help =
      section === 'archived'
        ? 'As áreas arquivadas guardam seus conteúdos e progresso. Restaure uma área para voltar a estudar.'
        : section === 'trash'
          ? 'As áreas excluídas ficam aqui até você restaurá-las ou excluí-las definitivamente.'
          : '';
    const emptyContent =
      section === 'active'
        ? empty(
            rows.length
              ? 'Nenhuma área encontrada'
              : 'O que você quer aprender?',
            'Crie uma área para organizar seu aprendizado.',
            rows.length ? 'clear-filters' : 'new-area',
            rows.length ? 'Limpar filtros' : 'Criar área',
          )
        : empty(
            section === 'archived'
              ? 'Nenhuma área arquivada'
              : 'A lixeira está vazia',
            section === 'archived'
              ? 'Use Arquivar no menu de uma área para guardá-la aqui.'
              : 'As áreas que você excluir aparecerão aqui.',
            '',
            '',
          );
    const shown = model.filter(rows, { query: filters().query });
    const table = ui.areaView === 'table';
    const option = (id, label, symbol) =>
      `<button type="button" class="area-view-option ${ui.areaView === id || (!ui.areaView && id === 'grid') ? 'is-active' : ''}" data-action="area-view" data-id="${id}" aria-label="${label}" title="${label}" aria-pressed="${table ? id === 'table' : id === 'grid'}">${icon(symbol)}</button>`;
    return `<div class="page-title areas-heading"><h1>Minhas áreas</h1><div class="areas-heading-actions"><div class="area-view-switch" role="group" aria-label="Visualização das áreas">${option('grid', 'Exibir em blocos', 'grid')}${option('table', 'Exibir em tabela', 'list')}</div>${button('Importar área', 'import-area')}${button('Nova área', 'new-area', '', 'primary', 'plus')}</div></div>${chips()}${tabs}${help ? `<p class="area-section-help">${help}</p>` : ''}${shown.length ? (table ? views.areaTable(shown) : `<div class="areas-grid">${shown.map((item, index) => card(item, index)).join('')}</div>`) : emptyContent}`;
  }
  function areaPage(item) {
    const disciplines = model.topics(item.id);
    const list = disciplines.length
      ? `<div class="detail-children">${disciplines
          .map((discipline) => {
            const count = model.scope(discipline.id).length;
            return `<a href="${href(discipline)}">${icon('folder')}<span>${esc(discipline.name)}</span><small>${count} ${count === 1 ? 'aula' : 'aulas'}</small>${icon('right')}</a>`;
          })
          .join('')}</div>`
      : empty(
          'Ainda não há temas',
          'Crie um tema para organizar suas aulas.',
          'new-topic',
          'Criar Tema',
          item.id,
        );
    return `<div class="page-title"><div><div class="eyebrow">Área de estudo</div><h1>${esc(item.name)}</h1></div><div class="row">${iconButton('Ações da área', 'menu', item.id)}<button type="button" class="btn primary" data-action="create-menu" data-id="${esc(item.id)}" aria-haspopup="menu" aria-expanded="false" aria-controls="area-create-menu">${icon('plus')}Criar${icon('down')}</button></div></div><section class="detail-section" aria-labelledby="area-organization-title"><div class="section-heading"><div><h2 id="area-organization-title">TEMAS <span class="area-theme-count">${disciplines.length}<span class="sr-only"> ${disciplines.length === 1 ? 'tema' : 'temas'}</span></span></h2></div></div>${list}</section>`;
  }

  return { areasPage, areaPage };
}
