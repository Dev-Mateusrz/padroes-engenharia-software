import { createPercursoFeature } from '../features/spec-001-organizacao-percurso/index.js';
import { resolveRoute } from './routes.js';
import { renderWorkspace } from './layouts/workspace.js';

export function createApp() {
  createPercursoFeature({ resolveRoute, renderWorkspace });
}
