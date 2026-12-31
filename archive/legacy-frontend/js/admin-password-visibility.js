'use strict';

document.querySelectorAll('.password-visibility-toggle').forEach(button => {
  const input = document.getElementById(button.getAttribute('aria-controls'));
  if (!input) return;

  button.addEventListener('click', () => {
    const reveal = input.type === 'password';
    input.type = reveal ? 'text' : 'password';
    const label = reveal ? 'Hide password' : 'Show password';
    button.setAttribute('aria-label', label);
    button.title = label;
    button.textContent = reveal ? '🙈' : '👁️';
  });
});
