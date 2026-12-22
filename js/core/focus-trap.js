/**
 * Shared accessible modal / drawer focus controller.
 * Traps Tab focus, handles Escape key close, locks body scrolling,
 * and restores focus to the triggering element on close.
 */

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function createDialogController(overlayEl, panelSelector, onAfterClose) {
  let isOpen = false;
  let lastFocused = null;
  let prevOverflow = '';

  const panel = overlayEl.querySelector(panelSelector);

  function getFocusableElements() {
    if (!panel) return [];
    return Array.from(panel.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
      (node) => node.offsetParent !== null,
    );
  }

  function handleKeyDown(event) {
    if (!isOpen) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }

    if (event.key !== 'Tab') return;

    const focusables = getFocusableElements();
    if (focusables.length === 0) {
      event.preventDefault();
      return;
    }

    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;

    if (event.shiftKey) {
      if (active === first || !panel.contains(active)) {
        event.preventDefault();
        last.focus();
      }
    } else if (active === last || !panel.contains(active)) {
      event.preventDefault();
      first.focus();
    }
  }

  function open() {
    if (isOpen) return;
    isOpen = true;
    lastFocused = document.activeElement;
    prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    overlayEl.classList.remove('hidden');
    document.addEventListener('keydown', handleKeyDown);

    window.setTimeout(() => {
      const focusables = getFocusableElements();
      const target = focusables[0] || panel;
      if (target && typeof target.focus === 'function') {
        target.focus();
      }
    }, 30);
  }

  function close() {
    if (!isOpen) return;
    isOpen = false;
    overlayEl.classList.add('hidden');
    document.body.style.overflow = prevOverflow;
    document.removeEventListener('keydown', handleKeyDown);
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
    if (typeof onAfterClose === 'function') {
      onAfterClose();
    }
  }

  return {
    open,
    close,
    isOpen: () => isOpen,
  };
}
