export function createPageParts({ model, filters, icon, esc, button }) {
  function metrics(id) {
    const item = model.get(id),
      s = model.stats(id),
      root = item?.kind === 'area';
    const stat = (symbol, value, label) =>
      `<div class="overview-stat">${icon(symbol)}<div><div class="stat-value">${value}</div><div class="stat-label">${label}</div></div></div>`;
    return `<div class="overview">${stat('layers', model.topics(id).length, root ? 'Disciplinas' : 'Subtópicos')}<span class="separator"></span>${stat('book', s.total, 'Aulas no percurso')}<span class="separator"></span>${stat('folder', model.projects(id).length, 'Projetos preparados')}<div class="overview-note">${s.total ? 'Organização flexível. Estude na ordem que fizer sentido para você.' : 'Um espaço em branco para o seu próximo aprendizado.'}</div></div>`;
  }
  function toolbar(placeholder, level = true) {
    const f = filters();
    return `<div class="toolbar"><div class="filters"><label class="search-field"><span class="sr-only">${placeholder}</span>${icon('search')}<input class="control" data-filter="query" placeholder="${placeholder}" value="${esc(f.query)}" autocomplete="off"></label>${level ? `<label><span class="sr-only">Filtrar por nível</span><select class="control" data-filter="level"><option value="">Todos os níveis</option>${['Básico', 'Intermediário', 'Avançado'].map((x) => `<option ${f.level === x ? 'selected' : ''}>${x}</option>`).join('')}</select></label>` : ''}</div></div>`;
  }
  function chips() {
    const f = filters(),
      values = [
        ['query', f.query && 'Busca: ' + f.query],
        ['level', f.level],
      ];
    return values.some((x) => x[1])
      ? `<div class="chips">${values
          .filter((x) => x[1])
          .map(
            ([k, v]) =>
              `<span class="chip">${esc(v)}<button type="button" data-action="clear-filter" data-id="${k}" aria-label="Remover filtro ${esc(v)}">${icon('close')}</button></span>`,
          )
          .join(
            '',
          )}${button('Limpar filtros', 'clear-filters', '', 'ghost small')}</div>`
      : '';
  }
  function empty(
    title,
    description,
    action = 'clear-filters',
    label = 'Limpar filtros',
    id = '',
  ) {
    return `<div class="empty-state">${icon('folder')}<h3>${esc(title)}</h3><p>${esc(description)}</p>${action ? button(label, action, id, '', action === 'clear-filters' ? 'close' : 'plus') : ''}</div>`;
  }

  return { metrics, toolbar, chips, empty };
}
