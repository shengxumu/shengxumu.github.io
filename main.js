// Keep the section navigation in sync with reading position.
const navigation = document.querySelector('.site-nav');
const links = [...navigation.querySelectorAll('a[href^="#"]')];
const sections = links.map(link => document.querySelector(link.hash));
let updatePending = false;

function updateNavigation() {
  const offset = 40;
  let activeIndex = 0;

  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= offset) activeIndex = index;
  });

  if (window.scrollY > 0 && Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2) {
    // Several headings may remain visible when an anchor reaches the page end.
    const selectedIndex = sections.findIndex(section =>
      `#${section.id}` === window.location.hash && section.getBoundingClientRect().top >= 0
    );
    activeIndex = selectedIndex >= 0 ? selectedIndex : sections.length - 1;
  }

  links.forEach((link, index) => {
    if (index === activeIndex) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  updatePending = false;
}

function scheduleUpdate() {
  if (updatePending) return;
  updatePending = true;
  window.requestAnimationFrame(updateNavigation);
}

window.addEventListener('scroll', scheduleUpdate, { passive: true });
window.addEventListener('resize', scheduleUpdate, { passive: true });
window.addEventListener('pageshow', scheduleUpdate);
window.addEventListener('hashchange', scheduleUpdate);
updateNavigation();
