import { createLocationField } from '../../formularios/components/location-field.js';

export function createLessonEditor({ model, esc, icon, iconButton, button }) {
  const location = createLocationField({ model, esc, icon });
  function editor(parent) {
    return `<form data-form="edit" class="editor-form theme-editor lesson-editor"><header class="modal-head"><div><h2 id="modal-title">Nova aula</h2><p>Prepare o próximo estudo.</p></div>${iconButton('Fechar modal', 'close-modal', '', 'close')}</header><div class="modal-body theme-editor-layout"><div class="lesson-editor-fields"><div class="lesson-editor-tabs" role="tablist" aria-label="Cadastro da aula"><button type="button" role="tab" id="lesson-editor-info-tab" aria-selected="true" aria-controls="lesson-editor-info" data-lesson-tab="info">${icon('file')}Informações</button><button type="button" role="tab" id="lesson-editor-materials-tab" tabindex="-1" aria-selected="false" aria-controls="lesson-editor-materials" data-lesson-tab="materials">${icon('link')}Materiais<span data-lesson-material-count>0</span></button></div><section id="lesson-editor-info" role="tabpanel" aria-labelledby="lesson-editor-info-tab" class="lesson-editor-info"><label class="field"><span>Título da aula <span class="required-mark">*</span></span><input name="name" required autocomplete="off" placeholder="Ex.: Entendendo funções em JavaScript"></label>${location(parent, 'lesson')}<label class="field lesson-description"><span>Descrição <span class="optional">Opcional</span></span><textarea name="description" rows="2" placeholder="O que será estudado nesta aula?"></textarea></label><div class="lesson-source-fields"><label class="field"><span>Fonte <span class="optional">Opcional</span></span><input name="source" autocomplete="off" placeholder="Ex.: Curso de JavaScript"></label><label class="field"><span>Link da fonte <span class="optional">Opcional</span></span><input type="url" name="sourceUrl" autocomplete="off" placeholder="https://…"></label></div></section><section id="lesson-editor-materials" role="tabpanel" aria-labelledby="lesson-editor-materials-tab" class="lesson-editor-materials" hidden><div class="lesson-materials-heading"><div><h3>Materiais complementares</h3><p>Reúna links para consultar durante o estudo.</p></div>${button('Adicionar link', 'add-material', '', 'small', 'plus')}</div><div class="lesson-materials-list"><div id="material-rows"></div><div id="materials-empty" class="lesson-materials-empty">${icon('link')}<strong>Seus materiais ficam aqui</strong><p>Adicione artigos, vídeos e outras referências para esta aula.</p></div></div></section><p class="form-error" role="alert"></p></div><aside class="theme-preview lesson-preview"><h3>${icon('eye')}Prévia das alterações</h3><div id="draft-preview" aria-live="polite"></div><p class="theme-preview-hint">As alterações serão aplicadas ao criar.</p></aside></div><footer class="modal-foot"><span class="theme-required-hint"><span class="required-mark">*</span> Campo obrigatório</span><div class="row">${button('Cancelar', 'close-modal')}<button type="submit" class="btn primary">${icon('plus')}Criar aula</button></div></footer></form>`;
  }
  function draft(data, parent) {
    const path = model.chain(parent);
    const count = (data.links || []).filter((link) => link.url?.trim()).length;
    return `<div class="theme-preview-location">${path.map((item) => `<span>${esc(item.name)}</span>`).join(icon('right'))}</div><div class="theme-preview-card"><div class="theme-preview-row"><span class="theme-preview-icon">${icon('file')}</span><strong title="${esc(data.name || '')}">${esc(data.name || 'Título da sua aula')}</strong></div><span class="lesson-preview-status">${icon('clock')}Pendente</span><p class="theme-preview-summary" title="${esc(data.description || '')}">${esc(data.description || 'A descrição da aula aparecerá aqui.')}</p>${data.source || data.sourceUrl ? `<div class="lesson-preview-source">${icon('book')}<span><strong>${esc(data.source || 'Fonte da aula')}</strong>${data.sourceUrl ? `<small title="${esc(data.sourceUrl)}">${esc(data.sourceUrl)}</small>` : ''}</span></div>` : ''}<div class="theme-preview-lessons">${icon('link')}<span>${count} ${count === 1 ? 'material complementar' : 'materiais complementares'}</span></div></div>${model.get(parent)?.kind !== 'topic' ? '<p class="lesson-location-hint">Selecione um tema para criar a aula.</p>' : ''}`;
  }
  return { editor, draft };
}

export function bindLessonEditor(root) {
  function select(tab, focus = false) {
    const form = tab.closest('.lesson-editor');
    for (const other of form.querySelectorAll('[data-lesson-tab]')) {
      const selected = other === tab;
      other.setAttribute('aria-selected', String(selected));
      other.tabIndex = selected ? 0 : -1;
      form.querySelector('#' + other.getAttribute('aria-controls')).hidden =
        !selected;
    }
    if (focus) tab.focus();
  }
  root.addEventListener('click', (event) => {
    const tab = event.target.closest('[data-lesson-tab]');
    if (tab) select(tab);
  });
  root.addEventListener('keydown', (event) => {
    const tab = event.target.closest('[data-lesson-tab]');
    if (!tab || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key))
      return;
    event.preventDefault();
    event.stopPropagation();
    const tabs = [...tab.parentElement.querySelectorAll('[data-lesson-tab]')];
    const index = tabs.indexOf(tab);
    select(
      tabs[
        event.key === 'Home'
          ? 0
          : event.key === 'End'
            ? tabs.length - 1
            : (index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) %
              tabs.length
      ],
      true,
    );
  });
  root.addEventListener(
    'invalid',
    (event) => {
      const panel = event.target.closest('.lesson-editor [role=tabpanel]');
      if (panel?.hidden)
        select(root.querySelector('#' + panel.getAttribute('aria-labelledby')));
    },
    true,
  );
}
