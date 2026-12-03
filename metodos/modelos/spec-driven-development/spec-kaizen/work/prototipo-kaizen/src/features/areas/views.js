import { areaCover } from '../../domain/area-cover.js';

export function createAreaViews({
  model,
  esc,
  icon,
  button,
  iconButton,
  href,
}) {
  function progress(stats, name) {
    const text = `${stats.done} de ${stats.total} ${stats.total === 1 ? 'aula concluída' : 'aulas concluídas'}`;
    return `<div class="area-learning-progress"><p>${text}</p><div class="meter" role="progressbar" aria-label="Progresso de ${esc(name)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${stats.percent}" aria-valuetext="${text}"><span style="width:${stats.percent}%"></span></div></div>`;
  }

  // The saved card and the editor preview deliberately share the same markup.
  function card(item, { draft = false, stats = model.stats(item.id) } = {}) {
    const cover = areaCover(item.coverImage);
    const title = esc(item.name || 'Nome da sua área');
    return `<article class="area-block-card ${cover ? 'has-cover' : ''} ${draft ? 'is-draft' : ''}" ${draft ? '' : `data-area-card="${esc(href(item))}" data-hover-preview="${esc(item.id)}"`}>
      ${!draft ? `<div class="area-block-actions">${iconButton('Ações de ' + item.name, 'menu', item.id)}</div>` : ''}
      ${cover ? `<div class="area-block-cover"><img src="${esc(cover)}" alt="" loading="lazy"></div>` : ''}
      <div class="area-block-body"><${draft ? 'h3' : 'h2'} class="area-block-title">${draft ? title : `<a href="${href(item)}">${title}</a>`}</${draft ? 'h3' : 'h2'}>
        <p class="area-block-description">${esc(item.description || 'Adicione uma descrição para esta área.')}</p>
        ${progress(stats, item.name || 'Nova área')}
      </div>
    </article>`;
  }

  function table(rows) {
    return `<div class="areas-table-scroll" role="region" aria-label="Tabela de áreas" tabindex="0"><table class="areas-table"><caption class="sr-only">Minhas áreas de estudo</caption><thead><tr><th scope="col">Área</th><th scope="col">Descrição</th><th scope="col">Progresso</th><th scope="col"><span class="sr-only">Ações</span></th></tr></thead><tbody>${rows.map((item) => `<tr data-area-card="${esc(href(item))}" data-hover-preview="${esc(item.id)}"><th scope="row"><a href="${href(item)}">${esc(item.name)}</a></th><td class="area-table-description">${esc(item.description || 'Adicione uma descrição para esta área.')}</td><td class="area-table-progress">${progress(model.stats(item.id), item.name)}</td><td class="area-table-actions">${iconButton('Ações de ' + item.name, 'menu', item.id)}</td></tr>`).join('')}</tbody></table></div>`;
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
        <section class="area-cover-field" aria-labelledby="area-cover-label"><div class="row spread"><h3 id="area-cover-label">Imagem de capa</h3><span class="optional">Opcional</span></div><div id="area-cover-field">${coverField(actual.coverImage)}</div><p class="area-cover-error" role="alert"></p><p class="area-cover-feedback" role="status" aria-live="polite"></p></section>
        <p class="form-error" role="alert"></p>
      </div><aside class="area-editor-preview"><h3>Prévia das alterações</h3><p>Assim a área aparece em blocos.</p><div id="draft-preview"></div></aside></div>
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
    const contents = [...kids, ...model.lessons(item.id)];
    const metric = (value, label) =>
      `<div><strong>${value}</strong><span>${label}</span></div>`;
    return `<div class="area-hover-preview"><header class="hover-preview-head"><span class="topic-symbol">${icon('folder')}</span><h3>${esc(item.name)}</h3></header><div class="hover-preview-content"><p class="hover-summary">${esc(item.description || 'Esta área ainda não tem descrição.')}</p>${progress(stats, item.name)}<div class="area-hover-totals">${metric(stats.total, 'Total de Aulas')}${metric(kids.length, 'Total de Disciplinas')}${metric(model.projects(item.id).length, 'Total de Projetos')}</div><section class="area-hover-contents"><h4>Conteúdos deste agrupamento</h4>${
      contents.length
        ? contents
            .slice(0, 4)
            .map(
              (child) =>
                `<a class="area-hover-child" href="${href(child)}">${icon(child.kind === 'lesson' ? 'file' : 'book')}<span>${esc(child.name)}</span>${icon('right')}</a>`,
            )
            .join('')
        : '<p class="hover-empty">Esta área ainda não tem conteúdos.</p>'
    }</section></div><footer class="hover-preview-foot"><span>${contents.length} ${contents.length === 1 ? 'conteúdo' : 'conteúdos'}</span><a class="area-hover-more" href="${href(item)}">Ver mais ${icon('right')}</a></footer></div>`;
  }

  return { card, table, editor, draft, hover, coverField };
}
