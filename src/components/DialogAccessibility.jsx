import { useEffect } from 'react';

/** Shared focus containment for the app's admission, notice, photo and video dialogs. */
export default function DialogAccessibility() {
  useEffect(() => {
    let active = null;
    let returnFocus = null;
    let originalOverflow = '';
    const focusable = (dialog) => [...dialog.querySelectorAll('button, a[href], input, select, textarea, iframe, [tabindex="0"]')].filter((node) => !node.disabled && node.getClientRects().length);
    const sync = () => {
      const dialogs = document.querySelectorAll('[role="dialog"][aria-modal="true"]');
      const next = dialogs[dialogs.length - 1] || null;
      if (next === active) return;
      if (next && !active) {
        returnFocus = document.activeElement;
        originalOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
      }
      active = next;
      if (active) {
        active.setAttribute('tabindex', '-1');
        (focusable(active)[0] || active).focus({ preventScroll: true });
      } else {
        document.body.style.overflow = originalOverflow;
        if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true });
        returnFocus = null;
      }
    };
    const trap = (event) => {
      if (!active || event.key !== 'Tab') return;
      const items = focusable(active);
      if (!items.length) { event.preventDefault(); active.focus(); return; }
      const first = items[0]; const last = items[items.length - 1];
      if (event.shiftKey && (document.activeElement === first || !items.includes(document.activeElement))) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && (document.activeElement === last || !items.includes(document.activeElement))) { event.preventDefault(); first.focus(); }
    };
    const observer = new MutationObserver(sync);
    observer.observe(document.body, { childList: true, subtree: true });
    document.addEventListener('keydown', trap);
    sync();
    return () => { observer.disconnect(); document.removeEventListener('keydown', trap); if (active) document.body.style.overflow = originalOverflow; };
  }, []);
  return null;
}
