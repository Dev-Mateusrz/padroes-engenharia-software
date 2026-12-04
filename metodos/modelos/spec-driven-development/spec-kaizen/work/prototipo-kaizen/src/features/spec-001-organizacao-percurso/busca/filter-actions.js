export function createFilterActions(ctx) {
  const { $, state, ui, preferences, filters, render } = ctx;
  const areaView = ({ action, id }) => {
    ui.areaView = id === 'table' ? 'table' : 'grid';
    preferences.saveAreaView(ui.areaView);
    render();
    $(`[data-action=area-view][data-id="${ui.areaView}"]`)?.focus();
  };
  const clearFilter = ({ id }) => {
    filters()[id] = '';
    render();
  };
  const clearFilters = () => {
    Object.assign(filters(), { query: '', level: '', completion: '' });
    render();
  };
  const tab = ({ action, id }) => {
    ui.tab[state.route.id] = action.slice(4);
    Object.assign(filters(), { query: '', level: '' });
    render();
    $(`[data-action="${action}"]`)?.focus();
  };
  return {
    'area-view': areaView,
    'clear-filter': clearFilter,
    'clear-filters': clearFilters,
    tab: tab,
  };
}
