export function renderWorkspace({
  ui,
  sidebar,
  breadcrumbs,
  content,
  storageFailed,
  toggle,
}) {
  return `<div class="app-shell ${ui.collapsed ? 'sidebar-collapsed' : ''}">${ui.mobile ? '<div class="sidebar-backdrop" data-action="sidebar-toggle"></div>' : ''}${sidebar}<div class="workspace-main"><header class="topbar"><div class="row" style="flex-wrap:nowrap;min-width:0">${toggle}<nav class="breadcrumb" aria-label="Caminho de navegação">${breadcrumbs}</nav></div><div class="top-actions"><div class="avatar" aria-label="Espaço de Mateus Rodrigues">MR</div></div></header><main class="content" id="content">${content}${storageFailed ? '<p class="storage-notice">Armazenamento indisponível. As alterações desta prévia estão mantidas apenas na sessão atual.</p>' : ''}</main></div></div>`;
}
