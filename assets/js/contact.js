/* DEVELOPER: Daniel Nizami, IS117-001, Fall 2026 */

const form = document.querySelector('#contact-form');
const sendButton = document.querySelector('#send-message');
const statusMessage = document.querySelector('#form-status');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  statusMessage.textContent = 'This is a test only, the message did not send';
});

form.addEventListener('input', () => {
  statusMessage.textContent = '';
});

sendButton.disabled = false;
