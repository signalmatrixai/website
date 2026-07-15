// Init Lucide icons
if (window.lucide) lucide.createIcons();

// Nav dropdown toggle
function toggleNav(key) {
  ['v', 's'].forEach(k => {
    const el = document.getElementById('nav-' + k);
    if (el) el.style.display = (k === key && el.style.display === 'none') ? 'flex' : 'none';
  });
}
window.toggleNav = toggleNav;
document.addEventListener('click', (e) => {
  if (!e.target.closest('#main-nav')) {
    ['v', 's'].forEach(k => {
      const el = document.getElementById('nav-' + k);
      if (el) el.style.display = 'none';
    });
  }
});

// TOC active section highlight via IntersectionObserver (legal doc pages)
const sections = document.querySelectorAll('[id^="s"]');
const tocLinks = document.querySelectorAll('.toc-link[data-section]');
if (sections.length && tocLinks.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        tocLinks.forEach(l => l.classList.remove('active'));
        const active = document.querySelector('.toc-link[data-section="' + entry.target.id + '"]');
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-10% 0px -80% 0px' });
  sections.forEach(s => observer.observe(s));
}

// FAQ accordions (marketing pages)
document.querySelectorAll('.faq-q').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('.faq-item').classList.toggle('open');
  });
});
