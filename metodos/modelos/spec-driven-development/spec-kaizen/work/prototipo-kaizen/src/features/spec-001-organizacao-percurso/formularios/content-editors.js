import { createLessonEditor } from '../aulas/components/lesson-editor.js';
import { createThemeEditor } from '../temas/components/theme-editor.js';
export function createContentEditors(ctx) {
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

  const themeViews = createThemeEditor(ctx),
    lessonViews = createLessonEditor(ctx);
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
    if (kind === 'topic' && !isEdit) return themeViews.editor(parent);
    if (kind === 'lesson' && !isEdit) return lessonViews.editor(parent);
    const isArea = kind === 'area',
      isLesson = kind === 'lesson',
      actual = item || {},
      name = isArea
        ? 'área'
        : isLesson
          ? 'aula'
          : model.get(parent)?.kind === 'area'
            ? 'Tema'
            : 'subtópico';
    const targets = !isArea
      ? [...model.state.areas, ...model.state.topics].filter(
          (x) =>
            model.active(x.id) &&
            model.area(x.id)?.id === model.area(parent)?.id &&
            (!isLesson || x.kind === 'topic'),
        )
      : [];
    return `<form data-form="edit" class="editor-form"><header class="modal-head editor-header"><div><div class="eyebrow">${isEdit ? 'Editar conteúdo' : 'Criar conteúdo'}</div><h2 id="modal-title">${isEdit ? 'Editar ' : ['Tema', 'subtópico'].includes(name) ? 'Novo ' : 'Nova '}${name}</h2><p>${isEdit ? 'Atualize as informações mantendo a identidade do registro.' : 'Comece pelo nome. Os detalhes podem ser preenchidos depois.'}</p></div>${iconButton('Fechar modal', 'close-modal', '', 'close')}</header><div class="modal-body editor-layout"><div class="editor-fields"><section class="form-section"><div class="form-section-title">${icon('edit')}<h3>Informações essenciais</h3></div>${input(isLesson ? 'Título da aula' : 'Nome', 'name', actual.name || '', 'input', true, 'Este é o nome apresentado no percurso e nas buscas.')}${!isArea ? `<label class="field"><span>${isEdit ? 'Localização atual' : 'Criar dentro de'}</span>${isEdit ? `<div class="editor-location">${icon('folder')}<span>${esc(model.path(parent))}</span></div>` : `<select name="parent">${targets.map((x) => `<option value="${x.id}" ${x.id === parent ? 'selected' : ''}>${esc(model.path(x.id))}</option>`).join('')}</select>`}<small>${isEdit ? 'Use Mover para alterar o agrupamento deste registro.' : 'A posição inicial será o fim da sequência deste agrupamento.'}</small></label>` : ''}${kind === 'topic' ? `<label class="field"><span>Nível <span class="optional">Opcional</span></span><select name="level"><option value="">Sem nível definido</option>${['Básico', 'Intermediário', 'Avançado'].map((x) => `<option ${actual.level === x ? 'selected' : ''}>${x}</option>`).join('')}</select><small>O nível informa e não bloqueia acesso ao conteúdo.</small></label>` : ''}</section><section class="form-section"><div class="form-section-title">${icon('file')}<h3>${isLesson ? 'Descrição e materiais' : 'Contexto do aprendizado'}</h3></div>${input(isArea ? 'Descrição da área' : isLesson ? 'Descrição da aula' : 'Resumo', kind === 'topic' ? 'summary' : 'description', actual.summary || actual.description || '', 'textarea')}${kind === 'topic' ? input('Aprendizado esperado', 'expected', actual.expected || '', 'textarea') : ''}${isLesson ? `${input('Fonte / autor / curso', 'source', actual.source || '')}${input('Link da fonte', 'sourceUrl', actual.sourceUrl || '', 'url')}<div><div class="row spread" style="margin-bottom:10px"><h3>Materiais complementares</h3>${button('Adicionar link', 'add-material', '', 'ghost small', 'plus')}</div><div id="material-rows">${(actual.links || []).map(linkRow).join('')}</div><p class="field-hint" id="materials-empty" ${(actual.links || []).length ? 'hidden' : ''}>Adicione links úteis para consultar junto desta aula.</p></div>` : ''}</section><div class="form-error" role="alert"></div></div><aside class="draft-column"><div class="draft-column-title">${icon('eye')}<span>Prévia das alterações</span><span class="unsaved-badge">Não salvo</span></div><div id="draft-preview"></div><p class="draft-hint">Veja como o conteúdo será apresentado. As alterações só são aplicadas ao salvar.</p></aside></div><footer class="modal-foot"><span class="muted small"><span class="required-mark">*</span> Campo obrigatório</span><div class="row">${button('Cancelar', 'close-modal')}<button type="submit" class="btn primary">${icon('check')}${isEdit ? 'Salvar alterações' : 'Criar ' + name}</button></div></footer></form>`;
  }
  function draft(data, kind, parent, item) {
    if (kind === 'area') return areaViews.draft(data, item);
    if (kind === 'topic' && !item) return themeViews.draft(data, parent);
    if (kind === 'lesson' && !item) return lessonViews.draft(data, parent);
    const s = item ? model.stats(item.id) : { total: 0, done: 0, percent: 0 };
    return `<div class="draft-card"><div class="row spread"><span class="topic-symbol">${icon(kind === 'area' ? 'folder' : kind === 'lesson' ? 'file' : 'book')}</span><span class="badge neutral">${kind === 'area' ? 'Área' : kind === 'lesson' ? 'Aula' : model.get(parent)?.kind === 'area' ? 'Tema' : 'Subtópico'}</span></div><h3>${esc(data.name || 'Nome do conteúdo')}</h3>${kind === 'topic' ? badge(data.level) : ''}<p>${esc(data.summary || data.description || 'O contexto do conteúdo aparecerá aqui.')}</p>${kind === 'lesson' && data.source ? `<div class="draft-metadata">${icon('book')} ${esc(data.source)}</div>` : ''}${kind === 'topic' && data.expected ? `<div class="draft-expected"><span>Aprendizado esperado</span><p>${esc(data.expected)}</p></div>` : ''}${parent ? `<div class="draft-path">${icon('folder')}<span>${esc(model.path(parent))}</span></div>` : ''}${kind !== 'lesson' ? `<div class="draft-metadata">${s.total} aulas no percurso · ${s.done} concluídas</div>` : `<div class="draft-metadata">${(data.links || []).filter((x) => x.url).length} ${(data.links || []).filter((x) => x.url).length === 1 ? 'material complementar' : 'materiais complementares'}</div>`}</div>`;
  }
  return { editor, draft, linkRow };
}
