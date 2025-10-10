// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

// Sticky header shadow on scroll
const header = document.querySelector('.header');
let lastY = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY || window.pageYOffset;
  if (!header) return;
  header.style.boxShadow = y > 10 ? '0 6px 20px rgba(0,0,0,0.25)' : 'none';
  lastY = y;
});

// Smooth scroll for in-page links
for (const link of document.querySelectorAll('a[href^="#"]')) {
  link.addEventListener('click', (e) => {
    const id = link.getAttribute('href');
    if (!id || id === '#') return;
    const el = document.querySelector(id);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    // close mobile nav after click
    if (navLinks && navLinks.classList.contains('open')) {
      navLinks.classList.remove('open');
      navToggle?.setAttribute('aria-expanded', 'false');
    }
  });
}

// Reveal on view
const io = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      io.unobserve(entry.target);
    }
  }
}, { threshold: 0.12 });

for (const el of document.querySelectorAll('.section, .card, .work, .stat, .kpi')) {
  el.classList.add('reveal');
  io.observe(el);
}

// Year in footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Hero slider
(function initHeroSlider(){
  const slider = document.getElementById('heroSlider');
  if (!slider) return;
  const slidesWrap = slider.querySelector('.slides');
  const slides = Array.from(slider.querySelectorAll('.slide'));
  const prevBtn = slider.querySelector('.slider-btn.prev');
  const nextBtn = slider.querySelector('.slider-btn.next');
  const dotsWrap = slider.querySelector('.slider-dots');
  if (!slidesWrap || slides.length === 0 || !prevBtn || !nextBtn || !dotsWrap) return;

  let index = 0;
  let autoTimer = 0;

  function goTo(i){
    index = (i + slides.length) % slides.length;
    slidesWrap.style.transform = `translateX(-${index * 100}%)`;
    dotsWrap.querySelectorAll('button').forEach((b,bi)=>{
      b.setAttribute('aria-selected', String(bi === index));
    });
  }

  // dots
  slides.forEach((_, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', `Slide ${i+1}`);
    if (i === 0) b.setAttribute('aria-selected', 'true');
    b.addEventListener('click', ()=>{ goTo(i); restartAuto(); });
    dotsWrap.appendChild(b);
  });

  function next(){ goTo(index + 1); }
  function prev(){ goTo(index - 1); }
  nextBtn.addEventListener('click', ()=>{ next(); restartAuto(); });
  prevBtn.addEventListener('click', ()=>{ prev(); restartAuto(); });

  function startAuto(){
    stopAuto();
    autoTimer = window.setInterval(next, 5000);
  }
  function stopAuto(){ if (autoTimer) window.clearInterval(autoTimer); }
  function restartAuto(){ startAuto(); }

  slider.addEventListener('pointerenter', stopAuto);
  slider.addEventListener('pointerleave', startAuto);

  startAuto();
})();

// Gallery lightbox
(function initLightbox(){
  const items = Array.from(document.querySelectorAll('.gallery-item'));
  const lb = document.getElementById('lightbox');
  if (!lb || items.length === 0) return;
  const img = lb.querySelector('img');
  const prev = lb.querySelector('.lb-prev');
  const next = lb.querySelector('.lb-next');
  const close = lb.querySelector('.lb-close');
  let index = 0;

  function open(i){
    index = (i + items.length) % items.length;
    const url = items[index].getAttribute('data-full');
    if (img && url) img.setAttribute('src', url);
    lb.classList.add('open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function hide(){
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }
  function showNext(){ open(index + 1); }
  function showPrev(){ open(index - 1); }

  items.forEach((a, i) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      open(i);
    });
  });
  next?.addEventListener('click', showNext);
  prev?.addEventListener('click', showPrev);
  close?.addEventListener('click', hide);
  lb.addEventListener('click', (e) => {
    if (e.target === lb) hide();
  });
  window.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') hide();
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
  });
})();
