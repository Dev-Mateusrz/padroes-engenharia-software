import { ESLint } from 'eslint';
import { dependencyGraph, findCycles } from './architecture-rules.js';

dependencyGraph.clear();
const eslint = new ESLint();
const results = await eslint.lintFiles(['.']);
const formatter = await eslint.loadFormatter('stylish');
const output = formatter.format(results);
if (output) console.log(output);
const cycles = findCycles(dependencyGraph);
for (const cycle of cycles)
  console.error('Dependência circular: ' + cycle.join(' -> '));
if (results.some((result) => result.errorCount > 0) || cycles.length)
  process.exitCode = 1;
else
  console.log(
    `Lint e fronteiras arquiteturais válidos (${dependencyGraph.size} módulos, sem ciclos).`,
  );
