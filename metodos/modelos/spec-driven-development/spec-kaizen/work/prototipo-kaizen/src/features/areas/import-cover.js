import { areaCover } from '../../domain/area-cover.js';

export async function importAreaCover(file) {
  if (!file || !['image/jpeg', 'image/png', 'image/webp'].includes(file.type))
    throw new Error('Selecione uma imagem JPG, PNG ou WebP.');
  if (file.size > 8 * 1024 * 1024)
    throw new Error('A imagem deve ter até 8 MB.');
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const scale = Math.min(
      1,
      1200 / image.naturalWidth,
      1200 / image.naturalHeight,
    );
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
    const cover = areaCover(canvas.toDataURL('image/webp', 0.82));
    if (!cover)
      throw new Error('Esta imagem é muito detalhada. Tente uma imagem menor.');
    return cover;
  } catch (error) {
    if (error.message.includes('detalhada')) throw error;
    throw new Error('Não foi possível abrir a imagem. Escolha outro arquivo.');
  } finally {
    URL.revokeObjectURL(url);
  }
}
