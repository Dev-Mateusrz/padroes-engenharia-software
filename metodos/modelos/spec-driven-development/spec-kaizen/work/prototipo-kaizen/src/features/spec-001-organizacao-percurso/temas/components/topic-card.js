export function createTopicCard(ctx) {
  const {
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
    areaViews,
  } = ctx;

  function card(item, index) {
    const s = model.stats(item.id),
      area = item.kind === 'area',
      children = model.topics(item.id),
      projects = model.projects(item.id);
    if (area) return areaViews.card(item);
    return `<article class="topic-card v3-card ${item.kind}" ${area ? `data-area-card="${esc(href(item))}"` : ''} ${item.kind !== 'area' ? `data-hover-preview="${esc(item.id)}"` : ''}><div class="card-top"><div class="row"><span class="topic-symbol ${area ? (item.color === 'blue' ? 'blue' : item.color === 'amber' ? 'amber' : '') : ''}">${icon(area ? 'folder' : item.id === 'd15' ? 'spark' : item.kind === 'lesson' ? 'file' : 'book')}</span></div><div class="card-tools">${iconButton('Pré-visualizar ' + item.name, 'preview', item.id, 'eye')}${iconButton('Ações de ' + item.name, 'menu', item.id)}</div></div><div class="card-type-line"><span class="item-type">${labelFor(item)}</span></div><a class="card-title" href="${href(item)}">${esc(item.name)}</a>${!area ? `<div class="card-level">${badge(item.level)}</div>` : ''}${display().summary ? `<p class="card-description">${esc(item.summary || item.description || 'Personalize este espaço com um resumo do que você quer aprender.')}</p>` : ''}<div class="card-footer"><div class="content-counts"><span>${icon('book')}<strong>${s.total}</strong> aulas</span><span>${icon('layers')}<strong>${children.length}</strong> ${area ? 'disciplinas' : 'subtópicos'}</span>${projects.length ? `<span>${icon('folder')}${projects.length} ${projects.length === 1 ? 'projeto' : 'projetos'}</span>` : ''}</div>${display().progress ? `<div class="progress-summary"><div class="card-numbers"><span>${s.total ? s.done + ' de ' + s.total + ' concluídas' : 'Sem aulas'}</span><strong>${s.percent}%</strong></div><div class="meter" role="progressbar" aria-label="Progresso de ${esc(item.name)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${s.percent}"><span style="width:${s.percent}%"></span></div></div>` : ''}${display().path && item.parent ? `<div class="card-path">${icon('folder')}<span>${esc(model.path(item.parent))}</span></div>` : ''}<div class="card-bottom"><a href="${href(item)}">Abrir ${area ? 'área' : 'conteúdo'} ${icon('right')}</a>${button('Prévia', 'preview', item.id, 'ghost small', 'eye')}</div></div></article>`;
  }
  return card;
}
