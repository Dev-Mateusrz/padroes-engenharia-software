import { areaCover } from '../../areas/model/area-cover.js';
import { AREA_PRIORITIES } from '../../areas/model/area-priority.js';

export function validateName(model, name) {
  const result = String(name || '').trim();
  if (!result) throw new Error('Informe um nome para continuar.');
  return result;
}

export function prepare(model, kind, fields) {
  if (!['area', 'topic', 'lesson'].includes(kind))
    throw new Error('Tipo de registro inválido.');
  const result = { name: model.validateName(fields.name) };
  const allowed =
    kind === 'area'
      ? ['description', 'coverImage', 'priority']
      : kind === 'topic'
        ? ['level', 'summary', 'expected']
        : ['description', 'source', 'sourceUrl'];
  for (const key of allowed)
    if (fields[key] !== undefined) result[key] = String(fields[key]).trim();
  if (
    kind === 'area' &&
    result.priority !== undefined &&
    !AREA_PRIORITIES.includes(result.priority)
  )
    throw new Error('Selecione uma prioridade válida.');
  if (
    kind === 'area' &&
    result.coverImage !== undefined &&
    result.coverImage &&
    !areaCover(result.coverImage)
  )
    throw new Error('Importe uma imagem JPG, PNG ou WebP válida para a capa.');
  if (
    result.level &&
    !['Básico', 'Intermediário', 'Avançado'].includes(result.level)
  )
    throw new Error('Selecione um nível válido.');
  const validateUrl = (raw) => {
    if (!raw) return '';
    let url;
    try {
      url = new URL(raw);
    } catch (_) {
      throw new Error(
        'Informe um link completo, começando com https:// ou http://.',
      );
    }
    if (!['http:', 'https:'].includes(url.protocol))
      throw new Error('Use somente links HTTP ou HTTPS.');
    return raw;
  };
  if (kind === 'lesson') {
    if (result.sourceUrl !== undefined)
      result.sourceUrl = validateUrl(result.sourceUrl);
    if (fields.links !== undefined)
      result.links = fields.links
        .filter((x) => x.label?.trim() || x.url?.trim())
        .map((x) => {
          if (!x.url?.trim())
            throw new Error(
              'Preencha o endereço do material complementar ou remova a linha.',
            );
          return {
            label: String(x.label || 'Material complementar').trim(),
            url: validateUrl(String(x.url).trim()),
          };
        });
  }
  return result;
}
