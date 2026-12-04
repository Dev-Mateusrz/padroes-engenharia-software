export function createFormActions(ctx) {
  const { $, state, views, updateDraft, showModal, closeModal } = ctx;
  const addMaterial = () => {
    $('#material-rows').insertAdjacentHTML(
      'beforeend',
      views.linkRow({}, $('#material-rows').children.length),
    );
    $('#materials-empty').hidden = true;
    $('#material-rows').lastElementChild.querySelector('input')?.focus();
    state.modalState.dirty = true;
    updateDraft();
  };
  const removeMaterial = ({ target }) => {
    target.closest('[data-material-row]').remove();
    $('#materials-empty').hidden = $('#material-rows').children.length > 0;
    state.modalState.dirty = true;
    updateDraft();
  };
  const newArea = ({ id }) => showModal('create', '', 'area');
  const newTopic = ({ id }) => showModal('create', '', 'topic', id);
  const newLesson = ({ id }) => showModal('create', '', 'lesson', id);
  const edit = ({ id }) => showModal('edit', id);
  const handleCloseModal = () => closeModal();
  const keepEditing = () => $('#discard').close();
  const discardEdits = () => {
    $('#discard').close();
    closeModal(true);
  };
  const modalEdit = ({ id }) => {
    closeModal(true);
    showModal('edit', id);
  };
  return {
    'add-material': addMaterial,
    'remove-material': removeMaterial,
    'new-area': newArea,
    'new-topic': newTopic,
    'new-lesson': newLesson,
    edit: edit,
    'close-modal': handleCloseModal,
    'keep-editing': keepEditing,
    'discard-edits': discardEdits,
    'modal-edit': modalEdit,
  };
}
