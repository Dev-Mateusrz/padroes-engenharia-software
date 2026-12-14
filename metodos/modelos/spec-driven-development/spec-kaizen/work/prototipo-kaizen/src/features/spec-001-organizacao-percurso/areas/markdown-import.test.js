import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parseRoadmap, importRoadmap } from './markdown-import.js';
import { Model } from '../model/percurso.js';

test('imports the supplied roadmap with 14 themes and 169 lessons', () => {
  const text = readFileSync(
    new URL('../../../../docs/modelo-roadmap.md', import.meta.url),
    'utf8',
  );
  const draft = parseRoadmap(text);
  assert.equal(draft.topics.length, 14);
  assert.equal(draft.lessons.length, 169);
  assert.equal(draft.topics[0].level, 'Básico');
  assert.equal(draft.topics[9].level, 'Avançado');
});

test('headings and dotted numbering preserve nested topics and order', () => {
  const draft = parseRoadmap(
    '# Web\n## HTML [Base]\n- [ ] Semântica\n### Forms\n- [x] Inputs\n## CSS\n[ ] Grid',
  );
  assert.equal(draft.name, 'Web');
  assert.deepEqual(
    draft.topics.map((x) => x.parent),
    [null, 0, null],
  );
  assert.deepEqual(
    draft.lessons.map((x) => x.parent),
    [0, 1, 2],
  );
  assert.equal(draft.lessons[1].done, true);
  assert.deepEqual(
    parseRoadmap('1. Web\n1.1. HTML\n[ ] Aula').topics.map((x) => x.parent),
    [null, 0],
  );
});

test('invalid structure reports errors instead of silently dropping content', () => {
  for (const text of [
    '[ ] Aula',
    '1. Tema\nTexto ignorado',
    '### Salto\n[ ] Aula',
    '1.1. Sem pai\n[ ] Aula',
    '1. Tema [Outro]\n[ ] Aula',
    '1. Tema',
  ]) {
    assert.throws(() => parseRoadmap(text));
  }
});

test('import preserves existing data and optionally imports explicit completion', () => {
  const model = new Model({
    areas: [],
    topics: [],
    lessons: [],
    projects: [],
    events: [],
  });
  const existing = model.create('area', '', { name: 'Existente' });
  const draft = parseRoadmap('1. Tema\n[x] Aula');
  const first = importRoadmap(model, draft, 'Nova');
  assert.equal(model.get(existing.id).name, 'Existente');
  assert.equal(model.scope(first.id)[0].done, false);
  const second = importRoadmap(model, draft, 'Outra', true);
  assert.equal(model.scope(second.id)[0].done, true);
  const before = JSON.stringify(model.state);
  assert.throws(() => importRoadmap(model, draft, ' '));
  assert.equal(JSON.stringify(model.state), before);
});
