let lockCount = 0;

/** Reference-counted body scroll lock, so nested overlays (e.g. the site menu
 * opened from within the location gate) don't unlock scroll out from under
 * an overlay that's still open. */
export function lockBodyScroll(): void {
  if (typeof document === 'undefined') return;
  if (lockCount === 0) {
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('samudhra:scroll-lock'));
    }
  }
  lockCount += 1;
}

export function unlockBodyScroll(): void {
  if (typeof document === 'undefined') return;
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount === 0) {
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('samudhra:scroll-unlock'));
    }
  }
}
