export function createAreaActions(ctx) {
  const { $, state, views, updateDraft, showModal } = ctx;
  const importAreaCover = () => {
    $('#area-cover-file').click();
  };
  const removeAreaCover = ({ action }) => {
    $('#area-cover-field').innerHTML = views.coverField('');
    state.modalState.dirty = true;
    updateDraft();
    $('[data-action=import-area-cover]')?.focus();
  };
  const editorDeleteArea = ({ id }) => {
    showModal('delete-area', id);
  };
  return {
    'import-area-cover': importAreaCover,
    'remove-area-cover': removeAreaCover,
    'editor-delete-area': editorDeleteArea,
  };
}
