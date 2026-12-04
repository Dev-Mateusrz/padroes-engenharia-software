import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveRoute } from './routes.js';

test('area collection routes support refresh and fall back safely for unknown sections', () => {
  assert.deepEqual(resolveRoute('#/areas/archived'), {
    type: 'areas',
    section: 'archived',
  });
  assert.deepEqual(resolveRoute('#/areas/trash'), {
    type: 'areas',
    section: 'trash',
  });
  assert.deepEqual(resolveRoute('#/areas/unknown'), { type: 'areas' });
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
