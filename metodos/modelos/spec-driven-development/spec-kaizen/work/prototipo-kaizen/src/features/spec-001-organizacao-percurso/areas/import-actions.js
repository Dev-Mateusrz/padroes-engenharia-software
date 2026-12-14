import { parseRoadmap, importRoadmap } from './markdown-import.js';

export function createImportActions({ model, commit, navigate, esc }) {
  return {
    'import-area': ({ target }) => {
      const dialog = document.createElement('dialog');
      dialog.className = 'roadmap-import';
      dialog.setAttribute('aria-labelledby', 'import-title');
      dialog.innerHTML = `<form><header class="modal-head"><div><h2 id="import-title">Importar área</h2><p>Transforme seu roadmap Markdown em temas, subtópicos e aulas.</p></div><button class="btn" type="button" data-import-close aria-label="Fechar importação">Fechar</button></header><div class="modal-body"><label class="field"><span>Arquivo Markdown</span><input type="file" accept=".md,text/markdown" required data-import-file></label><p class="muted small">Até 1 MB, 200 temas e 1.000 aulas. O arquivo é lido apenas neste navegador.</p><details><summary>Como organizar o arquivo</summary><pre># Minha área\n## Tema [Base]\n- [ ] Aula pendente\n### Subtópico\n- [x] Aula concluída</pre><p>Também aceita o modelo numerado: 1. Tema [Base], 1.1. Subtópico e linhas [ ] Aula. Níveis: Base, Profissional e Especialização.</p></details><label class="field"><span>Nome da nova área</span><input name="areaName" required maxlength="200" autocomplete="off"></label><label class="row"><input type="checkbox" name="completed"> Importar conclusões marcadas com [x]</label><p class="muted small">Uma nova área será criada. Áreas existentes não serão alteradas. Reimportar cria outra área.</p><p class="form-error" role="alert"></p><section data-import-preview aria-live="polite"></section></div><footer class="modal-foot"><span class="muted small">Confira a estrutura antes de importar.</span><div class="row"><button type="button" class="btn" data-import-close>Cancelar</button><button class="btn primary" type="submit" disabled>Importar área</button></div></footer></form>`;
      document.body.append(dialog);
      let draft = null;
      let revision = 0;
      const error = dialog.querySelector('.form-error');
      const preview = dialog.querySelector('[data-import-preview]');
      const submit = dialog.querySelector('[type=submit]');
      const name = dialog.querySelector('[name=areaName]');
      dialog
        .querySelector('[data-import-file]')
        .addEventListener('change', async (event) => {
          const ticket = ++revision;
          draft = null;
          submit.disabled = true;
          preview.innerHTML = '';
          error.textContent = '';
          const file = event.target.files[0];
          if (!file) return;
          try {
            if (!/\.md$/i.test(file.name))
              throw new Error('Selecione um arquivo com extensão .md.');
            if (file.size > 1024 * 1024)
              throw new Error('O arquivo deve ter até 1 MB.');
            const text = await file.text();
            if (ticket !== revision || !dialog.isConnected) return;
            draft = parseRoadmap(text);
            name.value = draft.name || file.name.replace(/\.md$/i, '');
            const branch = (parent) =>
              draft.topics
                .map((topic, index) => {
                  if (topic.parent !== parent) return '';
                  const lessons = draft.lessons.filter(
                    (lesson) => lesson.parent === index,
                  );
                  return `<li><strong>${esc(topic.name)}</strong>${topic.level ? ` <small>${esc(topic.level)}</small>` : ''}<ul>${lessons.map((lesson) => `<li>${lesson.done ? '☑' : '☐'} ${esc(lesson.name)}</li>`).join('')}${branch(index)}</ul></li>`;
                })
                .join('');
            preview.innerHTML = `<h3>Prévia da estrutura</h3><p>${draft.topics.length} temas e subtópicos · ${draft.lessons.length} aulas · ${draft.lessons.filter((lesson) => lesson.done).length} marcadas no arquivo</p><ul>${branch(null)}</ul>`;
            submit.disabled = false;
          } catch (cause) {
            if (ticket === revision) error.textContent = cause.message;
          }
        });
      const close = () => dialog.close();
      dialog
        .querySelectorAll('[data-import-close]')
        .forEach((button) => button.addEventListener('click', close));
      dialog.addEventListener('close', () => {
        revision++;
        dialog.remove();
        if (target.isConnected) target.focus();
      });
      dialog.querySelector('form').addEventListener('submit', (event) => {
        event.preventDefault();
        if (!draft || submit.disabled) return;
        try {
          let area;
          commit(() => {
            area = importRoadmap(
              model,
              draft,
              name.value,
              dialog.querySelector('[name=completed]').checked,
            );
          }, 'Área importada na prévia.');
          dialog.close();
          navigate('#/area/' + encodeURIComponent(area.id));
        } catch (cause) {
          error.textContent = cause.message;
        }
      });
      dialog.showModal();
    },
  };
}
