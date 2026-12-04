import test from 'node:test';
import assert from 'node:assert/strict';
import { fixture } from '../testing/fixture.js';

test('area preview focuses on resume and totals while the draft escapes user content', () => {
  const { model, area, lesson, ctx } = fixture();
  const before = ctx.views.hover(area);
  assert.match(before, /Continuar de onde parou/);
  assert.match(before, /1 aula pendente/);
  assert.doesNotMatch(
    before,
    /hover-preview-foot|Ver área|Começar a estudar|area-resume-label/,
  );
  assert.doesNotMatch(
    before,
    /progressbar|hover-summary|Conteúdos deste agrupamento|Ideias &amp; práticas/,
  );
  assert.doesNotMatch(before, /A Fazer|Feito|Bloqueado/);
  assert.match(before, /Total de Aulas/);
  assert.match(before, /Área &lt;nova&gt;/);
  model.setCompletion(lesson.id, true);
  model.recordLessonVisit(lesson.id);
  assert.match(
    ctx.views.hover(area),
    /Todas as aulas desta área foram concluídas/,
  );
  const draft = ctx.views.draft(
    { name: '<script>alert(1)</script>', description: 'A & B', color: 'blue' },
    'area',
    '',
    area,
  );
  assert.match(draft, /&lt;script&gt;/);
  assert.doesNotMatch(draft, /<script>/);
});

test('area hover lists only pending lessons in the resume discipline and advances when complete', () => {
  const { model, area, topic, lesson, ctx } = fixture();
  const pending = model.create('lesson', topic.id, {
    name: 'Aula pendente <especial>',
  });
  const otherTopic = model.create('topic', area.id, {
    name: 'Outra disciplina',
  });
  const otherLesson = model.create('lesson', otherTopic.id, {
    name: 'Próximo estudo',
  });
  model.recordLessonVisit(lesson.id);
  model.setCompletion(lesson.id, true);
  const preview = ctx.views.hover(area);
  assert.match(preview, /1 aula pendente/);
  assert.match(preview, /Aula pendente &lt;especial&gt;/);
  assert.doesNotMatch(preview, new RegExp(`href="#/lesson/${lesson.id}"`));
  assert.doesNotMatch(preview, /Próximo estudo/);
  model.setCompletion(pending.id, true);
  const nextPreview = ctx.views.hover(area);
  assert.match(nextPreview, /Outra disciplina/);
  assert.match(nextPreview, /Próximo estudo/);
  assert.match(nextPreview, new RegExp(`href="#/lesson/${otherLesson.id}"`));
  assert.doesNotMatch(
    nextPreview,
    /hover-preview-foot|Comece por aqui|Ver área|Começar a estudar/,
  );
});
