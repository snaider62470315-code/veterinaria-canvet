// ════════════════════════════════════════
// CANVET VETERINARIA — App JS
// ════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {

  // ── Navbar scroll effect ──
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  // ── Mobile hamburger menu ──
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close nav when clicking a link
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // Close on backdrop click
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target)) {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    }
  });

  // ── Particle generator in hero ──
  const particlesContainer = document.getElementById('particles');
  if (particlesContainer) {
    const paws = ['🐾', '🐶', '🐱', '💊', '⭐', '🦴'];
    const count = 18;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.textContent = paws[Math.floor(Math.random() * paws.length)];
      p.style.cssText = `
        position: absolute;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        font-size: ${8 + Math.random() * 14}px;
        opacity: ${0.04 + Math.random() * 0.08};
        animation: particleDrift ${6 + Math.random() * 12}s ease-in-out infinite ${Math.random() * 5}s;
        pointer-events: none; user-select: none;
      `;
      particlesContainer.appendChild(p);
    }

    // Inject keyframes if not already present
    if (!document.getElementById('particleStyle')) {
      const style = document.createElement('style');
      style.id = 'particleStyle';
      style.textContent = `
        @keyframes particleDrift {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          33% { transform: translateY(-20px) rotate(8deg); }
          66% { transform: translateY(10px) rotate(-5deg); }
        }
      `;
      document.head.appendChild(style);
    }
  }

  // ── Scroll-reveal for cards/sections ──
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = (entry.target.dataset.index || 0) * 120;
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.service-card, .trust-card').forEach(el => {
    observer.observe(el);
  });

  // ── Smooth active nav link highlight ──
  const sections = document.querySelectorAll('section[id], footer[id]');
  const navItems = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 100;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    navItems.forEach(a => {
      a.classList.remove('active-link');
      if (a.getAttribute('href') === `#${current}`) a.classList.add('active-link');
    });
  }, { passive: true });

  // ── WhatsApp button hover pulse effect ──
  const whatsappBtns = document.querySelectorAll(
    '#heroWhatsApp, #ctaWhatsApp, #footerWhatsApp, #navWhatsApp, #floatWhatsApp'
  );
  whatsappBtns.forEach(btn => {
    btn.addEventListener('mouseenter', () => btn.style.animation = 'none');
    btn.addEventListener('mouseleave', () => btn.style.animation = '');
  });

  // ── Scroll to top when logo clicked ──
  document.querySelectorAll('.nav-logo, .footer-logo').forEach(el => {
    el.addEventListener('click', (e) => {
      if (el.tagName === 'DIV') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  });

  // ── Active nav link CSS ──
  const navStyle = document.createElement('style');
  navStyle.textContent = `.active-link { color: var(--teal) !important; }`;
  document.head.appendChild(navStyle);

  console.log('🐾 Canvet Veterinaria — Web cargada con éxito.');
});
