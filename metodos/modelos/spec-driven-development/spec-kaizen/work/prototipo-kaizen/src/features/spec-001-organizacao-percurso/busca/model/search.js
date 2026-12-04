import { normalize } from '@/utils/normalize-text.js';

export function filter(model, rows, filters = {}) {
  return rows.filter(
    (x) =>
      (!filters.query ||
        normalize(x.name + ' ' + model.path(x.id)).includes(
          normalize(filters.query),
        )) &&
      (!filters.level || x.level === filters.level) &&
      (!filters.kind || x.kind === filters.kind) &&
      (!filters.area || model.area(x.id)?.id === filters.area) &&
      (!filters.status || model.stats(x.id).status === filters.status),
  );
}

export function search(model, query) {
  return model
    .filter(
      model.all().filter((x) => model.active(x.id)),
      { query },
    )
    .slice(0, 60);
}
