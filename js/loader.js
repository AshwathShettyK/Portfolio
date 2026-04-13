/**
 * loader.js
 * Handles the 3D animated intro loader screen.
 *
 * Responsibilities:
 *  - Prevents scroll during load
 *  - Generates floating particle elements
 *  - Fades out loader after 2.8s
 */

'use strict';

/* ── Constants ── */
const LOADER_DURATION_MS  = 2800;
const PARTICLE_COUNT      = 30;

/**
 * initLoader
 * Locks scroll, spawns particles, then hides loader.
 */
export function initLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  // Prevent page scroll while loading
  document.body.style.overflow = 'hidden';

  // Spawn floating particles
  spawnLoaderParticles();

  // Fade out after LOADER_DURATION_MS
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
  }, LOADER_DURATION_MS);
}

/**
 * spawnLoaderParticles
 * Dynamically creates particle <div>s inside #loaderParticles.
 */
function spawnLoaderParticles() {
  const container = document.getElementById('loaderParticles');
  if (!container) return;

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const p    = document.createElement('div');
    p.className = 'p';

    const size  = Math.random() * 6 + 2;           // 2–8 px
    const left  = Math.random() * 100;              // % across container
    const delay = Math.random() * 2.5;              // staggered start
    const dur   = Math.random() * 3 + 2;            // 2–5s duration
    const tx    = (Math.random() - 0.5) * 200;     // random horizontal drift

    p.style.cssText = [
      `width:${size}px`,
      `height:${size}px`,
      `left:${left}%`,
      `bottom:${Math.random() * 30}%`,
      `--tx:${tx}px`,
      `animation-duration:${dur}s`,
      `animation-delay:${delay}s`,
    ].join(';');

    container.appendChild(p);
  }
}
