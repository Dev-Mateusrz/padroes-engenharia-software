export function createTopicPages(ctx) {
  const {
    model,
    state,
    ui,
    views,
    studies,
    filters,
    icon,
    esc,
    button,
    iconButton,
    href,
    toolbar,
    chips,
    empty,
  } = ctx;
  function card(item, index) {
    return views.card(item, index);
  }
  function topicCollection(rows, parent) {
    const shown = model.filter(rows, filters());
    let content;
    if (!shown.length)
      content = rows.length
        ? empty(
            'Nenhum resultado por aqui',
            'Tente outro nome ou ajuste os filtros.',
          )
        : empty(
            'Seu percurso começa aqui',
            'Crie um agrupamento. Você pode adicionar as aulas depois.',
            'new-topic',
            'Criar ' +
              (model.get(parent)?.kind === 'area' ? 'disciplina' : 'subtópico'),
            parent,
          );
    else
      content = `<div class="topic-grid">${shown.map((x) => card(x, rows.indexOf(x))).join('')}<button type="button" class="new-card" data-action="new-topic" data-id="${parent}">${icon('plus')}<strong>${model.get(parent)?.kind === 'area' ? 'Nova disciplina' : 'Novo subtópico'}</strong><span>Um novo passo no seu percurso</span></button></div>`;
    return `<div class="result-line"><span>${shown.length} de ${rows.length} ${model.get(parent)?.kind === 'area' ? 'disciplinas' : 'subtópicos'}</span></div>${content}`;
  }
  function lessonRows(rows) {
    const f = filters();
    const shown = model.filter(rows, { query: f.query });
    const body = shown.length
      ? studies.lessonList(shown)
      : empty(
          rows.length
            ? 'Nenhuma aula corresponde aos filtros'
            : 'Ainda não há aulas',
          rows.length
            ? 'Ajuste os filtros ou consulte as demais aulas.'
            : 'Cadastre sua primeira aula neste tópico.',
          rows.length ? 'clear-filters' : 'new-lesson',
          rows.length ? 'Limpar filtros' : 'Nova aula',
          state.route.id,
        );
    return `<div class="result-line"><span>${rows.filter((lesson) => lesson.done).length} de ${rows.length} aulas concluídas</span></div>${body}`;
  }
  function topicPage(item) {
    const kids = model.topics(item.id),
      lessons = model.lessons(item.id),
      tab =
        (['lessons', 'topics'].includes(ui.tab[item.id]) && ui.tab[item.id]) ||
        (lessons.length ? 'lessons' : kids.length ? 'topics' : 'lessons');
    const tabs = [
      ['lessons', 'Aulas', lessons.length],
      ['topics', 'Subtópicos', kids.length],
    ];
    return `<a class="back-link" href="${href(model.get(item.parent))}">${icon('left')}Voltar para ${esc(model.get(item.parent).name)}</a><div class="page-title"><div class="row" style="flex-wrap:nowrap"><span class="topic-heading-icon">${icon(item.id === 'd15' ? 'spark' : 'book')}</span><div><h1>${esc(item.name)}</h1></div></div><div class="row">${iconButton('Ações do tema', 'menu', item.id)}</div></div>${item.summary ? `<p class="muted" style="margin:-10px 0 24px;max-width:750px;font-size:13px">${esc(item.summary)}</p>` : ''}<div class="tabs" role="tablist" aria-label="Conteúdo do tópico">${tabs.map(([id, name, n]) => `<button role="tab" aria-selected="${tab === id}" aria-controls="topic-panel" id="topic-${id}" class="tab" data-action="tab-${id}">${name}${n !== null ? `<span class="badge">${n}</span>` : ''}</button>`).join('')}</div><section id="topic-panel" role="tabpanel" aria-labelledby="topic-${tab}">${`<div class="section-heading" style="margin-top:0">${tab === 'topics' ? '<h3>Agrupamentos deste tópico</h3>' : '<span></span>'}<div class="row">${button(tab === 'topics' ? 'Novo subtópico' : 'Nova aula', tab === 'topics' ? 'new-topic' : 'new-lesson', item.id, 'primary small', 'plus')}</div></div>${toolbar(tab === 'topics' ? 'Buscar subtópico...' : 'Buscar aula...', tab === 'topics')}${chips()}<div id="filtered-results">${tab === 'topics' ? topicCollection(kids, item.id) : lessonRows(lessons)}</div>`}</section>`;
  }

  return { topicCollection, lessonRows, topicPage };
}
