/**
 * animations.js
 * Shared animation utilities used across all pages.
 *
 * Responsibilities:
 *  - initReveal   : Scroll-triggered fade/slide-in via IntersectionObserver
 *  - initCursor   : Custom glowing cursor + ring trail
 *  - initParticles: Canvas particle constellation in background
 *  - initMouseParallax: Blob + profile 3D parallax on mouse move
 *  - showToast    : Global toast notification
 */

'use strict';

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
/**
 * initReveal
 * Watches .reveal-up / .reveal-left / .reveal-right elements
 * and adds .visible when they enter the viewport.
 */
export function initReveal() {
  const elements = document.querySelectorAll(
    '.reveal-up, .reveal-left, .reveal-right'
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ============================================================
   CUSTOM CURSOR
   ============================================================ */
/**
 * initCursor
 * Creates a glowing dot that snaps to cursor and a ring that
 * smoothly lags behind (interpolated each rAF frame).
 */
export function initCursor() {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;

  // Track mouse
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  });

  // Animate ring with lag (lerp)
  (function animRing() {
    ringX += (mouseX - ringX) * 0.12;
    ringY += (mouseY - ringY) * 0.12;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    requestAnimationFrame(animRing);
  })();

  // Hover expansion on interactive elements
  const interactives = document.querySelectorAll(
    'a, button, .skill-card, .project-card, .info-card, .role-card, .stat-card'
  );
  interactives.forEach((el) => {
    el.addEventListener('mouseenter', () => ring.classList.add('hover'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hover'));
  });
}

/* ============================================================
   PARTICLE CANVAS
   ============================================================ */
/**
 * initParticles
 * Draws a constellation of floating particles on #particleCanvas.
 * Particles connect with lines when within 120px of each other.
 */
export function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let W, H;
  const particles = [];

  /* Resize handler */
  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  /* Particle class */
  class Particle {
    constructor() { this.reset(); }

    reset() {
      this.x      = Math.random() * W;
      this.y      = Math.random() * H;
      this.size   = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.speedY = (Math.random() - 0.5) * 0.4;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.hue    = Math.floor(Math.random() * 40 + 250); // purple range (250–290)
    }

    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }

    draw() {
      ctx.save();
      ctx.globalAlpha  = this.opacity;
      ctx.fillStyle    = `hsl(${this.hue}, 80%, 65%)`;
      ctx.shadowBlur   = 6;
      ctx.shadowColor  = `hsl(${this.hue}, 80%, 65%)`;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  /* Spawn 80 particles */
  for (let i = 0; i < 80; i++) particles.push(new Particle());

  /* Draw connection lines */
  function connectParticles() {
    for (let a = 0; a < particles.length; a++) {
      for (let b = a + 1; b < particles.length; b++) {
        const dx   = particles[a].x - particles[b].x;
        const dy   = particles[a].y - particles[b].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          ctx.save();
          ctx.globalAlpha = (1 - dist / 120) * 0.15;
          ctx.strokeStyle = '#a855f7';
          ctx.lineWidth   = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[a].x, particles[a].y);
          ctx.lineTo(particles[b].x, particles[b].y);
          ctx.stroke();
          ctx.restore();
        }
      }
    }
  }

  /* Animation loop */
  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach((p) => { p.update(); p.draw(); });
    connectParticles();
    requestAnimationFrame(animate);
  }
  animate();
}

/* ============================================================
   MOUSE PARALLAX
   ============================================================ */
/**
 * initMouseParallax
 * Moves background blobs and the hero profile on mouse move,
 * creating a subtle 3D layered depth effect.
 */
export function initMouseParallax() {
  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth  - 0.5) * 2; // -1 to 1
    const y = (e.clientY / window.innerHeight - 0.5) * 2; // -1 to 1

    // Move background blobs
    document.querySelectorAll('.bg-blob').forEach((blob, i) => {
      const factor = (i + 1) * 15;
      blob.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });

    // Tilt hero profile wrapper
    const wrapper = document.querySelector('.profile-3d-wrapper');
    if (wrapper) {
      wrapper.style.transform = `rotateX(${-y * 5}deg) rotateY(${x * 8}deg)`;
    }
  });
}

/* ============================================================
   TOAST NOTIFICATION
   ============================================================ */
/**
 * showToast
 * Shows a brief success/info notification at bottom-right.
 *
 * @param {string} message - Text to display
 * @param {number} [duration=3500] - Auto-dismiss time in ms
 */
export function showToast(message, duration = 3500) {
  // Reuse existing toast or create one
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }

  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}
