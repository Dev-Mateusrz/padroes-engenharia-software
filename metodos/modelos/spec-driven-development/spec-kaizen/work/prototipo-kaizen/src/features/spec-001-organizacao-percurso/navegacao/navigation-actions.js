export function createNavigationActions(ctx) {
  const { $, ui, render } = ctx;
  const sidebarToggle = ({ action }) => {
    if (matchMedia('(max-width:800px)').matches) ui.mobile = !ui.mobile;
    else ui.collapsed = !ui.collapsed;
    render();
    $('[data-action=sidebar-toggle]')?.focus();
  };
  return { 'sidebar-toggle': sidebarToggle };
}
