/**
 * main.js
 * ============================================================
 * Application entry point — orchestrates all module imports.
 *
 * Architecture:
 *  Each feature lives in its own module (loader, navbar, etc.)
 *  This file imports and initialises them all in the correct order.
 *
 * Load order matters:
 *  1. Loader  (runs immediately — blocks scroll)
 *  2. All others on DOMContentLoaded
 * ============================================================
 */

'use strict';

/* ── Module Imports ── */
import { initLoader }         from './loader.js';
import { initNavbar }         from './navbar.js';
import { initReveal }       from './animations.js';
import { initSkills }         from './skills.js';
import { initProjects }       from './projects.js';
import { initAbout }          from './about.js';
import { initContact }        from './contact.js';
import { initResponsive }     from './responsive.js';

/* ──────────────────────────────────────────────
   IMMEDIATE — Loader starts before DOM is ready
   ────────────────────────────────────────────── */
initLoader();

/* ──────────────────────────────────────────────
   DOM READY — All other initialisations
   ────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {

  // Navigation
  initNavbar();

  // Sections
  initAbout();
  initSkills();
  initProjects();
  initContact();

  // Scroll reveal animations (shared across all sections)
  // Must run AFTER sections are initialized to capture dynamic HTML
  initReveal();

  // Responsive helpers
  initResponsive();
});
