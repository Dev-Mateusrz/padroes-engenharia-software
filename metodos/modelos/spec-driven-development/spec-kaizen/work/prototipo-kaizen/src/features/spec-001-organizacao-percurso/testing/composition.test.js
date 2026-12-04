import test from 'node:test';
import assert from 'node:assert/strict';
import { fixture } from './fixture.js';

test('area, topic and lesson pages compose with their real shared dependencies', () => {
  const { area, topic, lesson, ctx, topics, areas } = fixture();
  assert.match(ctx.shell.breadcrumbs(), /Área &lt;nova&gt;/);
  assert.match(areas.areasPage(), /Minhas áreas/);
  assert.match(areas.areaPage(area), /data-action="create-menu"/);
  assert.match(topics.topicPage(topic), /Aulas diretas/);
  assert.match(ctx.studies.lessonPage(lesson), /Histórico da aula/);
  ctx.ui.tab[area.id] = 'details';
  ctx.ui.tab[topic.id] = 'details';
  assert.doesNotMatch(areas.areaPage(area), /Ideias &amp; práticas/);
  assert.match(topics.topicPage(topic), /Detalhes/);
});
