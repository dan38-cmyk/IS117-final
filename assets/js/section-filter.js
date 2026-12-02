/* DEVELOPER: Daniel Nizami, IS117-001, Fall 2026 */

const sections = document.querySelectorAll('.interior-content article');
const sectionLinks = document.querySelectorAll('.interior-aside a[href^="#"]');

function showSection(id) {
  sections.forEach((section) => { section.hidden = Boolean(id) && section.id !== id; });
}

sectionLinks.forEach((link) => {
  link.addEventListener('click', () => showSection(link.getAttribute('href').slice(1)));
});

