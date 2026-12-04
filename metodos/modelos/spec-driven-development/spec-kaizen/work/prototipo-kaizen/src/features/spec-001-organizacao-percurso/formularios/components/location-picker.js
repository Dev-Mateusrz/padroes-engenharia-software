import { normalize } from '@/utils/normalize-text.js';

export function createLocationPicker(root, model) {
  let current = null;
  function close(focus = false) {
    if (!current) return;
    const { picker, trigger, popup } = current;
    current = null;
    trigger.setAttribute('aria-expanded', 'false');
    popup.hidden = true;
    if (picker.isConnected) picker.append(popup);
    else popup.remove();
    if (focus && trigger.isConnected) trigger.focus({ preventScroll: true });
  }
  function sync(form = root) {
    const picker = form.querySelector('[data-theme-location]');
    if (!picker) return;
    const selected = model.get(picker.querySelector('[name=parent]').value);
    if (!selected) return;
    picker.querySelector('[data-theme-location-name]').textContent =
      selected.name;
    picker.querySelector('[data-theme-location-context]').textContent =
      selected.kind === 'area'
        ? 'Diretamente nesta área'
        : model.path(selected.parent);
    for (const option of (current?.popup || picker).querySelectorAll(
      '[data-theme-location-option]',
    ))
      option.setAttribute(
        'aria-pressed',
        String(option.dataset.themeLocationOption === selected.id),
      );
  }
  function filter() {
    const query = normalize(current.popup.querySelector('input').value);
    let count = 0;
    for (const option of current.popup.querySelectorAll(
      '[data-theme-location-option]',
    )) {
      option.hidden = !option.dataset.locationSearch.includes(query);
      if (!option.hidden) count++;
    }
    current.popup.querySelector('[data-theme-location-empty]').hidden =
      count > 0;
  }
  function open(picker) {
    close();
    const trigger = picker.querySelector('[data-theme-location-trigger]');
    const popup = picker.querySelector('[role=dialog]');
    current = { picker, trigger, popup };
    root.append(popup);
    popup.hidden = false;
    popup.querySelector('input').value = '';
    filter();
    trigger.setAttribute('aria-expanded', 'true');
    const rect = trigger.getBoundingClientRect();
    const bounds = root.getBoundingClientRect();
    const width = Math.min(Math.max(rect.width, 300), bounds.width - 24);
    popup.style.width = width + 'px';
    popup.style.left =
      Math.max(
        bounds.left + 12,
        Math.min(rect.left, bounds.right - width - 12),
      ) + 'px';
    const below = Math.min(innerHeight, bounds.bottom) - rect.bottom - 16;
    const above = rect.top - Math.max(0, bounds.top) - 16;
    const down = below >= Math.min(280, above);
    popup.style.maxHeight =
      Math.max(120, Math.min(300, down ? below : above)) + 'px';
    popup.style.top =
      (down ? rect.bottom + 6 : rect.top - popup.offsetHeight - 6) + 'px';
    popup.querySelector('input').focus({ preventScroll: true });
  }
  root.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-theme-location-trigger]');
    const option = event.target.closest('[data-theme-location-option]');
    if (!trigger && !option) return;
    event.preventDefault();
    event.stopPropagation();
    if (trigger) {
      if (current?.trigger === trigger) close();
      else open(trigger.closest('[data-theme-location]'));
    } else if (current) {
      const input = current.picker.querySelector('[name=parent]');
      input.value = option.dataset.themeLocationOption;
      sync();
      close(true);
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
  });
  root.addEventListener('input', (event) => {
    if (!event.target.matches('[data-theme-location-search]')) return;
    event.stopPropagation();
    if (current) filter();
  });
  root.addEventListener(
    'keydown',
    (event) => {
      if (
        !current &&
        event.target.matches('[data-theme-location-trigger]') &&
        ['ArrowDown', 'ArrowUp'].includes(event.key)
      ) {
        event.preventDefault();
        open(event.target.closest('[data-theme-location]'));
        return;
      }
      if (!current) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopImmediatePropagation();
        close(true);
        return;
      }
      if (!current.popup.contains(event.target)) return;
      const options = [
        ...current.popup.querySelectorAll('[data-theme-location-option]'),
      ].filter((option) => !option.hidden);
      const index = options.indexOf(document.activeElement);
      if (['ArrowDown', 'ArrowUp'].includes(event.key)) {
        event.preventDefault();
        const next =
          index < 0
            ? event.key === 'ArrowDown'
              ? 0
              : options.length - 1
            : (index + (event.key === 'ArrowDown' ? 1 : -1) + options.length) %
              options.length;
        options[next]?.focus();
      } else if (event.key === 'Enter' && event.target.matches('input')) {
        event.preventDefault();
        options[0]?.focus();
      } else if (
        event.key === 'Tab' &&
        ((event.shiftKey && event.target.matches('input')) ||
          (!event.shiftKey && document.activeElement === options.at(-1)))
      ) {
        close(true);
      }
    },
    true,
  );
  document.addEventListener(
    'pointerdown',
    (event) => {
      if (
        current &&
        !current.picker.contains(event.target) &&
        !current.popup.contains(event.target)
      )
        close();
    },
    true,
  );
  root.addEventListener(
    'scroll',
    (event) => {
      if (current && !current.popup.contains(event.target)) close();
    },
    true,
  );
  root.addEventListener('close', () => close());
  window.addEventListener('resize', () => close());
  return { close, sync };
}
