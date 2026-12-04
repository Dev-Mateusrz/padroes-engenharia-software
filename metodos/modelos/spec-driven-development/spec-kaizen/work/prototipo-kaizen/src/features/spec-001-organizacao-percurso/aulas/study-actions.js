export function createStudyActions(ctx) {
  const { applyStudyCompletion } = ctx;
  const studyComplete = ({ id, item }) => {
    applyStudyCompletion(id, !item.done);
  };
  return { 'study-complete': studyComplete };
}
