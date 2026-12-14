export function createFormActions(ctx) {
  const { $, showModal, closeModal } = ctx;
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
