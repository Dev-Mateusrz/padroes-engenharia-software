import test from 'node:test';
import assert from 'node:assert/strict';
import { fixture } from '../testing/fixture.js';

test('lesson creation uses a searchable topic destination, material tabs and escaped preview', () => {
  const { model, area, topic, ctx } = fixture();
  const other = model.create('area', '', { name: 'Outra área' });
  const foreign = model.create('topic', other.id, { name: 'Fora da área' });
  const archived = model.create('topic', area.id, { name: 'Arquivado' });
  model.archive(archived.id);
  const form = ctx.views.editor(null, 'lesson', area.id, false);
  assert.match(form, /lesson-editor-info/);
  assert.match(form, /lesson-editor-materials/);
  assert.match(form, /Tema da aula/);
  assert.match(form, /Buscar tema/);
  assert.doesNotMatch(form, /select name="parent"/);
  assert.ok(form.includes(`data-theme-location-option="${topic.id}"`));
  for (const item of [area, foreign, archived])
    assert.ok(!form.includes(`data-theme-location-option="${item.id}"`));
  const contextual = ctx.views.editor(null, 'lesson', topic.id, false);
  assert.ok(contextual.includes(`name="parent" value="${topic.id}"`));
  const draft = ctx.views.draft(
    {
      name: '<script>',
      description: 'A & B',
      source: '<curso>',
      sourceUrl: 'https://example.com/a',
      links: [{ url: 'https://example.com/1' }, { url: '' }],
    },
    'lesson',
    topic.id,
  );
  assert.match(draft, /&lt;script&gt;/);
  assert.match(draft, /A &amp; B/);
  assert.match(draft, /&lt;curso&gt;/);
  assert.match(draft, /1 material complementar/);
  assert.match(draft, /Pendente/);
  assert.match(draft, /Disciplina/);
  assert.doesNotMatch(draft, /<script>|<curso>|progressbar/);
  const empty = model.create('area', '', { name: 'Sem temas' });
  assert.match(
    ctx.views.editor(null, 'lesson', empty.id, false),
    /Nenhum tema disponível/,
  );
  assert.match(ctx.views.draft({}, 'lesson', empty.id), /Selecione um tema/);
});
