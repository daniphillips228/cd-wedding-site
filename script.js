/* ============================================================
   CHELSEA & DEREK — script.js
   ============================================================ */

/* ---------- NAV SCROLL STATE ---------- */
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });
}

/* ---------- MOBILE HAMBURGER ---------- */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
  // close on link click
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });
}

/* ---------- HERO PARALLAX ---------- */
const heroBg = document.getElementById('heroBg');
if (heroBg) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    heroBg.style.transform = `scale(1.04) translateY(${y * 0.35}px)`;
  }, { passive: true });
}

/* ---------- COUNTDOWN ---------- */
function updateCountdown() {
  // Wedding: July 31, 2027 at 4:00 PM Pacific
  const target = new Date('2027-07-31T16:00:00-07:00');
  const now = new Date();
  const diff = target - now;

  if (diff <= 0) {
    ['cd-days','cd-hours','cd-mins','cd-secs'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = '0';
    });
    return;
  }

  const days  = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins  = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const secs  = Math.floor((diff % (1000 * 60)) / 1000);

  const set = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val).padStart(2, '0');
  };
  set('cd-days',  days);
  set('cd-hours', hours);
  set('cd-mins',  mins);
  set('cd-secs',  secs);
}

updateCountdown();
setInterval(updateCountdown, 1000);

/* ---------- PAGE TRANSITIONS ---------- */
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href]');
  if (!link) return;
  // skip if inside a form
  if (e.target.closest('form')) return;
  const href = link.getAttribute('href');
  // skip hash-only, external, or blank-target links
  if (!href || href.startsWith('#') || href.startsWith('mailto:') || link.target === '_blank') return;
  e.preventDefault();
  document.body.style.transition = 'opacity 0.3s ease';
  document.body.style.opacity = '0';
  setTimeout(() => { window.location.href = href; }, 300);
});

/* ---------- WEDDING PARTY: color on phones ----------
   Phones have no hover, so instead each photo fades into color while it's
   in the middle band of the screen, and back to B&W as you scroll past. */
(function () {
  var photos = document.querySelectorAll('.party-photo');
  if (!photos.length || !('IntersectionObserver' in window)) return;
  if (window.matchMedia('(hover: hover)').matches) return;   // computers use hover instead
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { e.target.classList.toggle('in-color', e.isIntersecting); });
  }, { rootMargin: '-35% 0px -35% 0px' });
  photos.forEach(function (p) { io.observe(p); });
})();

/* ---------- OUR STORY CAROUSEL ---------- */
(function () {
  var track = document.getElementById('storyTrack');
  if (!track) return;
  var slides = track.querySelectorAll('.story-slide');
  var prev = document.getElementById('storyPrev');
  var next = document.getElementById('storyNext');
  var dotsBox = document.getElementById('storyDots');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var now = 0, goal = 0, ticking = false, settle;

  function step() { return slides[1].offsetLeft - slides[0].offsetLeft; }
  function go(i) {
    i = Math.max(0, Math.min(slides.length - 1, i));
    goal = i;
    track.scrollTo({ left: i * step(), behavior: calm ? 'auto' : 'smooth' });
  }
  var dots = Array.prototype.map.call(slides, function (s, i) {
    var d = document.createElement('button');
    d.type = 'button';
    d.className = 'story-dot';
    d.setAttribute('aria-label', 'Go to part ' + (i + 1));
    d.addEventListener('click', function () { go(i); });
    dotsBox.appendChild(d);
    return d;
  });
  function update() {
    ticking = false;
    now = Math.round(track.scrollLeft / step());
    dots.forEach(function (d, i) { d.setAttribute('aria-current', i === now ? 'true' : 'false'); });
    prev.disabled = now === 0;
    next.disabled = now === slides.length - 1;
  }
  track.addEventListener('scroll', function () {
    clearTimeout(settle);
    settle = setTimeout(function () { goal = now; }, 150);
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  prev.addEventListener('click', function () { go(goal - 1); });
  next.addEventListener('click', function () { go(goal + 1); });
  track.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(goal + 1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(goal - 1); }
  });
  update();
})();
