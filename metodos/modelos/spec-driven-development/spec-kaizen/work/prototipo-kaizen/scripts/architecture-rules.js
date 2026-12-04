import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

export const sourceRoot = path.resolve(
  fileURLToPath(new URL('../src', import.meta.url)),
);
export const dependencyGraph = new Map();
const relative = (file) =>
  path.relative(sourceRoot, file).split(path.sep).join('/');
const feature = (file) =>
  relative(file).match(/^features\/([^/]+)(?:\/|$)/)?.[1];
const isSource = (file) =>
  !relative(file).startsWith('../') && !path.isAbsolute(relative(file));

export function resolveDependency(file, specifier) {
  const target = specifier.startsWith('@/')
    ? path.resolve(sourceRoot, specifier.slice(2))
    : specifier.startsWith('.')
      ? path.resolve(path.dirname(file), specifier)
      : null;
  if (!target) return null;
  if (fs.existsSync(target) && fs.statSync(target).isFile()) return target;
  for (const candidate of [target + '.js', path.join(target, 'index.js')])
    if (fs.existsSync(candidate)) return candidate;
  return target;
}

export function boundaryViolation(file, target, specifier) {
  if (!isSource(file)) return null;
  if (!isSource(target))
    return 'Módulos da aplicação devem permanecer dentro de src/.';
  const originFeature = feature(file),
    targetFeature = feature(target);
  const origin = relative(file),
    destination = relative(target);
  if (originFeature) {
    if (targetFeature && targetFeature !== originFeature)
      return 'Uma funcionalidade não pode importar outra funcionalidade.';
    if (destination.startsWith('app/'))
      return 'Uma funcionalidade não pode importar app/; receba a composição por parâmetro.';
    if (targetFeature === originFeature && specifier.startsWith('@/'))
      return 'Use caminhos relativos para módulos internos da própria funcionalidade.';
    if (!targetFeature && !specifier.startsWith('@/'))
      return 'Use @/ para recursos compartilhados consumidos pela funcionalidade.';
  } else if (
    !origin.startsWith('app/') &&
    origin !== 'main.js' &&
    destination.startsWith('app/')
  ) {
    return 'Recursos compartilhados não podem depender da composição app/.';
  } else if (targetFeature) {
    if (!origin.startsWith('app/'))
      return 'Recursos compartilhados não podem importar funcionalidades.';
    if (destination !== `features/${targetFeature}/index.js`)
      return 'A aplicação só pode importar a entrada pública index.js da funcionalidade.';
  }
  return null;
}

export function findCycles(graph) {
  const completed = new Set(),
    active = new Set(),
    trail = [],
    cycles = [];
  function visit(node) {
    if (active.has(node)) {
      cycles.push([...trail.slice(trail.indexOf(node)), node]);
      return;
    }
    if (completed.has(node)) return;
    active.add(node);
    trail.push(node);
    for (const child of graph.get(node) || [])
      if (graph.has(child)) visit(child);
    trail.pop();
    active.delete(node);
    completed.add(node);
  }
  for (const node of graph.keys()) visit(node);
  return cycles;
}

export const architectureRule = {
  meta: {
    type: 'problem',
    schema: [],
    messages: {
      boundary: '{{reason}}',
      missing: 'Importação local inexistente: {{specifier}}',
      dynamic:
        'Importações dinâmicas devem ter um caminho literal verificável.',
      server:
        'Um módulo de cliente não pode importar código exclusivo de servidor.',
      wildcard: 'Exponha exportações nomeadas explícitas; não use export *.',
    },
  },
  create(context) {
    const file = path.resolve(context.filename);
    if (!isSource(file)) return {};
    dependencyGraph.set(file, new Set());
    const client =
      !relative(file).startsWith('testing/') && !file.endsWith('.test.js');
    function inspect(node, source) {
      if (!source || typeof source.value !== 'string') {
        context.report({ node, messageId: 'dynamic' });
        return;
      }
      const specifier = source.value;
      if (client && specifier.startsWith('node:'))
        context.report({ node, messageId: 'server' });
      const target = resolveDependency(file, specifier);
      if (!target) return;
      if (
        client &&
        (/\.server\.[cm]?[jt]sx?$/.test(target) ||
          relative(target).split('/').includes('server') ||
          target.endsWith('.test.js') ||
          relative(target).split('/').includes('testing'))
      )
        context.report({ node, messageId: 'server' });
      const reason = boundaryViolation(file, target, specifier);
      if (reason)
        context.report({ node, messageId: 'boundary', data: { reason } });
      if (!fs.existsSync(target))
        context.report({ node, messageId: 'missing', data: { specifier } });
      if (target.endsWith('.js')) dependencyGraph.get(file).add(target);
    }
    return {
      ImportDeclaration(node) {
        inspect(node, node.source);
      },
      ExportNamedDeclaration(node) {
        if (node.source) inspect(node, node.source);
      },
      ExportAllDeclaration(node) {
        context.report({ node, messageId: 'wildcard' });
        inspect(node, node.source);
      },
      ImportExpression(node) {
        inspect(node, node.source);
      },
    };
  },
};
