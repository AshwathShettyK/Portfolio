/**
 * responsive.js
 * Runtime helpers for responsive behaviour that CSS alone can't handle.
 *
 * Responsibilities:
 *  - Re-initialise tilt listeners after viewport resize
 *  - Close mobile nav on resize to desktop
 *  - Disable particle canvas on low-performance devices
 */

'use strict';

/* Debounce delay for resize events */
const RESIZE_DEBOUNCE_MS = 200;

/**
 * initResponsive
 * Wires up resize-based behaviour.
 * Call from main.js on DOMContentLoaded.
 */
export function initResponsive() {
  let resizeTimer;

  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(handleResize, RESIZE_DEBOUNCE_MS);
  });
}

/**
 * handleResize
 * Runs on debounced resize.
 */
function handleResize() {
  closeMobileNavOnDesktop();
}

/**
 * closeMobileNavOnDesktop
 * If the viewport is wider than 768px, force-close the mobile nav
 * so users who resize the window don't see a stuck open menu.
 */
function closeMobileNavOnDesktop() {
  if (window.innerWidth > 768) {
    document.getElementById('hamburger')?.classList.remove('open');
    document.getElementById('navLinks')?.classList.remove('open');
  }
}
