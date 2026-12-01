// ============================================================
//  animations.js  –  Custom cursor, scroll effects, card tilt,
//                    scroll reveal, navbar, skill bars, back-to-top
// ============================================================

(function () {
  'use strict';

  /* ─── Custom Cursor ──────────────────────────────────────── */
  function initCursor() {
    // Touch device or reduced motion → skip
    if (window.matchMedia('(hover:none) and (pointer:coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;

    var dot  = document.getElementById('cursor-dot');
    var ring = document.getElementById('cursor-ring');
    if (!dot || !ring) return;

    var posX = -100, posY = -100;
    var ringX = -100, ringY = -100;
    var pending = { x: -100, y: -100 };
    var raf;

    document.addEventListener('mousemove', function(e) {
      pending.x = e.clientX;
      pending.y = e.clientY;
    }, { passive: true });

    document.addEventListener('mousedown', function() {
      document.body.classList.add('cursor-click');
    });
    document.addEventListener('mouseup', function() {
      document.body.classList.remove('cursor-click');
    });

    document.addEventListener('mouseover', function(e) {
      if (e.target.closest('a,button,[data-cursor]')) {
        document.body.classList.add('cursor-hover');
      }
    });
    document.addEventListener('mouseout', function(e) {
      if (e.target.closest('a,button,[data-cursor]')) {
        document.body.classList.remove('cursor-hover');
      }
    });

    function loop() {
      posX = pending.x;
      posY = pending.y;
      ringX += (posX - ringX) * 0.12;
      ringY += (posY - ringY) * 0.12;

      dot.style.left  = posX + 'px';
      dot.style.top   = posY + 'px';
      ring.style.left = ringX + 'px';
      ring.style.top  = ringY + 'px';

      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
  }

  /* ─── Scroll progress bar ────────────────────────────────── */
  function initScrollProgress() {
    var bar = document.getElementById('scroll-progress');
    if (!bar) return;
    window.addEventListener('scroll', function() {
      var doc  = document.documentElement;
      var pct  = window.scrollY / (doc.scrollHeight - doc.clientHeight) * 100;
      bar.style.width = Math.min(pct, 100) + '%';
    }, { passive: true });
  }

  /* ─── Navbar scroll state + active section ───────────────── */
  function initNavbar() {
    var nav   = document.getElementById('navbar');
    var links = document.querySelectorAll('.nav-links a, .nav-mobile a');
    var hamburger = document.getElementById('nav-hamburger');
    var mobileMenu = document.getElementById('nav-mobile');

    if (!nav) return;

    window.addEventListener('scroll', function() {
      if (window.scrollY > 20) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    }, { passive: true });

    // Hamburger toggle
    if (hamburger && mobileMenu) {
      hamburger.addEventListener('click', function() {
        mobileMenu.classList.toggle('open');
        hamburger.textContent = mobileMenu.classList.contains('open') ? '✕' : '☰';
      });
    }

    // Active section tracking
    var sectionIds = ['home','about','skills','projects','education','certifications','contact'];
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var id = entry.target.id;
          links.forEach(function(a) {
            a.classList.toggle('active', a.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { threshold: 0.4 });

    sectionIds.forEach(function(id) {
      var el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    // Smooth scroll on nav click
    document.querySelectorAll('a[href^="#"]').forEach(function(a) {
      a.addEventListener('click', function(e) {
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
          if (mobileMenu) mobileMenu.classList.remove('open');
          if (hamburger) hamburger.textContent = '☰';
        }
      });
    });
  }

  /* ─── Scroll reveal ──────────────────────────────────────── */
  function initScrollReveal() {
    var els = document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-scale');
    if (!els.length) return;

    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    els.forEach(function(el) { observer.observe(el); });
  }

  /* ─── Skill bar animation ────────────────────────────────── */
  function initSkillBars() {
    var bars = document.querySelectorAll('.skill-bar-fill');
    if (!bars.length) return;

    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var fill = entry.target;
          fill.style.width = fill.getAttribute('data-pct') + '%';
          observer.unobserve(fill);
        }
      });
    }, { threshold: 0.4 });

    bars.forEach(function(b) { observer.observe(b); });
  }

  /* ─── 3D Card tilt ───────────────────────────────────────── */
  function initCardTilt() {
    var cards = document.querySelectorAll('.skill-card,.project-card,[data-tilt]');
    cards.forEach(function(card) {
      card.addEventListener('mousemove', function(e) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var cx = rect.width  / 2;
        var cy = rect.height / 2;
        var rotX = ((y - cy) / cy) * -10;
        var rotY = ((x - cx) / cx) *  10;
        card.style.transform = 'perspective(700px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg) translateZ(12px)';
        card.style.boxShadow = '0 20px 50px rgba(139,92,246,.22)';
      });
      card.addEventListener('mouseleave', function() {
        card.style.transform = '';
        card.style.boxShadow = '';
      });
    });
  }

  /* ─── Back to top ────────────────────────────────────────── */
  function initBackTop() {
    var btn = document.getElementById('back-top');
    if (!btn) return;
    window.addEventListener('scroll', function() {
      if (window.scrollY > 400) btn.classList.add('visible');
      else btn.classList.remove('visible');
    }, { passive: true });
    btn.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ─── Init ───────────────────────────────────────────────── */
  function init() {
    initCursor();
    initScrollProgress();
    initNavbar();
    initScrollReveal();
    initSkillBars();
    initCardTilt();
    initBackTop();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
