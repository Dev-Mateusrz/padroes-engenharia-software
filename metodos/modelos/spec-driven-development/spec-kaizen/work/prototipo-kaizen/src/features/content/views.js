import { createAreaViews } from '../areas/views.js';
export function createContentViews(ctx) {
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
  } = ctx;
  const areaViews = createAreaViews(ctx);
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
  function card(item, index) {
    const s = model.stats(item.id),
      area = item.kind === 'area',
      children = model.topics(item.id),
      projects = model.projects(item.id);
    if (area) return areaViews.card(item);
    return `<article class="topic-card v3-card ${item.kind}" ${area ? `data-area-card="${esc(href(item))}"` : ''} ${item.kind !== 'area' ? `data-hover-preview="${esc(item.id)}"` : ''}><div class="card-top"><div class="row"><span class="topic-symbol ${area ? (item.color === 'blue' ? 'blue' : item.color === 'amber' ? 'amber' : '') : ''}">${icon(area ? 'folder' : item.id === 'd15' ? 'spark' : item.kind === 'lesson' ? 'file' : 'book')}</span></div><div class="card-tools">${iconButton('Pré-visualizar ' + item.name, 'preview', item.id, 'eye')}${iconButton('Ações de ' + item.name, 'menu', item.id)}</div></div><div class="card-type-line"><span class="item-type">${labelFor(item)}</span></div><a class="card-title" href="${href(item)}">${esc(item.name)}</a>${!area ? `<div class="card-level">${badge(item.level)}</div>` : ''}${display().summary ? `<p class="card-description">${esc(item.summary || item.description || 'Personalize este espaço com um resumo do que você quer aprender.')}</p>` : ''}<div class="card-footer"><div class="content-counts"><span>${icon('book')}<strong>${s.total}</strong> aulas</span><span>${icon('layers')}<strong>${children.length}</strong> ${area ? 'disciplinas' : 'subtópicos'}</span>${projects.length ? `<span>${icon('folder')}${projects.length} ${projects.length === 1 ? 'projeto' : 'projetos'}</span>` : ''}</div>${display().progress ? `<div class="progress-summary"><div class="card-numbers"><span>${s.total ? s.done + ' de ' + s.total + ' concluídas' : 'Sem aulas'}</span><strong>${s.percent}%</strong></div><div class="meter" role="progressbar" aria-label="Progresso de ${esc(item.name)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${s.percent}"><span style="width:${s.percent}%"></span></div></div>` : ''}${display().path && item.parent ? `<div class="card-path">${icon('folder')}<span>${esc(model.path(item.parent))}</span></div>` : ''}<div class="card-bottom"><a href="${href(item)}">Abrir ${area ? 'área' : 'conteúdo'} ${icon('right')}</a>${button('Prévia', 'preview', item.id, 'ghost small', 'eye')}</div></div></article>`;
  }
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
  function input(
    label,
    name,
    value = '',
    type = 'input',
    required = false,
    hint = '',
  ) {
    return `<label class="field"><span>${label} ${required ? '<span class="required-mark">*</span>' : '<span class="optional">Opcional</span>'}</span>${type === 'textarea' ? `<textarea name="${name}" rows="3" placeholder="${name === 'expected' ? 'O que você espera aprender?' : 'Adicione um contexto breve...'}">${esc(value)}</textarea>` : `<input name="${name}" ${type === 'url' ? 'type="url"' : ''} value="${esc(value)}" ${required ? 'required' : ''} ${name === 'name' ? 'aria-describedby="name-help"' : ''} autocomplete="off" placeholder="${name === 'name' ? 'Dê um nome claro ao conteúdo' : type === 'url' ? 'https://...' : ''}">`}${hint ? `<small ${name === 'name' ? 'id="name-help"' : ''}>${hint}</small>` : ''}</label>`;
  }
  function linkRow(link = {}, index = 0) {
    return `<div class="material-row" data-material-row><label class="field"><span class="sr-only">Nome do material ${index + 1}</span><input data-link-label value="${esc(link.label || '')}" placeholder="Nome do material"></label><label class="field"><span class="sr-only">Endereço do material ${index + 1}</span><input type="url" data-link-url value="${esc(link.url || '')}" placeholder="https://..."></label>${iconButton('Remover material', 'remove-material', '', 'close')}</div>`;
  }
  function editor(item, kind, parent, isEdit) {
    if (kind === 'area') return areaViews.editor(item, isEdit);
    const isArea = kind === 'area',
      isLesson = kind === 'lesson',
      actual = item || {},
      name = isArea
        ? 'área'
        : isLesson
          ? 'aula'
          : model.get(parent)?.kind === 'area'
            ? 'disciplina'
            : 'subtópico';
    const targets = !isArea
      ? [...model.state.areas, ...model.state.topics].filter(
          (x) =>
            model.active(x.id) &&
            model.area(x.id)?.id === model.area(parent)?.id &&
            (!isLesson || x.kind === 'topic'),
        )
      : [];
    return `<form data-form="edit" class="editor-form"><header class="modal-head editor-header"><div><div class="eyebrow">${isEdit ? 'Editar conteúdo' : 'Criar conteúdo'}</div><h2 id="modal-title">${isEdit ? 'Editar ' : name === 'subtópico' ? 'Novo ' : 'Nova '}${name}</h2><p>${isEdit ? 'Atualize as informações mantendo a identidade do registro.' : 'Comece pelo nome. Os detalhes podem ser preenchidos depois.'}</p></div>${iconButton('Fechar modal', 'close-modal', '', 'close')}</header><div class="modal-body editor-layout"><div class="editor-fields"><section class="form-section"><div class="form-section-title">${icon('edit')}<h3>Informações essenciais</h3></div>${input(isLesson ? 'Título da aula' : 'Nome', 'name', actual.name || '', 'input', true, 'Este é o nome apresentado no percurso e nas buscas.')}${!isArea ? `<label class="field"><span>${isEdit ? 'Localização atual' : 'Criar dentro de'}</span>${isEdit ? `<div class="editor-location">${icon('folder')}<span>${esc(model.path(parent))}</span></div>` : `<select name="parent">${targets.map((x) => `<option value="${x.id}" ${x.id === parent ? 'selected' : ''}>${esc(model.path(x.id))}</option>`).join('')}</select>`}<small>${isEdit ? 'Use Mover para alterar o agrupamento deste registro.' : 'A posição inicial será o fim da sequência deste agrupamento.'}</small></label>` : ''}${kind === 'topic' ? `<label class="field"><span>Nível <span class="optional">Opcional</span></span><select name="level"><option value="">Sem nível definido</option>${['Básico', 'Intermediário', 'Avançado'].map((x) => `<option ${actual.level === x ? 'selected' : ''}>${x}</option>`).join('')}</select><small>O nível informa e não bloqueia acesso ao conteúdo.</small></label>` : ''}</section><section class="form-section"><div class="form-section-title">${icon('file')}<h3>${isLesson ? 'Descrição e materiais' : 'Contexto do aprendizado'}</h3></div>${input(isArea ? 'Descrição da área' : isLesson ? 'Descrição da aula' : 'Resumo', kind === 'topic' ? 'summary' : 'description', actual.summary || actual.description || '', 'textarea')}${kind === 'topic' ? input('Aprendizado esperado', 'expected', actual.expected || '', 'textarea') : ''}${isLesson ? `${input('Fonte / autor / curso', 'source', actual.source || '')}${input('Link da fonte', 'sourceUrl', actual.sourceUrl || '', 'url')}<div><div class="row spread" style="margin-bottom:10px"><h3>Materiais complementares</h3>${button('Adicionar link', 'add-material', '', 'ghost small', 'plus')}</div><div id="material-rows">${(actual.links || []).map(linkRow).join('')}</div><p class="field-hint" id="materials-empty" ${(actual.links || []).length ? 'hidden' : ''}>Adicione links úteis para consultar junto desta aula.</p></div>` : ''}</section><div class="form-error" role="alert"></div></div><aside class="draft-column"><div class="draft-column-title">${icon('eye')}<span>Prévia das alterações</span><span class="unsaved-badge">Não salvo</span></div><div id="draft-preview"></div><p class="draft-hint">Veja como o conteúdo será apresentado. As alterações só são aplicadas ao salvar.</p></aside></div><footer class="modal-foot"><span class="muted small"><span class="required-mark">*</span> Campo obrigatório</span><div class="row">${button('Cancelar', 'close-modal')}<button type="submit" class="btn primary">${icon('check')}${isEdit ? 'Salvar alterações' : 'Criar ' + name}</button></div></footer></form>`;
  }
  function draft(data, kind, parent, item) {
    if (kind === 'area') return areaViews.draft(data, item);
    const s = item ? model.stats(item.id) : { total: 0, done: 0, percent: 0 };
    return `<div class="draft-card"><div class="row spread"><span class="topic-symbol">${icon(kind === 'area' ? 'folder' : kind === 'lesson' ? 'file' : 'book')}</span><span class="badge neutral">${kind === 'area' ? 'Área' : kind === 'lesson' ? 'Aula' : model.get(parent)?.kind === 'area' ? 'Disciplina' : 'Subtópico'}</span></div><h3>${esc(data.name || 'Nome do conteúdo')}</h3>${kind === 'topic' ? badge(data.level) : ''}<p>${esc(data.summary || data.description || 'O contexto do conteúdo aparecerá aqui.')}</p>${kind === 'lesson' && data.source ? `<div class="draft-metadata">${icon('book')} ${esc(data.source)}</div>` : ''}${kind === 'topic' && data.expected ? `<div class="draft-expected"><span>Aprendizado esperado</span><p>${esc(data.expected)}</p></div>` : ''}${parent ? `<div class="draft-path">${icon('folder')}<span>${esc(model.path(parent))}</span></div>` : ''}${kind !== 'lesson' ? `<div class="draft-metadata">${s.total} aulas no percurso · ${s.done} concluídas</div>` : `<div class="draft-metadata">${(data.links || []).filter((x) => x.url).length} ${(data.links || []).filter((x) => x.url).length === 1 ? 'material complementar' : 'materiais complementares'}</div>`}</div>`;
  }
  function preview(item) {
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
  return {
    card,
    detailContent,
    editor,
    draft,
    preview,
    hover,
    linkRow,
    areaTable: areaViews.table,
    coverField: areaViews.coverField,
  };
}
