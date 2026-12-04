import { HoverPreview } from '@/components/ui/hover-preview.js';

export function createPercursoHoverPreview(options) {
  return new HoverPreview({
    ...options,
    blocked: () =>
      !!document.querySelector('.menu-pop') ||
      document.body.classList.contains('is-dragging'),
    exclude: (target) =>
      target.closest(
        '.drag-handle,.area-block-actions,.area-table-actions,.card-tools,.table-actions,.card-bottom',
      ),
    placement: ({ anchor, panel, pointer }) => {
      const isArea = !!panel.querySelector('.area-hover-preview');
      if (isArea) panel.classList.add('is-area-preview');
      return {
        anchor:
          isArea && anchor.matches('tr')
            ? anchor.querySelector('.area-table-label, .area-table-name') ||
              anchor
            : anchor,
        pointer: isArea ? pointer : null,
      };
    },
  });
}
