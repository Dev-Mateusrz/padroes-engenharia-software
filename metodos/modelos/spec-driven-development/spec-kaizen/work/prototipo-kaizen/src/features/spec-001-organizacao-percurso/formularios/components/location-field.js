import { normalize } from '@/utils/normalize-text.js';

export function createLocationField({ model, esc, icon }) {
  return function location(parent, kind = 'topic') {
    const isLesson = kind === 'lesson';
    const selected =
      model.get(parent)?.kind === 'area' && isLesson ? null : model.get(parent);
    const root = model.area(parent);
    const targets = [
      ...(!isLesson ? [root] : []),
      ...model.state.topics.filter(
        (item) => model.active(item.id) && model.area(item.id)?.id === root.id,
      ),
    ];
    return `<div class="theme-location" data-theme-location><span class="theme-field-label" id="theme-location-label">${isLesson ? 'Tema da aula' : 'Local do tema'}</span><input type="hidden" name="parent" value="${esc(selected?.id || '')}"><button type="button" class="theme-location-trigger" data-theme-location-trigger aria-labelledby="theme-location-label theme-location-name" aria-haspopup="dialog" aria-expanded="false" aria-controls="theme-location-popup">${icon('folder')}<span><strong id="theme-location-name" data-theme-location-name>${esc(selected?.name || 'Selecionar tema')}</strong><small data-theme-location-context>${!selected ? 'Escolha onde a aula será criada' : selected.kind === 'area' ? 'Diretamente nesta área' : esc(model.path(selected.parent))}</small></span><span class="theme-location-change">Alterar ${icon('down')}</span></button><div id="theme-location-popup" class="theme-location-popup" role="dialog" aria-label="${isLesson ? 'Escolher tema da aula' : 'Escolher local do tema'}" hidden><label class="theme-location-search">${icon('search')}<span class="sr-only">${isLesson ? 'Buscar tema' : 'Buscar área ou tema'}</span><input type="search" data-theme-location-search placeholder="${isLesson ? 'Buscar tema' : 'Buscar área ou tema'}…" autocomplete="off"></label><div class="theme-location-options">${targets.map((item) => `<button type="button" data-theme-location-option="${esc(item.id)}" data-location-search="${esc(normalize(model.path(item.id)))}" aria-pressed="${item.id === parent}">${icon(item.kind === 'area' ? 'folder' : 'book')}<span><strong>${esc(item.name)}</strong><small>${item.kind === 'area' ? 'Criar diretamente na área' : esc(model.path(item.parent))}</small></span><span class="theme-location-check">${icon('check')}</span></button>`).join('')}<p data-theme-location-empty hidden>${targets.length ? 'Nenhum local encontrado.' : 'Nenhum tema disponível. Crie um tema nesta área para adicionar aulas.'}</p></div></div></div>`;
  };
}
