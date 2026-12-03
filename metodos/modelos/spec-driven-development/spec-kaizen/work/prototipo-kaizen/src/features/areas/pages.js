export function createAreaPages(ctx) {
  const {
    model,
    ui,
    views,
    filters,
    esc,
    icon,
    button,
    iconButton,
    metrics,
    toolbar,
    chips,
    empty,
    topicCollection,
  } = ctx;
  const card = (item, index) => views.card(item, index);
  function areasPage() {
    const rows = model.state.areas.filter((x) => model.active(x.id));
    const shown = model.filter(rows, { query: filters().query });
    const table = ui.areaView === 'table';
    const option = (id, label, symbol) =>
      `<button type="button" class="area-view-option ${ui.areaView === id || (!ui.areaView && id === 'grid') ? 'is-active' : ''}" data-action="area-view" data-id="${id}" aria-label="${label}" title="${label}" aria-pressed="${table ? id === 'table' : id === 'grid'}">${icon(symbol)}</button>`;
    return `<div class="page-title areas-heading"><h1>Minhas áreas</h1><div class="areas-heading-actions"><div class="area-view-switch" role="group" aria-label="Visualização das áreas">${option('grid', 'Exibir em blocos', 'grid')}${option('table', 'Exibir em tabela', 'list')}</div>${button('Nova área', 'new-area', '', 'primary', 'plus')}</div></div>${chips()}${shown.length ? (table ? views.areaTable(shown) : `<div class="areas-grid">${shown.map((item, index) => card(item, index)).join('')}</div>`) : empty(rows.length ? 'Nenhuma área encontrada' : 'O que você quer aprender?', 'Crie uma área para organizar seu aprendizado.', rows.length ? 'clear-filters' : 'new-area', rows.length ? 'Limpar filtros' : 'Criar área')}`;
  }
  function detailsPanel(item) {
    return views.detailContent(item);
  }
  function areaPage(item) {
    const tab = ui.tab[item.id] || 'topics';
    return `<div class="page-title"><div><div class="eyebrow">Área de estudo</div><h1>${esc(item.name)}</h1><p>${esc(item.description || 'Crie disciplinas e organize o seu percurso de aprendizado.')}</p></div><div class="row">${iconButton('Ações da área', 'menu', item.id)}${button('Nova disciplina', 'new-topic', item.id, 'primary', 'plus')}</div></div>${metrics(item.id)}<div class="tabs" role="tablist" aria-label="Conteúdo da área"><button role="tab" aria-selected="${tab === 'topics'}" aria-controls="area-panel" id="area-topics" class="tab" data-action="tab-topics">Disciplinas <span class="badge">${model.topics(item.id).length}</span></button><button role="tab" aria-selected="${tab === 'details'}" aria-controls="area-panel" id="area-details" class="tab" data-action="tab-details">Sobre a área</button></div><section id="area-panel" role="tabpanel" aria-labelledby="area-${tab === 'topics' ? 'topics' : 'details'}">${tab === 'topics' ? `${toolbar('Buscar disciplina...')}${chips()}<div id="filtered-results">${topicCollection(model.topics(item.id), item.id)}</div>` : detailsPanel(item)}</section>`;
  }

  return { areasPage, areaPage };
}
