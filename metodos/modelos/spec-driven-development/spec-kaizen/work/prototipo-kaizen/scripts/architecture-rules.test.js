import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { Linter } from 'eslint';
import {
  architectureRule,
  sourceRoot,
  findCycles,
} from './architecture-rules.js';

function lint(source, file) {
  return new Linter().verify(
    source,
    [
      {
        files: ['**/*.js'],
        plugins: { architecture: { rules: { boundaries: architectureRule } } },
        rules: { 'architecture/boundaries': 'error' },
      },
    ],
    { filename: path.join(sourceRoot, file) },
  );
}
const root = 'features/spec-001-organizacao-percurso/';
const cases = [
  [
    'cross-feature alias',
    "import {x} from '@/features/other/index.js';",
    root + 'areas/invalid.js',
    'boundary',
  ],
  [
    'cross-feature relative path',
    "import {x} from '../../other/index.js';",
    root + 'areas/invalid.js',
    'boundary',
  ],
  [
    'shared to feature',
    "import {x} from '@/features/spec-001-organizacao-percurso/index.js';",
    'utils/invalid.js',
    'boundary',
  ],
  [
    'feature to app',
    "import {x} from '@/app/routes.js';",
    root + 'areas/invalid.js',
    'boundary',
  ],
  [
    'shared to app',
    "import {x} from '@/app/routes.js';",
    'utils/invalid.js',
    'boundary',
  ],
  [
    'self alias instead of internal relative import',
    "import {x} from '@/features/spec-001-organizacao-percurso/model/percurso.js';",
    root + 'areas/invalid.js',
    'boundary',
  ],
  [
    'app to private feature module by alias',
    "import {x} from '@/features/spec-001-organizacao-percurso/model/percurso.js';",
    'app/invalid.js',
    'boundary',
  ],
  [
    'app to private feature module by relative path',
    "import {x} from '../features/spec-001-organizacao-percurso/model/percurso.js';",
    'app/invalid.js',
    'boundary',
  ],
  [
    'reexport of another feature',
    "export {x} from '@/features/other/index.js';",
    root + 'index.js',
    'boundary',
  ],
  [
    'dynamic import of another feature',
    "import('@/features/other/index.js');",
    root + 'index.js',
    'boundary',
  ],
  [
    'nonliteral dynamic import',
    'import(destination);',
    root + 'index.js',
    'dynamic',
  ],
  [
    'wildcard public export',
    "export * from './model/percurso.js';",
    root + 'index.js',
    'wildcard',
  ],
  [
    'server builtin in browser',
    "import fs from 'node:fs';",
    root + 'index.js',
    'server',
  ],
  [
    'server file in browser',
    "import {x} from '@/lib/secret.server.js';",
    root + 'index.js',
    'server',
  ],
  [
    'client importing test utilities',
    "import {x} from '@/testing/register-alias.js';",
    root + 'index.js',
    'server',
  ],
];
for (const [label, code, file, messageId] of cases)
  test('architecture lint rejects ' + label, () =>
    assert.ok(
      lint(code, file).some((message) => message.messageId === messageId),
      label,
    ),
  );

test('architecture lint permits app public entry, relative internal imports and shared aliases', () => {
  for (const [code, file] of [
    [
      "import {createPercursoFeature} from '@/features/spec-001-organizacao-percurso/index.js';",
      'app/valid.js',
    ],
    ["import {Model} from '../model/percurso.js';", root + 'areas/valid.js'],
    ["import {esc} from '@/utils/html.js';", root + 'areas/valid.js'],
  ])
    assert.deepEqual(lint(code, file), []);
});

test('dependency graph detects cycles and accepts an acyclic composition', () => {
  assert.deepEqual(
    findCycles(
      new Map([
        ['app', ['feature']],
        ['feature', ['ui']],
        ['ui', []],
      ]),
    ),
    [],
  );
  assert.deepEqual(
    findCycles(
      new Map([
        ['a', ['b']],
        ['b', ['c']],
        ['c', ['a']],
      ]),
    ),
    [['a', 'b', 'c', 'a']],
  );
  assert.deepEqual(findCycles(new Map([['a', ['a']]])), [['a', 'a']]);
});
