// Mobile nav
const navToggle = document.getElementById('navToggle');
const nav = document.querySelector('.nav');
if (navToggle) {
  navToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });
}

// Smooth scroll
document.querySelectorAll('[data-scroll]').forEach(btn => {
  btn.addEventListener('click', (e) => {
    const target = btn.getAttribute('data-scroll');
    const el = document.querySelector(target);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  });
});

// Year
document.getElementById('year').textContent = new Date().getFullYear();

// Pricing toggle
const billToggle = document.getElementById('billToggle');
const priceGrid = document.querySelector('.price-grid');
if (billToggle) {
  const updatePrices = () => {
    const yearly = billToggle.checked;
    priceGrid.dataset.billing = yearly ? 'annual' : 'monthly';
    document.querySelectorAll('.price .amount').forEach(el => {
      const m = el.getAttribute('data-month');
      const y = el.getAttribute('data-year');
      el.textContent = yearly ? `$${y}` : `$${m}`;
    });
  };
  billToggle.addEventListener('change', updatePrices);
  updatePrices();
}

// Simple slider
(function () {
  const slider = document.getElementById('slider');
  if (!slider) return;
  const track = slider.querySelector('.slides');
  const slides = Array.from(track.children);
  let index = 0;

  function go(dir) {
    index = (index + dir + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
  }

  slider.querySelector('.prev').addEventListener('click', () => go(-1));
  slider.querySelector('.next').addEventListener('click', () => go(1));

  // auto-advance
  setInterval(() => go(1), 6000);
})();

// === Scroll animations ===
const scrollElements = document.querySelectorAll(".animate-on-scroll");

if (scrollElements.length > 0) {
  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target); // animate once
        }
      });
    },
    { threshold: 0.2 }
  );

  scrollElements.forEach(el => observer.observe(el));
}
