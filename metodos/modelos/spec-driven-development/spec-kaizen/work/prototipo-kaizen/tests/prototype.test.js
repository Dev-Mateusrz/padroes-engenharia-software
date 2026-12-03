import test from 'node:test';
import assert from 'node:assert/strict';
import { Model } from '../src/domain/model.js';
import { seed } from '../src/data/seed.js';
import { createRepository, STORAGE_KEY } from '../src/app/storage.js';
import { resolveRoute } from '../src/app/routes.js';

function memoryStorage() {
  const data = new Map();
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
  };
}

test('creating, editing, persisting and removing an area preserves other areas and the seed', () => {
  const originalSeed = JSON.stringify(seed);
  const model = new Model(seed);
  const originalAreas = structuredClone(model.state.areas);
  const area = model.create('area', '', {
    name: 'Laboratório',
    description: 'Ideias',
    color: 'blue',
  });
  const topic = model.create('topic', area.id, { name: 'Experimento' });
  const lesson = model.create('lesson', topic.id, { name: 'Primeiro passo' });
  model.state.projects.push({
    id: 'project-test',
    parent: topic.id,
    name: 'Projeto',
  });
  model.setCompletion(lesson.id, true);
  assert.equal(model.stats(area.id).percent, 100);
  model.edit(area.id, { name: 'Laboratório revisado' });
  const storage = memoryStorage();
  const repository = createRepository(() => storage);
  assert.equal(repository.save(model.state), true);
  const restored = new Model(repository.load().state);
  assert.equal(restored.get(area.id).name, 'Laboratório revisado');
  const snapshot = structuredClone(restored.state);
  restored.removeArea(area.id);
  assert.deepEqual(restored.state.areas, originalAreas);
  assert.equal(restored.get(topic.id), undefined);
  assert.equal(restored.get(lesson.id), undefined);
  assert.equal(
    restored.state.projects.some((x) => x.id === 'project-test'),
    false,
  );
  assert.equal(
    restored.state.events.some((x) => x.target === lesson.id),
    false,
  );
  restored.state = snapshot;
  assert.equal(restored.get(lesson.id).done, true);
  assert.equal(JSON.stringify(seed), originalSeed);
});

test('prototype storage is isolated from the exported reference', () => {
  const storage = memoryStorage();
  storage.setItem('kaizen-v11-study', JSON.stringify(seed));
  const repository = createRepository(() => storage);
  assert.equal(repository.load().state, null);
  repository.save(new Model(seed).state);
  assert.ok(storage.getItem(STORAGE_KEY));
  assert.equal(storage.getItem('kaizen-v11-study'), JSON.stringify(seed));
});

test('invalid JSON, incomplete data and cyclic parents fall back to the examples', () => {
  const storage = memoryStorage();
  const repository = createRepository(() => storage);
  for (const raw of [
    '{broken',
    '{"version":2}',
    JSON.stringify({ ...seed, areas: [null] }),
  ]) {
    storage.setItem(STORAGE_KEY, raw);
    assert.equal(repository.load().state, null);
  }
  const model = new Model(seed);
  const area = model.create('area', '', { name: 'Área' });
  const first = model.create('topic', area.id, { name: 'A' });
  const second = model.create('topic', first.id, { name: 'B' });
  first.parent = second.id;
  storage.setItem(STORAGE_KEY, JSON.stringify(model.state));
  assert.equal(repository.load().state, null);
});

test('blocked storage and exhausted quota are reported without crashing the session', () => {
  const blocked = createRepository(() => {
    throw new Error('Blocked');
  });
  assert.deepEqual(blocked.load(), { state: null, available: false });
  assert.equal(blocked.save(seed), false);
  const quota = createRepository(() => ({
    getItem: () => null,
    setItem: () => {
      throw new Error('Quota');
    },
  }));
  assert.equal(quota.load().available, true);
  assert.equal(quota.save(seed), false);
});

test('navigation accepts known routes and safely handles malformed links', () => {
  assert.deepEqual(resolveRoute('#/areas'), { type: 'areas' });
  assert.deepEqual(resolveRoute('#/area/a%20b'), { type: 'area', id: 'a b' });
  assert.deepEqual(resolveRoute('#/topic/t1'), { type: 'topic', id: 't1' });
  assert.deepEqual(resolveRoute('#/lesson/l1'), { type: 'lesson', id: 'l1' });
  for (const hash of [
    '',
    '#/unknown/x',
    '#/area',
    '#/area/%E0%A4%A',
    '#/area/a/extra',
  ]) {
    assert.deepEqual(resolveRoute(hash), { type: 'areas' });
  }
});
