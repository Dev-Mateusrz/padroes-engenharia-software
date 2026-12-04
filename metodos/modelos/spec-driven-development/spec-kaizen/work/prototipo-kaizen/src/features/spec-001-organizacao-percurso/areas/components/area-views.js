import { areaCover } from '../model/area-cover.js';
import {
  AREA_PRIORITIES,
  DEFAULT_AREA_PRIORITY,
} from '../model/area-priority.js';

export function createAreaViews({
  model,
  esc,
  icon,
  button,
  iconButton,
  href,
}) {
  function priorityBadge(value = DEFAULT_AREA_PRIORITY) {
    const index = AREA_PRIORITIES.indexOf(value);
    return index < 0
      ? ''
      : `<span class="area-priority priority-${index}" aria-label="Prioridade ${esc(value)}">${icon('flag')}<span>${esc(value)}</span></span>`;
  }
  function progress(stats, name) {
    const text = `${stats.done} de ${stats.total} ${stats.total === 1 ? 'aula concluída' : 'aulas concluídas'}`;
    return `<div class="area-learning-progress"><p>${text}</p><div class="meter" role="progressbar" aria-label="Progresso de ${esc(name)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${stats.percent}" aria-valuetext="${text}"><span style="width:${stats.percent}%"></span></div></div>`;
  }

  // The saved card and the editor preview deliberately share the same markup.
  function card(item, { draft = false, stats = model.stats(item.id) } = {}) {
    const cover = areaCover(item.coverImage);
    const title = esc(item.name || 'Nome da sua área');
    const inactive = !draft && !model.active(item.id);
    return `<article class="area-block-card ${cover ? 'has-cover' : ''} ${draft ? 'is-draft' : ''}" ${draft || inactive ? '' : `data-area-card="${esc(href(item))}" data-hover-preview="${esc(item.id)}"`}>
      ${!draft ? `<div class="area-block-actions">${iconButton('Ações de ' + item.name, 'menu', item.id)}</div>` : ''}
      ${cover ? `<div class="area-block-cover"><img src="${esc(cover)}" alt="" loading="lazy"></div>` : draft ? `<div class="area-block-cover area-preview-cover-placeholder">${icon('image')}<span>Espaço da imagem de capa</span></div>` : ''}
      <div class="area-block-body">
        ${priorityBadge(item.priority)}
        <${draft ? 'h3' : 'h2'} class="area-block-title">${draft || inactive ? title : `<a href="${href(item)}">${title}</a>`}</${draft ? 'h3' : 'h2'}>
        <p class="area-block-description">${esc(item.description || 'Adicione uma descrição para esta área.')}</p>
        ${progress(stats, item.name || 'Nova área')}
      </div>
    </article>`;
  }

  function rowAttributes(item) {
    return model.active(item.id)
      ? `data-area-card="${esc(href(item))}" data-hover-preview="${esc(item.id)}"`
      : '';
  }
  function rowTitle(item) {
    return model.active(item.id)
      ? `<a href="${href(item)}" title="${esc(item.name)}"><span class="area-table-label">${esc(item.name)}</span></a>`
      : `<span class="area-table-label" title="${esc(item.name)}">${esc(item.name)}</span>`;
  }
  function table(rows) {
    return `<div class="areas-table-scroll" role="region" aria-label="Tabela de áreas" tabindex="0"><table class="areas-table"><caption class="sr-only">Minhas áreas de estudo</caption><colgroup><col class="area-name-column"><col class="area-priority-column"><col class="area-progress-column"><col class="area-actions-column"></colgroup><thead class="sr-only"><tr><th scope="col">Área</th><th scope="col">Prioridade</th><th scope="col">Progresso</th><th scope="col">Ações</th></tr></thead><tbody>${rows
      .map((item) => {
        const stats = model.stats(item.id);
        return `<tr ${rowAttributes(item)}><th scope="row"><div class="area-table-identity"><span class="area-table-symbol" aria-hidden="true">${icon('folder')}</span><div class="area-table-name">${rowTitle(item)}</div></div></th><td class="area-table-priority">${priorityBadge(item.priority)}</td><td class="area-table-progress"><div class="area-table-progress-content"><div class="area-table-progress-summary"><div class="area-table-meter" role="progressbar" aria-label="Progresso de ${esc(item.name)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${stats.percent}" aria-valuetext="${stats.percent}% — ${stats.done} de ${stats.total} aulas concluídas"><span style="width:${stats.percent}%"></span></div><strong class="area-table-percent">${stats.percent}%</strong></div><span class="area-table-count">${stats.done} de ${stats.total} ${stats.total === 1 ? 'aula concluída' : 'aulas concluídas'}</span></div></td><td class="area-table-actions">${iconButton('Ações de ' + item.name, 'menu', item.id)}</td></tr>`;
      })
      .join('')}</tbody></table></div>`;
  }

  function coverField(value) {
    const cover = areaCover(value);
    return `<input type="hidden" name="coverImage" value="${esc(cover)}"><input id="area-cover-file" data-area-cover type="file" accept="image/png,image/jpeg,image/webp" hidden>
      <div class="area-cover-upload ${cover ? 'has-image' : ''}">${cover ? `<img src="${esc(cover)}" alt="Prévia da imagem de capa">` : `<span class="area-cover-placeholder" aria-hidden="true">${icon('image')}</span><p>Uma imagem para a sua área</p>`}</div>
      <div class="area-cover-buttons">${button(cover ? 'Trocar imagem' : 'Importar imagem', 'import-area-cover', '', 'small', 'image')}${cover ? button('Remover imagem', 'remove-area-cover', '', 'ghost small', 'trash') : ''}</div>
      <p class="area-cover-help" id="area-cover-help">JPG, PNG ou WebP, até 8 MB. A capa será ajustada ao formato horizontal.</p>`;
  }

  function editor(item, isEdit) {
    const actual = item || {};
    return `<form data-form="edit" class="editor-form area-editor-v2">
      <header class="area-editor-top"><h2 id="modal-title" class="sr-only">${isEdit ? 'Informações da área' : 'Nova área'}</h2>${iconButton('Fechar modal', 'close-modal', '', 'close')}</header>
      <div class="area-editor-content"><div class="area-editor-inputs">
        <label class="field"><span>Título <span class="required-mark" aria-hidden="true">*</span></span><input name="name" value="${esc(actual.name || '')}" required autocomplete="off" placeholder="Nome da área"></label>
        <label class="field"><span>Descrição <span class="optional">Opcional</span></span><textarea name="description" rows="4" placeholder="O que você quer aprender nesta área?">${esc(actual.description || '')}</textarea></label>
        <div class="field area-priority-field"><span id="area-priority-label">Prioridade</span><div class="priority-picker" data-priority-picker>
          <input type="hidden" name="priority" value="${esc(actual.priority || DEFAULT_AREA_PRIORITY)}">
          <button type="button" role="combobox" aria-labelledby="area-priority-label" aria-haspopup="listbox" aria-expanded="false" aria-controls="area-priority-options" data-priority-trigger class="priority-trigger"><span data-priority-symbol class="priority-option-symbol priority-tone-${AREA_PRIORITIES.indexOf(actual.priority || DEFAULT_AREA_PRIORITY)}">${icon('flag')}</span><span data-priority-label>${esc(actual.priority || DEFAULT_AREA_PRIORITY)}</span>${icon('down')}</button>
          <div id="area-priority-options" role="listbox" aria-labelledby="area-priority-label" class="priority-options" hidden>${AREA_PRIORITIES.map((value, index) => `<button type="button" role="option" tabindex="-1" aria-selected="${(actual.priority || DEFAULT_AREA_PRIORITY) === value}" data-priority-value="${value}" class="priority-option"><span class="priority-option-symbol priority-tone-${index}">${icon('flag')}</span><span>${value}</span><span class="priority-option-check" ${(actual.priority || DEFAULT_AREA_PRIORITY) === value ? '' : 'hidden'}>${icon('check')}</span></button>`).join('')}</div>
        </div></div>
        <section class="area-cover-field" aria-labelledby="area-cover-label"><div class="row spread"><h3 id="area-cover-label">Imagem de capa</h3><span class="optional">Opcional</span></div><div id="area-cover-field">${coverField(actual.coverImage)}</div><p class="area-cover-error" role="alert"></p><p class="area-cover-feedback" role="status" aria-live="polite"></p></section>
        <p class="form-error" role="alert"></p>
      </div><aside class="area-editor-preview"><div class="area-preview-heading">${icon('eye')}<h3>Prévia das alterações</h3></div><div id="draft-preview"></div></aside></div>
      <footer class="modal-foot area-editor-v2-footer">${isEdit ? button('Excluir área', 'editor-delete-area', item.id, 'ghost destructive', 'trash') : '<span></span>'}<div class="row">${button('Cancelar', 'close-modal')}<button type="submit" class="btn primary">${isEdit ? 'Salvar alterações' : 'Criar área'}</button></div></footer>
    </form>`;
  }

  function draft(data, item) {
    return card(
      {
        ...item,
        name: data.name?.trim(),
        description: data.description?.trim(),
        coverImage: data.coverImage,
        priority: data.priority || item?.priority || DEFAULT_AREA_PRIORITY,
      },
      {
        draft: true,
        stats: item ? model.stats(item.id) : { total: 0, done: 0, percent: 0 },
      },
    );
  }

  function hover(item) {
    const stats = model.stats(item.id);
    const kids = model.topics(item.id);
    const resume = model.areaResume(item.id);
    const metric = (value, label) =>
      `<div><strong>${value}</strong><span>${label}</span></div>`;
    let discipline = resume?.discipline;
    let pending = discipline
      ? model.studyOrder(discipline.id).filter((lesson) => !lesson.done)
      : [];
    if (!pending.length) {
      const next = model.nextPending(item.id);
      discipline = next
        ? model.chain(next.id).find((entry) => entry.kind === 'topic')
        : null;
      pending = discipline
        ? model.studyOrder(discipline.id).filter((lesson) => !lesson.done)
        : [];
    }
    return `<div class="area-hover-preview"><header class="hover-preview-head"><span class="topic-symbol">${icon('folder')}</span><h3>${esc(item.name)}</h3></header><div class="hover-preview-content"><div class="area-hover-totals">${metric(stats.total, 'Total de Aulas')}${metric(kids.length, 'Total de Disciplinas')}${metric(model.projects(item.id).length, 'Total de Projetos')}</div><section class="area-resume" aria-label="Continuar de onde parou"><div class="area-resume-heading">${icon('clock')}<h4>Continuar de onde parou</h4></div>${
      pending.length
        ? `<div class="area-resume-group"><a class="area-resume-group-title" href="${href(discipline)}">${icon('book')}<strong>${esc(discipline.name)}</strong>${icon('right')}</a><p class="area-resume-pending-count">${pending.length} ${pending.length === 1 ? 'aula pendente' : 'aulas pendentes'}</p><ul class="area-resume-lessons" aria-label="Aulas pendentes" tabindex="0">${pending.map((lesson) => `<li><a class="area-resume-lesson" href="${href(lesson)}">${icon('file')}<span>${esc(lesson.name)}</span>${icon('right')}</a></li>`).join('')}</ul></div>`
        : `<p class="area-resume-empty">${stats.total ? 'Todas as aulas desta área foram concluídas.' : 'Adicione disciplinas e aulas para começar.'}</p>`
    }</section></div></div>`;
  }

  return {
    card,
    table,
    editor,
    draft,
    hover,
    coverField,
  };
}
