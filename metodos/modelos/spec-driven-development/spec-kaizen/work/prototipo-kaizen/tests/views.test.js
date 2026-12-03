import test from 'node:test';
import assert from 'node:assert/strict';
import { Model } from '../src/domain/model.js';
import { seed } from '../src/data/seed.js';
import { createShell } from '../src/app/shell.js';
import { createPageParts } from '../src/shared/ui/page-parts.js';
import { createAreaPages } from '../src/features/areas/pages.js';
import { createTopicPages } from '../src/features/topics/pages.js';
import { createContentViews } from '../src/features/content/views.js';
import { createStudyViews } from '../src/features/study/views.js';
import { esc } from '../src/shared/ui/html.js';
import { icon } from '../src/shared/ui/icons.js';
import { button, iconButton } from '../src/shared/ui/buttons.js';

function fixture() {
  const model = new Model(seed);
  const area = model.create('area', '', {
    name: 'Área <nova>',
    description: 'Ideias & práticas',
  });
  const topic = model.create('topic', area.id, { name: 'Disciplina' });
  const lesson = model.create('lesson', topic.id, { name: 'Aula' });
  const state = { route: { type: 'area', id: area.id } };
  const ui = { tab: {}, mobile: false };
  const ctx = {
    model,
    state,
    ui,
    esc,
    icon,
    button,
    iconButton,
    href: ({ kind, id }) => `#/${kind}/${id}`,
    badge: (value) => `<span>${esc(value)}</span>`,
    labelFor: (item) =>
      ({ area: 'Área', topic: 'Disciplina', lesson: 'Aula' })[item.kind],
    date: (value) => value || '—',
    display: () => ({
      summary: true,
      progress: true,
      source: true,
      path: false,
    }),
    filters: () => ({ query: '', level: '', completion: '' }),
  };
  ctx.views = createContentViews(ctx);
  ctx.studies = createStudyViews(ctx);
  Object.assign(ctx, createPageParts(ctx));
  const topics = createTopicPages(ctx);
  return {
    model,
    area,
    topic,
    lesson,
    ctx,
    topics,
    areas: createAreaPages({ ...ctx, ...topics }),
  };
}

test('area, topic and lesson pages compose with their real shared dependencies', () => {
  const { area, topic, lesson, ctx, topics, areas } = fixture();
  assert.match(createShell(ctx).breadcrumbs(), /Área &lt;nova&gt;/);
  assert.match(areas.areasPage(), /Minhas áreas/);
  assert.match(areas.areaPage(area), /Nova disciplina/);
  assert.match(topics.topicPage(topic), /Aulas diretas/);
  assert.match(ctx.studies.lessonPage(lesson), /Histórico da aula/);
  ctx.ui.tab[area.id] = 'details';
  ctx.ui.tab[topic.id] = 'details';
  assert.match(areas.areaPage(area), /Ideias &amp; práticas/);
  assert.match(topics.topicPage(topic), /Detalhes/);
});

test('area preview and draft reflect completion, totals and escaped user content', () => {
  const { model, area, lesson, ctx } = fixture();
  const before = ctx.views.hover(area);
  assert.match(before, /0 de 1 aula concluída/);
  assert.doesNotMatch(before, /A Fazer|Feito|Bloqueado/);
  assert.match(before, /Total de Aulas/);
  assert.match(before, /Área &lt;nova&gt;/);
  model.setCompletion(lesson.id, true);
  assert.match(ctx.views.hover(area), /1 de 1 aula concluída/);
  const draft = ctx.views.draft(
    { name: '<script>alert(1)</script>', description: 'A & B', color: 'blue' },
    'area',
    '',
    area,
  );
  assert.match(draft, /&lt;script&gt;/);
  assert.doesNotMatch(draft, /<script>/);
});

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
  assert.match(table, /<th scope="col">Descrição/);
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
  assert.match(ctx.views.hover(web), /href="#\/topic\//);
});
