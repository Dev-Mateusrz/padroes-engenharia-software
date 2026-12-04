export function createUndoActions(ctx) {
  const { model, state, href, navigate, render, persist, toast } = ctx;
  const undo = ({ id }) => {
    if (!state.undo) return;
    model.state = JSON.parse(state.undo);
    state.undo = null;
    persist();
    if (
      ['area', 'topic', 'lesson'].includes(state.route.type) &&
      !model.active(state.route.id)
    ) {
      const first = model.state.areas.find((x) => model.active(x.id));
      navigate(first ? href(first) : '#/areas');
    } else render();
    toast('Última alteração desfeita.');
  };
  return { undo: undo };
}
