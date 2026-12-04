export function createMoveActions(ctx) {
  const { showModal } = ctx;
  const move = ({ action, id }) => showModal(action, id);
  return { move: move };
}
