/**
 * contact.js
 * Contact form submission handling and validation.
 *
 * Responsibilities:
 *  - Intercept form submit and validate fields
 *  - Show success toast via shared showToast()
 *  - (Future) Wire up to a real backend / EmailJS / Formspree
 */

'use strict';

import { showToast } from './animations.js';

/**
 * initContact
 * Sets up the contact form event listener.
 * Call from main.js on DOMContentLoaded.
 */
export function initContact() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', handleFormSubmit);
}

/**
 * handleFormSubmit
 * Validates inputs, shows feedback, and resets the form.
 *
 * @param {Event} e
 */
function handleFormSubmit(e) {
  e.preventDefault();

  const name    = document.getElementById('nameInput')?.value.trim();
  const email   = document.getElementById('emailInput')?.value.trim();
  const message = document.getElementById('messageInput')?.value.trim();

  /* Basic validation */
  if (!name || !email || !message) {
    showToast('⚠️ Please fill in all fields.', 3000);
    return;
  }

  if (!isValidEmail(email)) {
    showToast('⚠️ Please enter a valid email address.', 3000);
    return;
  }

  /*
   * TODO: Replace with real submission logic:
   *   - fetch('/api/contact', { method: 'POST', body: JSON.stringify({name, email, message}) })
   *   - OR use EmailJS / Formspree
   */

  showToast('✅ Message sent! I\'ll get back to you soon. 🚀');
  e.target.reset();
}

/**
 * isValidEmail
 * Simple email format check.
 *
 * @param {string} email
 * @returns {boolean}
 */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
