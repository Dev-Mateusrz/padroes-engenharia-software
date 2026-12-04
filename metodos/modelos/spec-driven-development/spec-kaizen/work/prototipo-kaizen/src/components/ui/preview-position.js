/** Prefer space beside the anchor, then below or above, keeping the panel on screen. */
export function previewPosition(anchor, panel, viewport, pointer = null) {
  const edge = 12,
    gap = 12;
  const maxLeft = Math.max(edge, viewport.width - panel.width - edge);
  const maxTop = Math.max(edge, viewport.height - panel.height - edge);
  const clamp = (value, max) => Math.max(edge, Math.min(value, max));
  if (pointer) {
    const left =
      pointer.x + gap + panel.width <= viewport.width - edge
        ? pointer.x + gap
        : pointer.x - panel.width - gap;
    const top =
      pointer.y + gap + panel.height <= viewport.height - edge
        ? pointer.y + gap
        : pointer.y - panel.height - gap >= edge
          ? pointer.y - panel.height - gap
          : clamp(pointer.y + gap, maxTop);
    return { left: clamp(left, maxLeft), top: clamp(top, maxTop) };
  }
  if (anchor.right + gap + panel.width <= viewport.width - edge)
    return { left: anchor.right + gap, top: clamp(anchor.top, maxTop) };
  if (anchor.left - gap - panel.width >= edge)
    return {
      left: anchor.left - gap - panel.width,
      top: clamp(anchor.top, maxTop),
    };
  const left = clamp(anchor.left, maxLeft);
  if (anchor.bottom + gap + panel.height <= viewport.height - edge)
    return { left, top: anchor.bottom + gap };
  if (anchor.top - gap - panel.height >= edge)
    return { left, top: anchor.top - gap - panel.height };
  const below = viewport.height - anchor.bottom;
  const above = anchor.top;
  return {
    left,
    top: clamp(
      below >= above ? anchor.bottom + gap : anchor.top - gap - panel.height,
      maxTop,
    ),
  };
}
