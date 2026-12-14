import { Model } from '../model/percurso.js';
import { seed } from '../catalogo/seed.js';
import { createShell } from '../navegacao/navigation.js';
import { createPageParts } from '../components/page-parts.js';
import { createAreaPages } from '../areas/screens/area-pages.js';
import { createTopicPages } from '../temas/screens/topic-pages.js';
import { createContentViews } from '../components/content-views.js';
import { createStudyViews } from '../aulas/screens/study-views.js';
import { esc } from '@/utils/html.js';
import { icon } from '@/components/ui/icons.js';
import { button, iconButton } from '@/components/ui/buttons.js';
export function fixture() {
  const model = new Model(seed);
  const area = model.create('area', '', {
    name: 'Área <nova>',
    description: 'Ideias & práticas',
  });
  const topic = model.create('topic', area.id, { name: 'Disciplina' });
  const lesson = model.create('lesson', topic.id, { name: 'Aula' });
  const state = { route: { type: 'area', id: area.id } };
  const ui = { tab: {}, mobile: false };
  const ctx = {
    model,
    state,
    ui,
    esc,
    icon,
    button,
    iconButton,
    href: ({ kind, id, parent }) =>
      kind === 'lesson' ? `#/topic/${parent}` : `#/${kind}/${id}`,
    badge: (value) => `<span>${esc(value)}</span>`,
    labelFor: (item) =>
      ({ area: 'Área', topic: 'Disciplina', lesson: 'Aula' })[item.kind],
    date: (value) => value || '—',
    display: () => ({
      summary: true,
      progress: true,
      source: true,
      path: false,
    }),
    filters: () => ({ query: '', level: '', completion: '' }),
  };
  ctx.shell = createShell(ctx);
  ctx.views = createContentViews(ctx);
  ctx.studies = createStudyViews(ctx);
  Object.assign(ctx, createPageParts(ctx));
  const topics = createTopicPages(ctx);
  return {
    model,
    area,
    topic,
    lesson,
    ctx,
    topics,
    areas: createAreaPages({ ...ctx, ...topics }),
  };
}
