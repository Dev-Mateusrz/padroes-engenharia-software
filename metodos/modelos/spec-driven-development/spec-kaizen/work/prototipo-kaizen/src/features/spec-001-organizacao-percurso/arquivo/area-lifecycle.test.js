import test from 'node:test';
import assert from 'node:assert/strict';
import { Model } from '../model/percurso.js';
import { seed } from '../catalogo/seed.js';
import { createRepository } from '../persistencia/percurso-repository.js';

function fixture() {
  const model = new Model(seed);
  const area = model.create('area', '', {
    name: 'Área de teste',
    coverImage: 'data:image/webp;base64,YWJj',
  });
  const topic = model.create('topic', area.id, { name: 'Disciplina' });
  const lesson = model.create('lesson', topic.id, { name: 'Aula' });
  model.setCompletion(lesson.id, true);
  const hidden = model.create('topic', area.id, {
    name: 'Subárvore arquivada',
  });
  model.archive(hidden.id);
  model.state.projects.push({
    id: 'test-project',
    parent: topic.id,
    name: 'Projeto',
  });
  return { model, area, topic, lesson, hidden };
}

test('archive and restore an area preserve its subtree, progress, cover and other areas', () => {
  const { model, area, topic, lesson, hidden } = fixture();
  const stats = model.stats(area.id);
  const originalWeb = JSON.stringify(model.get('web'));
  model.archive(area.id);
  assert.equal(model.areaSection(area.id), 'archived');
  assert.ok(model.areaList('archived').some((x) => x.id === area.id));
  assert.ok(!model.areaList('active').some((x) => x.id === area.id));
  assert.equal(model.active(lesson.id), false);
  assert.deepEqual(model.stats(area.id), stats);
  assert.throws(
    () => model.edit(topic.id, { name: 'Mudança indevida' }),
    /Restaure/,
  );
  assert.throws(() => model.setCompletion(lesson.id, false), /ativa/);
  assert.throws(() => model.restore(hidden.id), /Restaure primeiro/);
  model.restoreArea(area.id);
  assert.equal(model.areaSection(area.id), 'active');
  assert.equal(model.active(topic.id), true);
  assert.equal(model.active(hidden.id), false);
  assert.equal(model.get(lesson.id).done, true);
  assert.equal(model.get(area.id).coverImage, 'data:image/webp;base64,YWJj');
  assert.equal(JSON.stringify(model.get('web')), originalWeb);
});

test('trash retains all records and restores an area to its previous section after persistence', () => {
  for (const archived of [false, true]) {
    const { model, area, lesson, hidden } = fixture();
    if (archived) model.archive(area.id);
    model.trashArea(area.id);
    assert.equal(model.areaSection(area.id), 'trash');
    assert.equal(model.areaList('archived').length, 0);
    assert.ok(model.get(lesson.id));
    assert.equal(model.active(lesson.id), false);
    assert.equal(model.stats(area.id).percent, 100);
    assert.throws(() => model.restore(hidden.id), /Restaure primeiro/);
    assert.equal(model.search('Área de teste').length, 0);
    let saved;
    const repository = createRepository(() => ({
      setItem: (_, value) => (saved = value),
      getItem: () => saved,
    }));
    repository.save(model.state);
    const restored = new Model(repository.load().state);
    restored.restoreArea(area.id);
    assert.equal(
      restored.areaSection(area.id),
      archived ? 'archived' : 'active',
    );
    assert.equal(restored.get(lesson.id).done, true);
    assert.equal(restored.get(hidden.id).archived, true);
    if (archived) restored.restoreArea(area.id);
    assert.equal(restored.active(lesson.id), true);
  }
});

test('permanent deletion is restricted to trash and removes only the chosen area subtree', () => {
  const { model, area, topic, lesson, hidden } = fixture();
  const originalAreas = model.state.areas.filter((x) => x.id !== area.id);
  assert.throws(() => model.purgeArea(area.id), /lixeira/);
  model.archive(area.id);
  assert.throws(() => model.purgeArea(area.id), /lixeira/);
  model.trashArea(area.id);
  assert.throws(() => model.trashArea(area.id), /lixeira/);
  model.purgeArea(area.id);
  assert.deepEqual(model.state.areas, originalAreas);
  for (const id of [area.id, topic.id, lesson.id, hidden.id])
    assert.equal(model.get(id), undefined);
  assert.equal(
    model.state.projects.some((x) => x.id === 'test-project'),
    false,
  );
  assert.equal(
    model.state.events.some((x) =>
      [area.id, lesson.id, hidden.id].includes(x.target),
    ),
    false,
  );
});
