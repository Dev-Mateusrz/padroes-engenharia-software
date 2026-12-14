export function createContentPreviews(ctx) {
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
  const safeUrl = (value) => {
    try {
      const u = new URL(value);
      return ['http:', 'https:'].includes(u.protocol) ? u.href : '';
    } catch (_) {
      return '';
    }
  };
  const pathLinks = (id) =>
    model
      .chain(id)
      .map((x) => `<a href="${href(x)}" data-preview-path>${esc(x.name)}</a>`)
      .join(`<span aria-hidden="true">${icon('right')}</span>`);
  function preview(item) {
    if (item.kind === 'lesson')
      return `<header class="modal-head"><h2 id="modal-title">${esc(item.name)}</h2>${iconButton('Fechar prévia', 'close-modal', '', 'close')}</header><div class="modal-body"><p>${item.done ? 'Concluída' : 'Pendente'}</p><nav class="preview-path" aria-label="Caminho da prévia">${pathLinks(item.id)}</nav></div><footer class="modal-foot">${button('Editar', 'modal-edit', item.id, '', 'edit')}<a class="btn primary" href="${href(item)}" data-open-preview-page="${item.id}">Ver tema</a></footer>`;

    const lesson = item.kind === 'lesson',
      rows = lesson ? [] : model.lessons(item.id),
      kids = lesson ? [] : model.topics(item.id),
      s = model.stats(item.id),
      links = lesson ? item.links || [] : [];
    return `<header class="modal-head preview-head"><div><div class="eyebrow">Pré-visualização</div><h2 id="modal-title">${labelFor(item)}</h2></div>${iconButton('Fechar prévia', 'close-modal', '', 'close')}</header><div class="modal-body preview-body"><div class="preview-hero"><span class="topic-symbol">${icon(lesson ? 'file' : item.kind === 'area' ? 'folder' : 'book')}</span><h2>${esc(item.name)}</h2><div class="row">${item.kind === 'topic' ? badge(item.level) : ''}<span class="badge ${model.active(item.id) ? 'basic' : 'neutral'}">No percurso ativo</span></div></div>${lesson ? `<div class="row" style="margin:0 0 18px"><span class="badge ${item.done ? 'done' : 'status'}">${item.done ? 'Concluída' : 'Pendente'}</span></div>` : ''}<nav class="preview-path" aria-label="Caminho da prévia">${pathLinks(item.id)}</nav><section class="preview-section"><h3>Visão geral</h3><p>${plain(item.summary || item.description, 'Ainda não há uma descrição. Você pode adicioná-la em Editar.')}</p>${item.expected ? `<h3>Aprendizado esperado</h3><p>${esc(item.expected)}</p>` : ''}</section>${
      lesson
        ? `<section class="preview-section"><h3>Fonte e materiais</h3><p>${plain(item.source, 'Fonte não informada.')}</p>${safeUrl(item.sourceUrl) ? `<a class="resource-link" href="${esc(safeUrl(item.sourceUrl))}" target="_blank" rel="noopener noreferrer">${icon('link')}Abrir material principal ${icon('external')}</a>` : ''}${links
            .filter((x) => safeUrl(x.url))
            .map(
              (x) =>
                `<a class="resource-link" href="${esc(safeUrl(x.url))}" target="_blank" rel="noopener noreferrer">${icon('link')}${esc(x.label)} ${icon('external')}</a>`,
            )
            .join('')}</section>`
        : `<div class="preview-counts"><div><strong>${s.total}</strong><span>Aulas no ramo</span></div><div><strong>${kids.length}</strong><span>${item.kind === 'area' ? 'Disciplinas' : 'Subtópicos'}</span></div></div><section class="preview-section"><div class="row spread"><h3>Conteúdo deste agrupamento</h3><span class="muted small">${rows.length + kids.length} itens diretos</span></div><div class="preview-content-list">${rows
            .slice(0, 5)
            .map(
              (x) =>
                `<button type="button" data-action="preview-child" data-id="${x.id}">${icon('file')}<span>${esc(x.name)}</span>${icon('right')}</button>`,
            )
            .join('')}${kids
            .slice(0, 8)
            .map(
              (x) =>
                `<button type="button" data-action="preview-child" data-id="${x.id}">${icon('folder')}<span>${esc(x.name)}<small>${model.scope(x.id).length} aulas</small></span>${icon('right')}</button>`,
            )
            .join(
              '',
            )}</div>${!rows.length && !kids.length ? '<p class="empty-value">Este agrupamento ainda não tem conteúdo.</p>' : ''}${rows.length > 5 || kids.length > 8 ? '<p class="muted small">Abra a página para consultar o conteúdo completo.</p>' : ''}</section>`
    }</div><footer class="modal-foot preview-foot"><div class="row">${model.active(item.id) ? button('Editar', 'modal-edit', item.id, '', 'edit') : ''}</div>${model.active(item.id) ? `<a href="${href(item)}" class="btn primary" data-open-preview-page="${item.id}">Abrir ${lesson ? 'aula' : 'página'} ${icon('external')}</a>` : button('Fechar', 'close-modal')}</footer>`;
  }
  function hover(item) {
    if (!item) return '';
    if (item.kind === 'lesson')
      return `<header class="hover-preview-head"><h3>${esc(item.name)}</h3></header><div class="hover-preview-content"><p>${item.done ? 'Concluída' : 'Pendente'}</p><div class="hover-location">${esc(model.path(item.parent))}</div></div>`;

    if (item.kind === 'area') return areaViews.hover(item);
    const lesson = item.kind === 'lesson',
      s = model.stats(item.id),
      kids = model.topics(item.id),
      rows = model.lessons(item.id);
    return `<header class="hover-preview-head"><span class="topic-symbol">${icon(lesson ? 'file' : 'book')}</span><div class="grow"><span class="eyebrow">${labelFor(item)}</span><h3>${esc(item.name)}</h3></div>${item.kind === 'topic' ? badge(item.level) : `<span class="badge ${item.done ? 'done' : 'status'}">${item.done ? 'Concluída' : 'Pendente'}</span>`}</header><div class="hover-preview-content">${item.summary || item.description ? `<p class="hover-summary">${esc(item.summary || item.description)}</p>` : ''}<div class="hover-location">${icon('folder')}<span>${esc(model.path(item.parent))}</span></div>${
      lesson
        ? `<div class="hover-source">${icon('book')}<span>${esc(item.source || 'Fonte não informada')}</span></div>`
        : `<div class="hover-counts"><span><strong>${s.total}</strong> aulas no ramo</span><span><strong>${kids.length}</strong> subtópicos</span></div>${
            rows.length || kids.length
              ? `<div class="hover-contents"><span class="eyebrow">Neste agrupamento</span>${[
                  ...rows,
                  ...kids,
                ]
                  .slice(0, 3)
                  .map(
                    (x) =>
                      `<div>${icon(x.kind === 'lesson' ? 'file' : 'folder')}<span>${esc(x.name)}</span></div>`,
                  )
                  .join(
                    '',
                  )}${rows.length + kids.length > 3 ? `<small>Mais ${rows.length + kids.length - 3} itens na página</small>` : ''}</div>`
              : '<p class="hover-empty">Este agrupamento ainda não tem conteúdo.</p>'
          }`
    }</div><footer class="hover-preview-foot"><span>Prévia rápida</span>${button('Ver prévia completa', 'preview', item.id, 'small', 'eye')}</footer>`;
  }
  return { preview, hover };
}
