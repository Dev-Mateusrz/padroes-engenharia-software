import test from 'node:test';
import assert from 'node:assert/strict';
import { Model } from '../model/percurso.js';
import { seed } from '../catalogo/seed.js';
import { createRepository } from '../persistencia/percurso-repository.js';

test('resume tracks the latest accessible lesson per area and survives persistence', () => {
  const model = new Model(seed);
  const area = model.create('area', '', { name: 'Outra área' });
  const discipline = model.create('topic', area.id, { name: 'Disciplina' });
  const nested = model.create('topic', discipline.id, { name: 'Subtópico' });
  const first = model.create('lesson', nested.id, { name: 'Primeira' });
  const last = model.create('lesson', nested.id, { name: 'Última' });
  assert.equal(model.areaResume(area.id).lesson.id, first.id);
  assert.equal(model.areaResume(area.id).visited, false);
  assert.equal(model.recordLessonVisit(first.id), true);
  first.lastAccessedAt = '2026-01-01T00:00:00Z';
  model.recordLessonVisit(last.id);
  assert.equal(model.areaResume(area.id).lesson.id, last.id);
  assert.equal(model.areaResume(area.id).discipline.id, discipline.id);
  assert.equal(model.areaResume('web').visited, false);
  let raw;
  const repo = createRepository(() => ({
    getItem: () => raw,
    setItem: (_, value) => {
      raw = value;
    },
  }));
  repo.save(model.state);
  const restored = new Model(repo.load().state);
  assert.equal(restored.areaResume(area.id).lesson.id, last.id);
  restored.setCompletion(last.id, true);
  assert.equal(restored.areaResume(area.id).lesson.id, last.id);
  restored.archive(last.id);
  assert.equal(restored.areaResume(area.id).lesson.id, first.id);
  restored.archive(discipline.id);
  assert.equal(restored.areaResume(area.id), null);
  assert.equal(restored.recordLessonVisit(last.id), false);
  assert.equal(restored.recordLessonVisit(area.id), false);
});

test('resume handles empty areas, completed lessons without visits and invalid timestamps', () => {
  const model = new Model(seed);
  const area = model.create('area', '', { name: 'Vazia' });
  assert.equal(model.areaResume(area.id), null);
  const topic = model.create('topic', area.id, { name: 'Disciplina' });
  const lesson = model.create('lesson', topic.id, { name: 'Aula' });
  lesson.lastAccessedAt = 'invalid';
  assert.equal(model.areaResume(area.id).visited, false);
  model.setCompletion(lesson.id, true);
  assert.equal(model.areaResume(area.id), null);
});
