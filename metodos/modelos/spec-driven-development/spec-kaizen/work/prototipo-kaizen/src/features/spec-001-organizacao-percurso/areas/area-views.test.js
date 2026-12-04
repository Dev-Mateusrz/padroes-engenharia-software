import test from 'node:test';
import assert from 'node:assert/strict';
import { fixture } from '../testing/fixture.js';

test('area grid, table and editor share the area data without status labels or table covers', () => {
  const { area, ctx, areas } = fixture();
  area.coverImage = 'data:image/webp;base64,YWJj';
  const card = ctx.views.card(area);
  assert.match(card, /<img/);
  assert.match(card, /Ações de Área &lt;nova&gt;/);
  assert.doesNotMatch(card, /area-status|Featured|View Event/);
  ctx.ui.areaView = 'table';
  const table = areas.areasPage();
  assert.match(table, /<table/);
  assert.doesNotMatch(table, /<th scope="col">Descrição/);
  assert.match(table, /0 de 1 aula concluída/);
  assert.doesNotMatch(table, /<img/);
  const editor = ctx.views.editor(area, 'area', '', true);
  assert.match(editor, /Trocar imagem/);
  assert.match(editor, /Excluir área/);
  assert.match(editor, /Prévia das alterações/);
  assert.doesNotMatch(
    editor,
    /Editar área|Identificação visual|Cor da área|Informações essenciais|Contexto do aprendizado/,
  );
  const web = ctx.model.get('web');
  const topic = ctx.model.topics(web.id)[0];
  assert.doesNotMatch(ctx.views.card(topic), /Bloqueado|locked-card/);
  assert.match(ctx.views.hover(web), /href="#\/lesson\//);
});

test('area pages separate active, archived and trash collections and retain inactive progress', () => {
  const { model, area, lesson, ctx, areas } = fixture();
  model.setCompletion(lesson.id, true);
  model.archive(area.id);
  ctx.state.route = { type: 'areas', section: 'archived' };
  const archived = areas.areasPage();
  assert.match(archived, /Organização das áreas/);
  assert.match(archived, /#\/areas\/archived" aria-current="page"/);
  assert.match(archived, /Área &lt;nova&gt;/);
  assert.match(archived, /1 de 1 aula concluída/);
  assert.doesNotMatch(archived, /data-area-card=|href="#\/area\//);
  model.trashArea(area.id);
  assert.doesNotMatch(areas.areasPage(), /Área &lt;nova&gt;/);
  ctx.state.route = { type: 'areas', section: 'trash' };
  ctx.ui.areaView = 'table';
  const trash = areas.areasPage();
  assert.match(trash, /<table/);
  assert.match(trash, /Área &lt;nova&gt;/);
  assert.match(trash, /1 de 1 aula concluída/);
  assert.doesNotMatch(trash, /data-hover-preview=|href="#\/area\//);
});

test('the area editor offers all priorities and the preview reflects the current draft', () => {
  const { area, ctx } = fixture();
  area.priority = 'Alta';
  const editor = ctx.views.editor(area, 'area', '', true);
  for (const value of ['Baixa', 'Média', 'Alta', 'Muito Alta'])
    assert.match(editor, new RegExp(`data-priority-value="${value}"`));
  assert.match(editor, /aria-selected="true" data-priority-value="Alta"/);
  assert.doesNotMatch(editor, /Assim a área aparece em blocos/);
  assert.match(editor, /role="combobox"/);
  assert.match(editor, /role="listbox"/);
  assert.doesNotMatch(editor, /<select name="priority"/);
  const preview = ctx.views.draft(
    {
      name: 'Título alterado',
      description: 'Descrição revisada',
      priority: 'Muito Alta',
    },
    'area',
    '',
    area,
  );
  assert.match(preview, /Título alterado/);
  assert.match(preview, /Descrição revisada/);
  assert.match(preview, /Prioridade Muito Alta/);
  assert.equal(area.priority, 'Alta');
});

test('area shows the organization list directly without redundant sections', () => {
  const { model, area, topic, ctx, areas } = fixture();
  ctx.ui.tab[area.id] = 'topics';
  const before = areas.areaPage(area);
  assert.doesNotMatch(
    before,
    /tablist|tabpanel|Sobre a área|Sobre esta área|Contexto|Caminho no percurso|Informações do registro|details-context|detail-stats|Pré-visualizar|overview|Organização flexível/,
  );
  assert.match(before, /id="area-organization-title">TEMAS/);
  assert.match(before, /area-theme-count">1<span/);
  assert.match(before, /class="detail-children"/);
  assert.ok(before.includes(`href="#/topic/${topic.id}"`));
  assert.match(before, /1 aula/);
  assert.doesNotMatch(
    before,
    /area-topics|tab-topics|topic-grid|Buscar disciplina/,
  );
  assert.match(before, /data-action="create-menu"/);
  assert.doesNotMatch(before, /Ideias &amp; práticas/);
  const added = model.create('topic', area.id, {
    name: 'Disciplina recém-cadastrada',
  });
  const after = areas.areaPage(area);
  assert.ok(after.includes(`href="#/topic/${added.id}"`));
  assert.match(after, /Disciplina recém-cadastrada/);
  assert.match(after, /area-theme-count">2<span/);
  const emptyArea = model.create('area', '', { name: 'Sem disciplinas' });
  assert.match(areas.areaPage(emptyArea), /Criar Tema/);
  assert.match(areas.areaPage(emptyArea), /area-theme-count">0<span/);
});
