export class HoverPreview {
  constructor(options) {
    this.options = options;
    this.anchor = null;
    this.panel = null;
    this.openTimer = null;
    this.closeTimer = null;
    this.dismissed = null;
    document.addEventListener('pointerover', (event) => this.enter(event));
    document.addEventListener('pointerout', (event) => this.leave(event));
    document.addEventListener('focusin', (event) => this.enter(event));
    document.addEventListener('focusout', (event) => this.leave(event));
    document.addEventListener('pointerdown', (event) => {
      if (!this.panel?.contains(event.target)) this.close();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && (this.panel || this.openTimer)) {
        this.dismissed = this.anchor;
        this.close();
        event.preventDefault();
      }
    });
    window.addEventListener(
      'scroll',
      (event) => {
        if (!this.panel?.contains(event.target)) this.close();
      },
      true,
    );
    window.addEventListener('resize', () => this.close());
  }
  blocked() {
    return (
      !!document.querySelector('dialog[open],.menu-pop') ||
      document.body.classList.contains('is-dragging')
    );
  }
  enter(event) {
    if (
      (event.type !== 'focusin' && event.pointerType !== 'mouse') ||
      this.blocked()
    )
      return;
    if (this.panel?.contains(event.target)) {
      clearTimeout(this.closeTimer);
      return;
    }
    const anchor = event.target.closest('[data-hover-preview]');
    if (
      !anchor ||
      event.target.closest(
        '.drag-handle,.card-tools,.table-actions,.card-bottom',
      )
    )
      return;
    if (this.dismissed === anchor) return;
    if (anchor === this.anchor) {
      clearTimeout(this.closeTimer);
      if (this.panel || this.openTimer) return;
    }
    this.close();
    this.dismissed = null;
    this.anchor = anchor;
    this.openTimer = setTimeout(() => {
      this.openTimer = null;
      if (this.anchor === anchor && anchor.isConnected && !this.blocked())
        this.show(anchor);
    }, 420);
  }
  leave(event) {
    if (event.type !== 'focusout' && event.pointerType !== 'mouse') return;
    if (
      event.type === 'pointerout' &&
      (this.anchor?.contains(document.activeElement) ||
        this.panel?.contains(document.activeElement))
    )
      return;
    const next = event.relatedTarget;
    if (this.anchor?.contains(next) || this.panel?.contains(next)) return;
    if (this.dismissed && !this.dismissed.contains(next)) this.dismissed = null;
    clearTimeout(this.openTimer);
    this.openTimer = null;
    if (this.anchor || this.panel) {
      clearTimeout(this.closeTimer);
      this.closeTimer = setTimeout(() => this.close(), 230);
    }
  }
  show(anchor) {
    const html = this.options.content(anchor.dataset.hoverPreview);
    if (!html) return;
    const panel = document.createElement('section');
    panel.id = 'hover-preview';
    panel.className = 'hover-preview';
    panel.setAttribute('aria-label', 'Pré-visualização do conteúdo');
    panel.innerHTML = html;
    document.body.append(panel);
    this.panel = panel;
    anchor.classList.add('hover-preview-active');
    const r = anchor.getBoundingClientRect(),
      p = panel.getBoundingClientRect(),
      gap = 10;
    let left = r.right + gap,
      top = r.top;
    if (left + p.width > innerWidth - 12) {
      left = r.left - p.width - gap;
      if (left < 12) {
        left = Math.min(Math.max(12, r.left), innerWidth - p.width - 12);
        top = r.bottom + gap;
      }
    }
    top = Math.max(12, Math.min(top, innerHeight - p.height - 12));
    panel.style.left = Math.max(12, left) + 'px';
    panel.style.top = top + 'px';
  }
  close() {
    clearTimeout(this.openTimer);
    clearTimeout(this.closeTimer);
    this.openTimer = null;
    this.closeTimer = null;
    this.panel?.remove();
    this.panel = null;
    this.anchor?.classList.remove('hover-preview-active');
    this.anchor = null;
  }
}
