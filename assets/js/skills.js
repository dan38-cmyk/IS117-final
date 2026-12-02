/* DEVELOPER: Daniel Nizami, IS117-001, Fall 2026 */

const skillButtons = document.querySelectorAll('[data-skill-filter]');
const skillCards = document.querySelectorAll('article[data-skill-group]');

function showSkills(category) {
  skillCards.forEach((card) => {
    card.hidden = category !== 'all' && card.dataset.skillGroup !== category;
  });
  skillButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.skillFilter === category));
  });
}

skillButtons.forEach((button) => {
  button.addEventListener('click', () => {
    showSkills(button.getAttribute('aria-pressed') === 'true' ? 'all' : button.dataset.skillFilter);
  });
});

const initialCategory = new URLSearchParams(window.location.search).get('category');
if (initialCategory === 'school' || initialCategory === 'work') showSkills(initialCategory);

