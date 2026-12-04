import { createAreaViews } from '../areas/components/area-views.js';
import { createTopicCard } from '../temas/components/topic-card.js';
import { createContentDetails } from '../previas/content-details.js';
import { createContentPreviews } from '../previas/content-previews.js';
import { createContentEditors } from '../formularios/content-editors.js';

export function createContentViews(ctx) {
  const areaViews = createAreaViews(ctx);
  const context = { ...ctx, areaViews };
  return {
    card: createTopicCard(context),
    detailContent: createContentDetails(context),
    ...createContentEditors(context),
    ...createContentPreviews(context),
    areaTable: areaViews.table,
    coverField: areaViews.coverField,
  };
}
