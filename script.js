/* ============================================================
   Ahav Creative Studio — script.js
   ============================================================ */

/* ─── Header: scroll effect ─── */
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ─── Smooth scroll for all data-scroll buttons and anchor links ─── */
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-scroll]');
  if (btn) {
    e.preventDefault();
    const id = btn.dataset.scroll;
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  const anchor = e.target.closest('a[href^="#"]');
  if (anchor) {
    e.preventDefault();
    const id = anchor.getAttribute('href').slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    if (document.getElementById('mobileMenu')?.classList.contains('open')) toggleMenu();
  }
});

/* ─── Mobile menu ─── */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const iconMenu  = hamburger?.querySelector('.icon-menu');
const iconClose = hamburger?.querySelector('.icon-close');

function toggleMenu() {
  const open = mobileMenu.classList.toggle('open');
  iconMenu.style.display  = open ? 'none' : '';
  iconClose.style.display = open ? '' : 'none';
}
hamburger?.addEventListener('click', toggleMenu);

/* ─── Scroll reveal (IntersectionObserver) ─── */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { rootMargin: '-80px 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* ─── Projects Carousel ─── */
let activeIdx = 2;
const cards   = Array.from(document.querySelectorAll('.project-card'));
const dots    = Array.from(document.querySelectorAll('.dot'));

function updateCarousel(newIdx) {
  activeIdx = newIdx;

  cards.forEach((card, i) => {
    const offset = i - activeIdx;
    const abs    = Math.abs(offset);

    card.classList.toggle('active', offset === 0);

    let scale = 1, opacity = 1, zIndex = 10;
    if (abs === 1) { scale = .88; opacity = .75; zIndex = 5; }
    if (abs >= 2)  { scale = .76; opacity = .45; zIndex = 1; }

    card.style.transform = `scale(${scale})`;
    card.style.opacity   = opacity;
    card.style.zIndex    = zIndex;
  });

  dots.forEach((dot, i) => dot.classList.toggle('active', i === activeIdx));
}

document.getElementById('prevBtn')?.addEventListener('click', () => {
  updateCarousel(activeIdx > 0 ? activeIdx - 1 : cards.length - 1);
});
document.getElementById('nextBtn')?.addEventListener('click', () => {
  updateCarousel(activeIdx < cards.length - 1 ? activeIdx + 1 : 0);
});
dots.forEach(dot => {
  dot.addEventListener('click', () => updateCarousel(+dot.dataset.i));
});
cards.forEach((card, i) => {
  card.addEventListener('click', () => { if (i !== activeIdx) updateCarousel(i); });
});

// Init
updateCarousel(2);

/* ─── Contact form ─── */
const form      = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');

form?.addEventListener('submit', e => {
  e.preventDefault();
  submitBtn.textContent = '✓ Message Sent!';
  submitBtn.classList.add('sent');
  form.reset();
  setTimeout(() => {
    submitBtn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg> Send Message`;
    submitBtn.classList.remove('sent');
  }, 3000);
});

/* ─── Header entry animation (slide down) ─── */
header.style.animation = 'fadeUp .6s cubic-bezier(.16,1,.3,1) both';
header.style.animationName = 'slideDownHeader';

const headerStyle = document.createElement('style');
headerStyle.textContent = `
  @keyframes slideDownHeader {
    from { opacity:0; transform:translateY(-80px); }
    to   { opacity:1; transform:none; }
  }
`;
document.head.appendChild(headerStyle);
