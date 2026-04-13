/**
 * navbar.js
 * Controls the fixed navigation bar behaviour.
 *
 * Responsibilities:
 *  - Add/remove .scrolled class on scroll
 *  - Toggle mobile hamburger menu open/close
 *  - Highlight active nav link based on scroll position
 */

'use strict';

/**
 * initNavbar
 * Call once from main.js on DOMContentLoaded.
 */
export function initNavbar() {
  const nav       = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  const links     = document.querySelectorAll('.nav-link');

  if (!nav) return;

  /* ── Scroll: compact class + active link ── */
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
    updateActiveLink(links);
  });

  /* ── Hamburger toggle ── */
  hamburger?.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    navLinks?.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  /* ── Close mobile menu when a link is tapped ── */
  navLinks?.addEventListener('click', (e) => {
    if (e.target.classList.contains('nav-link')) {
      hamburger?.classList.remove('open');
      navLinks.classList.remove('open');
      hamburger?.setAttribute('aria-expanded', 'false');
    }
  });

  /* ── Initial active state ── */
  updateActiveLink(links);
}

/**
 * updateActiveLink
 * Scans all sections and marks the link whose section is in view.
 *
 * @param {NodeList} links - All .nav-link elements
 */
function updateActiveLink(links) {
  const sections = document.querySelectorAll('section[id]');
  let current    = '';

  sections.forEach((sec) => {
    const sectionTop = sec.offsetTop - 120; // navbar height offset
    if (window.scrollY >= sectionTop) {
      current = sec.id;
    }
  });

  links.forEach((link) => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === `#${current}`);
  });
}
