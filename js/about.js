/**
 * about.js
 * About section logic — currently handles info card hover
 * and any future about-specific interactions.
 *
 * Kept separate for future extensibility (e.g., typing bio,
 * animated counters, skill rings, etc.)
 */

'use strict';

/**
 * initAbout
 * Wires up about-section interactivity.
 * Call from main.js on DOMContentLoaded.
 */
export function initAbout() {
  addInfoCardHover();
}

/**
 * addInfoCardHover
 * Reinforces the 3D lift on info cards with a small random
 * rotation for a more organic feeling (CSS handles base effect).
 */
function addInfoCardHover() {
  document.querySelectorAll('.info-card').forEach((card) => {
    card.addEventListener('mouseenter', () => {
      const tilt = (Math.random() - 0.5) * 4; // ±2deg random tilt
      card.style.transform = `translateY(-6px) rotate(${tilt}deg) scale(1.03)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}
