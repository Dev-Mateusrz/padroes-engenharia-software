import test from 'node:test';
import assert from 'node:assert/strict';
import { fixture } from './fixture.js';

test('area, topic and lesson pages compose with their real shared dependencies', () => {
  const { area, topic, lesson, ctx, topics, areas } = fixture();
  assert.match(ctx.shell.breadcrumbs(), /Área &lt;nova&gt;/);
  assert.match(areas.areasPage(), /Minhas áreas/);
  assert.match(areas.areaPage(area), /data-action="create-menu"/);
  assert.match(topics.topicPage(topic), /Aulas/);
  assert.equal(ctx.studies.lessonPage, undefined);
  assert.doesNotMatch(
    ctx.studies.lessonList([lesson]),
    /href=|data-action="menu"/,
  );
  assert.match(ctx.studies.lessonList([lesson]), /data-action="edit"/);
  assert.doesNotMatch(topics.topicPage(topic), /Editar tópico/);
  ctx.ui.tab[area.id] = 'details';
  ctx.ui.tab[topic.id] = 'details';
  assert.doesNotMatch(areas.areaPage(area), /Ideias &amp; práticas/);
  assert.doesNotMatch(topics.topicPage(topic), /Detalhes/);
  assert.match(topics.topicPage(topic), /topic-lesson-list/);
  assert.match(topics.topicPage(topic), /data-study-complete=/);
});

test('lesson list shows completion totals and reordering preserves completion and parent', () => {
  const { model, topic, lesson, topics } = fixture();
  const second = model.create('lesson', topic.id, { name: 'Segunda' });
  const third = model.create('lesson', topic.id, { name: 'Terceira' });
  model.setCompletion(second.id, true);
  assert.match(topics.topicPage(topic), /1 de 3 aulas concluídas/);
  assert.doesNotMatch(
    topics.topicPage(topic),
    /Todas as aulas|Conclusão manual e reversível|Conteúdo deste tópico|Aulas diretas/,
  );
  assert.match(topics.topicPage(topic), /draggable="true"/);
  model.place(third.id, lesson.id, 'before');
  assert.deepEqual(
    model.lessons(topic.id).map((x) => x.id),
    [third.id, lesson.id, second.id],
  );
  model.place(third.id, second.id, 'after');
  assert.deepEqual(
    model.lessons(topic.id).map((x) => x.id),
    [lesson.id, second.id, third.id],
  );
  model.reorder(third.id, -1);
  assert.deepEqual(
    model.lessons(topic.id).map((x) => x.id),
    [lesson.id, third.id, second.id],
  );
  assert.equal(model.get(second.id).done, true);
  assert.equal(model.get(third.id).parent, topic.id);
  const restored = new model.constructor(
    JSON.parse(JSON.stringify(model.state)),
  );
  assert.deepEqual(
    restored.lessons(topic.id).map((x) => x.id),
    [lesson.id, third.id, second.id],
  );
});

test('lesson contents are absent from the page, editing form and previews', () => {
  const { lesson, topic, ctx } = fixture();
  Object.assign(lesson, {
    description: 'Conteúdo antigo',
    source: 'Fonte antiga',
    sourceUrl: 'https://example.com',
    links: [{ label: 'Link antigo', url: 'https://example.com' }],
  });
  const outputs = [
    ctx.studies.lessonList([lesson]),
    ctx.views.editor(lesson, 'lesson', topic.id, true),
    ctx.views.preview(lesson),
    ctx.views.hover(lesson),
  ];
  for (const html of outputs) {
    assert.doesNotMatch(
      html,
      /Material principal|Materiais complementares|Sobre esta aula|Orientações para estudar|Adicionar material|Editar materiais|Conteúdo antigo|Fonte antiga|Link antigo|name="description"|name="sourceUrl"|data-material-row/,
    );
    assert.match(html, /Aula/);
  }
});
