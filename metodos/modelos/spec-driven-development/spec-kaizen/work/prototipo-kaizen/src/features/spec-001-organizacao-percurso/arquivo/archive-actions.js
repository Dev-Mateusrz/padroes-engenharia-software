export function createArchiveActions(ctx) {
  const { model, state, commit, navigate, focusHeading, toast, showModal } =
    ctx;
  const archiveArea = ({ action, id, item }) => {
    try {
      commit(
        () =>
          action === 'archive-area' ? model.archive(id) : model.restoreArea(id),
        action === 'archive-area'
          ? 'Área arquivada.'
          : item.deletedAt && item.archived
            ? 'Área restaurada em Arquivados.'
            : 'Área restaurada em Áreas.',
      );
      if (state.route.type !== 'areas') {
        const section = model.areaSection(id);
        navigate(section === 'active' ? '#/areas' : '#/areas/' + section);
      } else focusHeading();
    } catch (error) {
      toast(error.message);
    }
  };
  const purgeArea = ({ id }) => {
    showModal('purge-area', id);
  };
  const deleteArea = ({ id }) => showModal('delete-area', id);
  return {
    'archive-area': archiveArea,
    'restore-area': archiveArea,
    'purge-area': purgeArea,
    'delete-area': deleteArea,
  };
}
