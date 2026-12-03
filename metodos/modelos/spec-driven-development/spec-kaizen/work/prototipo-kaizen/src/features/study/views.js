export function createStudyViews(ctx) {
  const {
    model,
    esc,
    icon,
    button,
    iconButton,
    badge,
    href,
    display,
    filters,
  } = ctx;
  const resource = (raw) => {
    try {
      const u = new URL(raw);
      return ['http:', 'https:'].includes(u.protocol) ? u.href : '';
    } catch (_) {
      return '';
    }
  };
  const formattedDate = (raw) =>
    raw
      ? new Intl.DateTimeFormat('pt-BR', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }).format(new Date(raw))
      : '';
  const status = (lesson) =>
    `<span class="badge ${lesson.done ? 'done' : 'status'}">${lesson.done ? 'Concluída' : 'Pendente'}</span>`;
  function completion(lesson) {
    return `<label class="lesson-check" title="${lesson.done ? 'Desmarcar conclusão' : 'Marcar aula como concluída'}"><input type="checkbox" data-study-complete="${lesson.id}" ${lesson.done ? 'checked' : ''} aria-label="Concluir ${esc(lesson.name)}"><span aria-hidden="true">${icon('check')}</span></label>`;
  }
  function lessonCards(rows) {
    return `<div class="topic-grid lesson-grid">${rows.map((item) => `<article class="topic-card v3-card lesson-card study-lesson ${item.done ? 'is-complete' : ''}" data-hover-preview="${esc(item.id)}"><div class="card-top"><div class="row">${completion(item)}</div><div class="card-tools">${iconButton('Pré-visualizar ' + item.name, 'preview', item.id, 'eye')}${iconButton('Ações de ' + item.name, 'menu', item.id)}</div></div><div class="card-type-line"><span class="item-type">Aula</span></div><a class="card-title" href="${href(item)}">${esc(item.name)}</a><div class="card-level row">${status(item)}</div>${display().summary && item.description ? `<p class="card-description">${esc(item.description)}</p>` : ''}<div class="card-footer">${display().source ? `<p class="lesson-source">${icon('book')}<span>${esc(item.source || 'Fonte não informada')}</span></p>` : ''}${display().path ? `<div class="card-path">${icon('folder')}<span>${esc(model.path(item.parent))}</span></div>` : ''}<div class="card-bottom"><a href="${href(item)}">${item.done ? 'Abrir aula' : 'Estudar'} ${icon('right')}</a></div></div></article>`).join('')}</div>`;
  }
  function lessonPage(item) {
    const area = model.area(item.id),
      parent = model.get(item.parent),
      scope = model.studyOrder(area.id),
      at = scope.findIndex((x) => x.id === item.id),
      previous = scope[at - 1],
      following = scope[at + 1],
      stats = model.stats(parent.id),
      events = model.state.events
        .filter(
          (x) =>
            x.target === item.id &&
            ['Concluída', 'Conclusão desmarcada'].includes(x.action),
        )
        .slice()
        .reverse(),
      links = (item.links || []).filter((x) => resource(x.url));
    return `<a class="back-link" href="${href(parent)}">${icon('left')}Voltar para ${esc(parent.name)}</a><div class="page-title lesson-heading"><div><div class="row" style="margin-bottom:10px"><span class="eyebrow">Aula ${at + 1} de ${scope.length} · ${esc(area.name)}</span>${status(item)}</div><h1>${esc(item.name)}</h1><p>${esc(model.path(parent.id))}</p></div><div class="row">${button('Editar aula', 'edit', item.id, '', 'edit')}${iconButton('Ações da aula', 'menu', item.id)}</div></div><div class="study-layout"><div class="study-main"><section class="study-section"><div class="study-section-head"><span class="topic-symbol">${icon('book')}</span><div><span class="eyebrow">Conteúdo de estudo</span><h2>Material principal</h2></div></div><div class="primary-resource"><div class="resource-file">${icon('file')}</div><div class="grow"><strong>${esc(item.source || 'Fonte ainda não informada')}</strong><p>${item.sourceUrl ? esc(item.sourceUrl) : 'Adicione o link do material para acessá-lo por aqui.'}</p></div>${resource(item.sourceUrl) ? `<a class="btn primary" href="${esc(resource(item.sourceUrl))}" target="_blank" rel="noopener noreferrer">Abrir material ${icon('external')}</a>` : button('Adicionar material', 'edit', item.id, '', 'plus')}</div><p class="material-note">${icon('external')} O conteúdo permanece na fonte externa. Você pode concluir a aula livremente.</p></section><section class="study-section"><div class="row spread"><h2>Sobre esta aula</h2>${iconButton('Editar descrição', 'edit', item.id, 'edit')}</div><p class="lesson-description">${esc(item.description || 'Adicione uma descrição para contextualizar o conteúdo desta aula. Esse preenchimento é opcional.')}</p></section><section class="study-section"><div class="row spread"><h2>Materiais complementares <span class="badge neutral">${links.length}</span></h2>${button('Editar materiais', 'edit', item.id, 'ghost small', 'edit')}</div>${links.length ? `<div class="study-material-list">${links.map((x) => `<a href="${esc(resource(x.url))}" target="_blank" rel="noopener noreferrer">${icon('link')}<span><strong>${esc(x.label || 'Material complementar')}</strong><small>${esc(x.url)}</small></span>${icon('external')}</a>`).join('')}</div>` : `<div class="inline-empty">Nenhum material complementar cadastrado. Você pode incluir links quando precisar.</div>`}</section><details class="study-section study-guidance" open><summary><span>${icon('spark')}Orientações para estudar</span>${icon('down')}</summary><ul><li>Consulte o material principal.</li><li>Tente explicar o assunto com suas próprias palavras.</li><li>Pratique um exemplo quando for aplicável.</li></ul><p>São sugestões, sem etapas obrigatórias. Suas anotações pessoais podem continuar no caderno.</p></details><section class="study-section"><div class="row spread"><h2>Histórico da aula</h2>${icon('clock')}</div>${events.length ? `<ul class="study-history">${events.map((x) => `<li><span class="history-dot ${x.action === 'Concluída' ? 'completed' : ''}"></span><div><strong>${esc(x.action)}</strong><span>${esc(formattedDate(x.date))}</span></div></li>`).join('')}</ul>` : '<p class="history-empty">Nenhuma conclusão registrada nesta aula.</p>'}</section><nav class="lesson-pagination" aria-label="Sequência de aulas">${previous ? `<a href="${href(previous)}">${icon('left')}<span><small>Aula anterior</small>${esc(previous.name)}</span></a>` : '<span></span>'}${following ? `<a href="${href(following)}"><span><small>Próxima na sequência</small>${esc(following.name)}</span>${icon('right')}</a>` : '<span class="muted small">Última aula ativa do percurso</span>'}</nav></div><aside class="study-aside"><section class="study-tracking"><div class="row spread"><h3>Seu acompanhamento</h3>${icon('check')}</div><div class="completion-panel ${item.done ? 'completed' : ''}"><span class="completion-circle">${icon(item.done ? 'check' : 'book')}</span><strong>${item.done ? 'Aula concluída' : 'Aula pendente'}</strong><p>${item.done ? 'Você pode desmarcar a conclusão quando quiser.' : 'Marque quando considerar este estudo concluído.'}</p>${button(item.done ? 'Desmarcar conclusão' : 'Marcar como concluída', 'study-complete', item.id, item.done ? '' : 'primary', 'check')}${item.done && item.completedAt ? `<small>Concluída em ${esc(formattedDate(item.completedAt))}</small>` : ''}</div></section><section class="study-context"><span class="eyebrow">Estudo deste tópico</span><h3>${esc(parent.name)}</h3><div class="card-numbers"><span>${stats.done} de ${stats.total} aulas concluídas</span><strong>${stats.percent}%</strong></div><div class="meter" role="progressbar" aria-label="Estudo do tópico" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${stats.percent}"><span style="width:${stats.percent}%"></span></div><a href="${href(parent)}">Abrir tópico ${icon('right')}</a></section></aside></div>`;
  }
  function inlineFilters() {
    const f = filters();
    return `<div class="study-inline-filters"><label><span class="sr-only">Conclusão das aulas</span><select class="control" data-filter="completion"><option value="">Todas as aulas</option><option value="pending" ${f.completion === 'pending' ? 'selected' : ''}>Pendentes</option><option value="done" ${f.completion === 'done' ? 'selected' : ''}>Concluídas</option></select></label></div>`;
  }
  return { lessonPage, lessonCards, status, inlineFilters };
}
