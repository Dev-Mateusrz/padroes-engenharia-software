import test from 'node:test';
import assert from 'node:assert/strict';
import { fixture } from '../testing/fixture.js';

test('theme creation editor names and draft reflect the selected parent', () => {
  const { area, topic, ctx } = fixture();
  const theme = ctx.views.editor(null, 'topic', area.id, false);
  assert.match(theme, /id="modal-title">Novo Tema/);
  assert.match(theme, /Criar Tema/);
  assert.doesNotMatch(theme, /Nova disciplina|Criar disciplina/);
  assert.match(ctx.views.draft({}, 'topic', area.id), /theme-preview-row/);
  assert.match(
    ctx.views.editor(null, 'topic', topic.id, false),
    /Novo subtópico/,
  );
  assert.match(ctx.views.editor(null, 'lesson', area.id, false), /Nova aula/);
});

test('theme location chooser preserves hierarchy and only offers active locations in its area', () => {
  const { model, area, topic, ctx } = fixture();
  const nested = model.create('topic', topic.id, { name: 'Subtema <novo>' });
  const other = model.create('area', '', { name: 'Outra área' });
  const foreign = model.create('topic', other.id, { name: 'Tema externo' });
  const archived = model.create('topic', area.id, { name: 'Tema arquivado' });
  model.archive(archived.id);
  const editor = ctx.views.editor(null, 'topic', area.id, false);
  for (const item of [area, topic, nested])
    assert.ok(editor.includes(`data-theme-location-option="${item.id}"`));
  for (const item of [foreign, archived])
    assert.ok(!editor.includes(`data-theme-location-option="${item.id}"`));
  assert.match(editor, /Buscar área ou tema/);
  assert.match(editor, /Subtema &lt;novo&gt;/);
  assert.doesNotMatch(editor, /select name="parent"/);
  const draft = ctx.views.draft(
    { name: '<script>', summary: 'A & B', level: 'Básico', expected: '<img>' },
    'topic',
    nested.id,
  );
  assert.match(draft, /Subtema &lt;novo&gt;/);
  assert.match(draft, /&lt;script&gt;/);
  assert.match(draft, /A &amp; B/);
  assert.match(draft, /&lt;img&gt;/);
  assert.match(draft, /Básico/);
  assert.doesNotMatch(draft, /progressbar|Sem nível|<script>|<img>/);
});
