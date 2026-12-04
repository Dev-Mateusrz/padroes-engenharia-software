import { esc } from '../../utils/html.js';
import { icon } from './icons.js';
export const button = (label, action, id = '', style = '', symbol = '') =>
  `<button type="button" class="btn ${style}" data-action="${action}" data-id="${esc(id)}">${symbol ? icon(symbol) : ''}${esc(label)}</button>`;
export const iconButton = (
  label,
  action,
  id = '',
  symbol = 'more',
  extra = '',
) =>
  `<button type="button" class="icon-btn ${extra}" aria-label="${esc(label)}" data-action="${action}" data-id="${esc(id)}">${icon(symbol)}</button>`;
