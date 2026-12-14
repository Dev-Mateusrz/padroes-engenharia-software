import { createLocationField } from '../../formularios/components/location-field.js';
export function createLessonEditor({ model, esc, icon, iconButton, button }) {
  const location = createLocationField({ model, esc, icon });
  function editor(parent, item = null) {
    return `<form data-form="edit" class="editor-form theme-editor lesson-editor"><header class="modal-head"><h2 id="modal-title">${item ? 'Editar aula' : 'Nova aula'}</h2>${iconButton('Fechar modal', 'close-modal', '', 'close')}</header><div class="modal-body theme-editor-layout"><div class="lesson-editor-fields"><label class="field"><span>Título da aula <span class="required-mark">*</span></span><input name="name" required autocomplete="off" value="${esc(item?.name || '')}" placeholder="Ex.: Entendendo funções em JavaScript"></label>${item ? `<div class="field"><span>Tema da aula</span><p>${esc(model.path(parent))}</p></div>` : location(parent, 'lesson')}<p class="form-error" role="alert"></p></div><aside class="theme-preview lesson-preview"><h3>${icon('eye')}Prévia das alterações</h3><div id="draft-preview" aria-live="polite"></div></aside></div><footer class="modal-foot"><span class="theme-required-hint"><span class="required-mark">*</span> Campo obrigatório</span><div class="row">${button('Cancelar', 'close-modal')}<button type="submit" class="btn primary">${icon(item ? 'check' : 'plus')}${item ? 'Salvar alterações' : 'Criar aula'}</button></div></footer></form>`;
  }
  function draft(data, parent, item = null) {
    return `<div class="theme-preview-location">${model
      .chain(parent)
      .map((entry) => `<span>${esc(entry.name)}</span>`)
      .join(
        icon('right'),
      )}</div><div class="theme-preview-card"><div class="theme-preview-row"><span class="theme-preview-icon">${icon('file')}</span><strong>${esc(data.name || 'Título da sua aula')}</strong></div><span class="lesson-preview-status">${icon(item?.done ? 'check' : 'clock')}${item?.done ? 'Concluída' : 'Pendente'}</span></div>${model.get(parent)?.kind !== 'topic' ? '<p class="lesson-location-hint">Selecione um tema para criar a aula.</p>' : ''}`;
  }
  return { editor, draft };
}
