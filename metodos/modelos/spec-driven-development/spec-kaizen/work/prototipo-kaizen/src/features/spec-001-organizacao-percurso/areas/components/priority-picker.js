import { AREA_PRIORITIES } from '../model/area-priority.js';

/** Select-only combobox with a listbox kept inside the dialog's top layer. */
export function createPriorityPicker(root) {
  let current = null;
  let typed = '',
    typedAt = 0;
  function sync(form = root) {
    for (const picker of form.querySelectorAll('[data-priority-picker]')) {
      const value = picker.querySelector('[name=priority]').value;
      picker.querySelector('[data-priority-label]').textContent = value;
      picker.querySelector('[data-priority-symbol]').className =
        'priority-option-symbol priority-tone-' +
        AREA_PRIORITIES.indexOf(value);
      const list =
        current?.picker === picker
          ? current.list
          : picker.querySelector('[role=listbox]');
      for (const option of list.querySelectorAll('[role=option]')) {
        const selected = option.dataset.priorityValue === value;
        option.setAttribute('aria-selected', String(selected));
        option.querySelector('.priority-option-check').hidden = !selected;
      }
    }
  }
  function close(focus = false) {
    if (!current) return;
    const { picker, trigger, list } = current;
    current = null;
    trigger.setAttribute('aria-expanded', 'false');
    list.hidden = true;
    if (picker.isConnected) picker.append(list);
    else list.remove();
    if (focus && trigger.isConnected) trigger.focus({ preventScroll: true });
  }
  function open(picker) {
    close();
    sync();
    typed = '';
    const trigger = picker.querySelector('[data-priority-trigger]');
    const list = picker.querySelector('[role=listbox]');
    current = { picker, trigger, list };
    root.append(list);
    list.hidden = false;
    trigger.setAttribute('aria-expanded', 'true');
    const rect = trigger.getBoundingClientRect(),
      bounds = root.getBoundingClientRect();
    list.style.width = rect.width + 'px';
    list.style.left =
      Math.max(
        bounds.left + 8,
        Math.min(rect.left, bounds.right - rect.width - 8),
      ) + 'px';
    const height = list.offsetHeight;
    list.style.top =
      (rect.bottom + height + 8 < Math.min(innerHeight, bounds.bottom) - 8
        ? rect.bottom + 6
        : Math.max(bounds.top + 8, rect.top - height - 6)) + 'px';
    list.querySelector('[aria-selected=true]')?.focus({ preventScroll: true });
  }
  function choose(value) {
    if (!current || !AREA_PRIORITIES.includes(value)) return;
    const input = current.picker.querySelector('[name=priority]');
    input.value = value;
    sync();
    close(true);
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }
  root.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-priority-trigger]');
    if (trigger) {
      event.preventDefault();
      event.stopPropagation();
      if (current?.trigger === trigger) close();
      else open(trigger.closest('[data-priority-picker]'));
      return;
    }
    const option = event.target.closest('[data-priority-value]');
    if (option) {
      event.preventDefault();
      event.stopPropagation();
      choose(option.dataset.priorityValue);
    }
  });
  root.addEventListener(
    'keydown',
    (event) => {
      const trigger = event.target.closest('[data-priority-trigger]');
      if (
        !current &&
        trigger &&
        ['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)
      ) {
        event.preventDefault();
        event.stopPropagation();
        open(trigger.closest('[data-priority-picker]'));
        return;
      }
      if (!current) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopImmediatePropagation();
        close(true);
        return;
      }
      if (event.key === 'Tab') {
        close(true);
        return;
      }
      const options = [...current.list.querySelectorAll('[role=option]')];
      const index = options.indexOf(document.activeElement);
      let next = null;
      if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
        next =
          event.key === 'Home'
            ? 0
            : event.key === 'End'
              ? options.length - 1
              : (index +
                  (event.key === 'ArrowDown' ? 1 : -1) +
                  options.length) %
                options.length;
      } else if (['Enter', ' '].includes(event.key) && index >= 0) {
        event.preventDefault();
        event.stopPropagation();
        choose(options[index].dataset.priorityValue);
        return;
      } else if (
        event.key.length === 1 &&
        !event.ctrlKey &&
        !event.altKey &&
        !event.metaKey
      ) {
        const now = performance.now();
        typed = now - typedAt < 700 ? typed + event.key : event.key;
        typedAt = now;
        next = AREA_PRIORITIES.findIndex((label) =>
          label
            .toLocaleLowerCase('pt-BR')
            .startsWith(typed.toLocaleLowerCase('pt-BR')),
        );
        if (next < 0) {
          typed = event.key;
          next = AREA_PRIORITIES.findIndex((label) =>
            label
              .toLocaleLowerCase('pt-BR')
              .startsWith(typed.toLocaleLowerCase('pt-BR')),
          );
        }
      }
      if (next !== null) {
        event.preventDefault();
        event.stopPropagation();
        if (next >= 0) options[next].focus({ preventScroll: true });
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
        !current.list.contains(event.target)
      )
        close();
    },
    true,
  );
  root.addEventListener(
    'scroll',
    (event) => {
      if (current && !current.list.contains(event.target)) close();
    },
    true,
  );
  root.addEventListener('close', () => close());
  window.addEventListener('resize', () => close());
  window.addEventListener('blur', () => close());
  return { sync, close };
}
