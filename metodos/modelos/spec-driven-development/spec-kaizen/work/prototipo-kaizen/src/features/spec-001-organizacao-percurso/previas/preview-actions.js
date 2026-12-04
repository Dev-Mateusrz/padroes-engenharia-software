export function createPreviewActions(ctx) {
  const { showModal } = ctx;
  const preview = ({ id }) => {
    showModal('preview', id);
  };
  return { preview: preview, 'preview-child': preview };
}
