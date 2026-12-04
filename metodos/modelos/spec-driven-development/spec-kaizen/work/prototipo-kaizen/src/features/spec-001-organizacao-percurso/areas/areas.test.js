import test from 'node:test';
import assert from 'node:assert/strict';
import { Model } from '../model/percurso.js';
import { seed } from '../catalogo/seed.js';
import { createRepository } from '../persistencia/percurso-repository.js';
import { createPreferences } from '../busca/view-preferences.js';
import { areaCover, MAX_COVER_LENGTH } from './model/area-cover.js';
import { importAreaCover } from './import-cover.js';

const cover = 'data:image/webp;base64,YWJj';

test('priority defaults to medium and each supported value survives saving and restoration', () => {
  const model = new Model(seed);
  assert.equal(model.get('web').priority, 'Média');
  assert.equal(seed.areas[0].priority, undefined);
  const area = model.create('area', '', { name: 'Prioridades' });
  assert.equal(area.priority, 'Média');
  let raw = null;
  const repository = createRepository(() => ({
    getItem: () => raw,
    setItem: (_, value) => (raw = value),
  }));
  for (const priority of ['Baixa', 'Média', 'Alta', 'Muito Alta']) {
    model.edit(area.id, { name: 'Prioridades', priority });
    repository.save(model.state);
    assert.equal(
      new Model(repository.load().state).get(area.id).priority,
      priority,
    );
  }
  model.archive(area.id);
  model.trashArea(area.id);
  model.restoreArea(area.id);
  model.restoreArea(area.id);
  assert.equal(model.get(area.id).priority, 'Muito Alta');
  for (const priority of ['Urgente', '', '<script>'])
    assert.throws(
      () => model.edit(area.id, { name: 'Não aplicar', priority }),
      /prioridade válida/,
    );
  assert.equal(model.get(area.id).name, 'Prioridades');
});

test('an area cover can be saved, restored and removed without changing other data', () => {
  const model = new Model(seed);
  const area = model.create('area', '', {
    name: 'Capa',
    description: 'Descrição',
    coverImage: cover,
  });
  const data = new Map();
  const repository = createRepository(() => ({
    setItem: (key, value) => data.set(key, value),
    getItem: (key) => data.get(key) || null,
  }));
  assert.equal(repository.save(model.state), true);
  const restored = new Model(repository.load().state);
  assert.equal(restored.get(area.id).coverImage, cover);
  restored.edit(area.id, {
    name: 'Título novo',
    description: 'Descrição nova',
    coverImage: '',
  });
  assert.equal(restored.get(area.id).coverImage, '');
  assert.equal(restored.get(area.id).description, 'Descrição nova');
  assert.equal(restored.state.lessons.length, seed.lessons.length);
  assert.throws(
    () =>
      model.edit(area.id, { name: 'Capa', coverImage: 'javascript:alert(1)' }),
    /imagem/,
  );
});

test('cover inputs reject remote URLs, SVG, malformed encodings and excessive data', async () => {
  assert.equal(areaCover(cover), cover);
  for (const value of [
    'https://example.com/image.png',
    'data:image/svg+xml;base64,YWJj',
    'data:image/png;base64,abc" onerror="x',
    'data:image/webp;base64,' + 'a'.repeat(MAX_COVER_LENGTH),
  ])
    assert.equal(areaCover(value), '');
  await assert.rejects(
    importAreaCover({ type: 'image/svg+xml', size: 50 }),
    /JPG, PNG ou WebP/,
  );
  await assert.rejects(
    importAreaCover({ type: 'image/png', size: 9 * 1024 * 1024 }),
    /8 MB/,
  );
});

test('area view preferences persist and fall back to blocks when storage is unavailable', () => {
  let stored = null;
  const preferences = createPreferences(() => ({
    getItem: () => stored,
    setItem: (_, value) => (stored = value),
  }));
  assert.equal(preferences.loadAreaView(), 'grid');
  preferences.saveAreaView('table');
  assert.equal(preferences.loadAreaView(), 'table');
  preferences.saveAreaView('grid');
  assert.equal(preferences.loadAreaView(), 'grid');
  stored = '{broken';
  assert.equal(preferences.loadAreaView(), 'grid');
  const blocked = createPreferences(() => {
    throw new Error('Blocked');
  });
  assert.equal(blocked.loadAreaView(), 'grid');
  assert.doesNotThrow(() => blocked.saveAreaView('table'));
});
