import { importAreaCover } from './import-cover.js';
export function createCoverController(ctx) {
  const { $, state, views, updateDraft } = ctx;
  async function readCover(input) {
    const file = input.files?.[0];
    const session = state.modalState;
    const form = input.closest('form');
    if (!file || !session || session.coverPending) return;
    session.coverPending = true;
    form.querySelector('.area-cover-error').textContent = '';
    form.querySelector('.area-cover-feedback').textContent =
      'Preparando imagem…';
    form.querySelector('button[type=submit]').disabled = true;
    form
      .querySelectorAll(
        '[data-action=import-area-cover],[data-action=remove-area-cover]',
      )
      .forEach((button) => (button.disabled = true));
    try {
      const cover = await importAreaCover(file);
      if (state.modalState !== session || !form.isConnected) return;
      $('#area-cover-field').innerHTML = views.coverField(cover);
      session.dirty = true;
      updateDraft();
      form.querySelector('.area-cover-feedback').textContent =
        'Imagem pronta. Salve para aplicar à área.';
    } catch (error) {
      if (state.modalState === session && form.isConnected) {
        form.querySelector('.area-cover-error').textContent = error.message;
        form.querySelector('.area-cover-feedback').textContent = '';
      }
    } finally {
      session.coverPending = false;
      if (state.modalState === session && form.isConnected) {
        input.value = '';
        form.querySelector('button[type=submit]').disabled = false;
        form
          .querySelectorAll(
            '[data-action=import-area-cover],[data-action=remove-area-cover]',
          )
          .forEach((button) => (button.disabled = false));
      }
    }
  }
  return { readCover };
}
