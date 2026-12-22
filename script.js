const links = document.querySelectorAll('.navbar-nav .nav-link');
const sections = document.querySelectorAll('.Section');
const menu = document.getElementById('navbarNavAltMarkup');

// Highlight the navbar link for the section on screen
function highlight() {
  if (!sections.length) return; // project pages have no sections
  let current = '';
  sections.forEach(section => {
    if (section.getBoundingClientRect().top <= window.innerHeight / 3) current = section.id;
  });
  // The last section may be too short to reach that line
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
    current = sections[sections.length - 1].id;
  }
  links.forEach(link => link.classList.toggle('active', link.hash === '#' + current));
}
window.addEventListener('scroll', highlight, { passive: true });
highlight();

// On phones, close the dropdown menu after picking a link
links.forEach(link => link.addEventListener('click', () => {
  if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
}));
