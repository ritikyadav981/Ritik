/* ============================================================
   CRAVINGS ELIMINATOR — SCRIPT.JS
   3D interactions, cursor, particles, reveal, form handling
   ============================================================ */

'use strict';

// ── LOADER ──────────────────────────────────────────────────
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => loader.classList.add('hidden'), 1200);
});

// ── CUSTOM CURSOR ───────────────────────────────────────────
const cursor   = document.getElementById('cursor');
const follower = document.getElementById('cursor-follower');

let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.1;
  followerY += (mouseY - followerY) * 0.1;
  follower.style.left = followerX + 'px';
  follower.style.top  = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

// Cursor hover effect
document.querySelectorAll('a, button, .menu-card, .about-card, .contact-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width  = '20px';
    cursor.style.height = '20px';
    cursor.style.background = 'var(--brown-warm)';
    follower.style.width  = '56px';
    follower.style.height = '56px';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width  = '10px';
    cursor.style.height = '10px';
    cursor.style.background = 'var(--accent)';
    follower.style.width  = '36px';
    follower.style.height = '36px';
  });
});

// ── PARTICLES ────────────────────────────────────────────────
const particleContainer = document.getElementById('particles');

function createParticle() {
  const p = document.createElement('div');
  p.className = 'particle';
  p.style.left    = Math.random() * 100 + 'vw';
  p.style.bottom  = '-10px';
  const size = Math.random() * 4 + 2;
  p.style.width   = size + 'px';
  p.style.height  = size + 'px';
  const duration  = Math.random() * 12 + 8;
  const delay     = Math.random() * 6;
  p.style.animationDuration = duration + 's';
  p.style.animationDelay   = delay + 's';
  p.style.opacity = (Math.random() * 0.4 + 0.1).toString();
  particleContainer.appendChild(p);
  setTimeout(() => p.remove(), (duration + delay) * 1000);
}

setInterval(createParticle, 600);

// ── NAVBAR SCROLL EFFECT ─────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ── HAMBURGER MENU ───────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// ── SCROLL REVEAL ────────────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── 3D TILT ON HERO CARD ─────────────────────────────────────
const hero3d = document.getElementById('hero3d');
if (hero3d) {
  document.addEventListener('mousemove', (e) => {
    const rect = hero3d.getBoundingClientRect();
    const cx   = rect.left + rect.width  / 2;
    const cy   = rect.top  + rect.height / 2;
    const dx   = (e.clientX - cx) / window.innerWidth  * 30;
    const dy   = (e.clientY - cy) / window.innerHeight * 30;
    hero3d.style.transform = `rotateY(${dx}deg) rotateX(${-dy}deg)`;
  });
}

// ── ORDER BUTTON FEEDBACK ────────────────────────────────────
document.querySelectorAll('.order-btn').forEach(btn => {
  btn.addEventListener('click', function () {
    const originalHTML = this.innerHTML;
    this.innerHTML = '✓ Added!';
    this.style.background = '#4caf50';
    this.style.color = '#fff';
    this.disabled = true;
    setTimeout(() => {
      this.innerHTML = originalHTML;
      this.style.background = '';
      this.style.color = '';
      this.disabled = false;
    }, 1800);
  });
});

// ── SMOOTH ACTIVE NAV LINK ───────────────────────────────────
const sections  = document.querySelectorAll('section[id]');
const navLinksA = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 140) {
      current = sec.getAttribute('id');
    }
  });
  navLinksA.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
});

// Active nav link style (inject CSS once)
const activeStyle = document.createElement('style');
activeStyle.textContent = '.nav-link.active { color: var(--accent); } .nav-link.active::after { width: 100%; }';
document.head.appendChild(activeStyle);

// ── CONTACT FORM ─────────────────────────────────────────────
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn  = this.querySelector('button[type="submit"]');
    const orig = btn.innerHTML;
    btn.innerHTML = '<span>Sent! ✓</span>';
    btn.style.background = '#4caf50';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = orig;
      btn.style.background = '';
      btn.disabled = false;
      contactForm.reset();
    }, 2500);
  });
}

// ── PARALLAX SHAPES ON SCROLL ────────────────────────────────
const shapes = document.querySelectorAll('.shape');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  shapes.forEach((shape, i) => {
    const speed = (i + 1) * 0.15;
    shape.style.transform = `translateY(${scrollY * speed}px)`;
  });
});

// ── NUMBER COUNT-UP ANIMATION ─────────────────────────────────
function countUp(el, target, suffix = '', duration = 1500) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent = Math.floor(start) + suffix;
    if (start >= target) clearInterval(timer);
  }, 16);
}

const statNums = document.querySelectorAll('.stat-num');
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el   = entry.target;
      const text = el.textContent.trim();
      if (text.includes('500'))  countUp(el, 500, '+');
      if (text.includes('50'))   countUp(el, 50,  '+');
      if (text.includes('4.9'))  { setTimeout(() => el.textContent = '4.9★', 800); }
      statsObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

statNums.forEach(el => statsObserver.observe(el));

// ── MENU CARD 3D TILT ─────────────────────────────────────────
document.querySelectorAll('.menu-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `translateY(-10px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg) scale(1.02)`;
    card.style.transition = 'transform 0.1s ease';
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s cubic-bezier(0.25,0.8,0.25,1)';
  });
});

// ── ABOUT CARD GLOW ON HOVER ──────────────────────────────────
document.querySelectorAll('.about-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(201,168,124,0.12), rgba(255,255,255,0.04))`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.background = '';
  });
});

console.log('%cCravings Eliminator 🍽 — by Ritik Rao', 'color:#c9a87c;font-size:14px;font-weight:bold;');