export function createContentDetails(ctx) {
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

  const plain = (value, fallback) =>
    value ? esc(value) : `<span class="empty-value">${fallback}</span>`;
  function detailContent(item) {
    const s = model.stats(item.id),
      lessons = model.lessons(item.id),
      kids = model.topics(item.id),
      projects = model.projects(item.id);
    return `<div class="details-layout"><div class="details-primary"><section class="detail-section"><div class="section-heading"><div><span class="eyebrow">Contexto</span><h2>${item.kind === 'area' ? 'Sobre esta área' : item.kind === 'lesson' ? 'Sobre esta aula' : 'Sobre este tópico'}</h2></div>${button('Editar informações', 'edit', item.id, 'small', 'edit')}</div><p>${plain(item.summary || item.description, 'Adicione uma descrição para dar contexto a este conteúdo.')}</p></section>${item.kind !== 'area' ? `<section class="detail-section"><div class="section-heading"><h3>Aprendizado esperado</h3>${icon('spark')}</div><p>${plain(item.expected, 'Descreva o que você espera compreender ou aplicar. O preenchimento é opcional.')}</p></section>` : ''}<section class="detail-section"><div class="section-heading"><div><span class="eyebrow">Organização</span><h2>O que faz parte deste percurso</h2></div>${button('Pré-visualizar', 'preview', item.id, 'small', 'eye')}</div><div class="detail-stats"><div><strong>${lessons.length}</strong><span>Aulas diretas</span></div><div><strong>${kids.length}</strong><span>${item.kind === 'area' ? 'Disciplinas' : 'Subtópicos'}</span></div><div><strong>${s.total}</strong><span>Aulas no ramo</span></div><div><strong>${projects.length}</strong><span>Projetos</span></div></div>${kids.length ? `<div class="detail-children">${kids.map((x) => `<a href="${href(x)}">${icon('folder')}<span>${esc(x.name)}</span><small>${model.scope(x.id).length} aulas</small>${icon('right')}</a>`).join('')}</div>` : ''}</section></div><aside class="details-context"><section class="detail-section"><span class="eyebrow">Localização</span><h3 style="margin:8px 0 14px">Caminho no percurso</h3><div class="path-steps">${model
      .chain(item.id)
      .map(
        (x, i) =>
          `<a href="${href(x)}" style="margin-left:${i * 10}px">${icon(x.kind === 'area' ? 'folder' : 'book')}<span>${esc(x.name)}</span></a>`,
      )
      .join(
        '',
      )}</div></section><section class="detail-section"><h3>Informações do registro</h3><dl class="record-properties"><div><dt>Tipo</dt><dd>${labelFor(item)}</dd></div>${item.kind === 'topic' ? `<div><dt>Nível</dt><dd>${badge(item.level)}</dd></div>` : ''}<div><dt>Origem</dt><dd>${esc(item.source || 'Cadastro pessoal')}</dd></div><div><dt>Visibilidade</dt><dd><span class="badge basic">No percurso ativo</span></dd></div><div><dt>Posição</dt><dd>${model.siblings(item.id).indexOf(item) + 1 || '—'} no agrupamento</dd></div></dl></section><div class="detail-note">${icon('info')}<span>A sequência pode mudar. Seus registros e marcações acompanham o conteúdo.</span></div></aside></div>`;
  }
  return detailContent;
}
