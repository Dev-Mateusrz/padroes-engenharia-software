export const MAX_COVER_LENGTH = 750_000;

/** Only raster images prepared by the importer may be used in area templates. */
export function areaCover(value) {
  return typeof value === 'string' &&
    value.length <= MAX_COVER_LENGTH &&
    /^data:image\/(?:jpeg|png|webp);base64,[a-z0-9+/]+={0,2}$/i.test(value)
    ? value
    : '';
}
