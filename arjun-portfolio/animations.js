// ============================================================
//  animations.js  –  Custom cursor, scroll effects, card tilt,
//                    scroll reveal, navbar, skill bars, back-to-top
// ============================================================

(function () {
  'use strict';

  /* ─── Custom Cursor ──────────────────────────────────────── */
  function initCursor() {
    if (window.matchMedia('(hover:none) and (pointer:coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;

    var dot  = document.getElementById('cursor-dot');
    var ring = document.getElementById('cursor-ring');
    if (!dot || !ring) return;

    var pending = { x: -100, y: -100 };
    var ringX = -100, ringY = -100;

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
      if (e.target.closest('a,button,[data-cursor]')) document.body.classList.add('cursor-hover');
    });
    document.addEventListener('mouseout', function(e) {
      if (e.target.closest('a,button,[data-cursor]')) document.body.classList.remove('cursor-hover');
    });

    (function loop() {
      dot.style.left  = pending.x + 'px';
      dot.style.top   = pending.y + 'px';
      ringX += (pending.x - ringX) * 0.12;
      ringY += (pending.y - ringY) * 0.12;
      ring.style.left = ringX + 'px';
      ring.style.top  = ringY + 'px';
      requestAnimationFrame(loop);
    })();
  }

  /* ─── Scroll progress bar ────────────────────────────────── */
  function initScrollProgress() {
    var bar = document.getElementById('scroll-progress');
    if (!bar) return;
    window.addEventListener('scroll', function() {
      var doc = document.documentElement;
      var pct = window.scrollY / (doc.scrollHeight - doc.clientHeight) * 100;
      bar.style.width = Math.min(pct, 100) + '%';
    }, { passive: true });
  }

  /* ─── Navbar ─────────────────────────────────────────────── */
  function initNavbar() {
    var nav        = document.getElementById('navbar');
    var links      = document.querySelectorAll('.nav-links a, .nav-mobile a');
    var hamburger  = document.getElementById('nav-hamburger');
    var mobileMenu = document.getElementById('nav-mobile');
    if (!nav) return;

    window.addEventListener('scroll', function() {
      nav.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });

    if (hamburger && mobileMenu) {
      hamburger.addEventListener('click', function() {
        mobileMenu.classList.toggle('open');
        hamburger.textContent = mobileMenu.classList.contains('open') ? '✕' : '☰';
      });
    }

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
    }, { threshold: 0.3 });

    sectionIds.forEach(function(id) {
      var el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    document.querySelectorAll('a[href^="#"]').forEach(function(a) {
      a.addEventListener('click', function(e) {
        var target = document.querySelector(this.getAttribute('href'));
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
          if (mobileMenu) mobileMenu.classList.remove('open');
          if (hamburger)  hamburger.textContent = '☰';
        }
      });
    });
  }

  /* ─── Scroll reveal ──────────────────────────────────────── */
  function initScrollReveal() {
    // ── SAFETY FALLBACK ──────────────────────────────────────
    // Force ALL reveal elements visible after 2.5 s regardless of
    // IntersectionObserver status. This guarantees content is never
    // permanently hidden on Vercel, mobile, or slow connections.
    var safetyTimer = setTimeout(function() {
      document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-scale').forEach(function(el) {
        el.classList.add('visible');
      });
    }, 2500);

    // If IntersectionObserver isn't supported, just show everything immediately
    if (!('IntersectionObserver' in window)) {
      clearTimeout(safetyTimer);
      document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-scale').forEach(function(el) {
        el.classList.add('visible');
      });
      return;
    }

    // Use a generous rootMargin so elements near/at the top of
    // the page trigger immediately when the page loads.
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.05,                    // fire as soon as 5% is visible
      rootMargin: '0px 0px 0px 0px',      // no negative margin — don't delay mobile
    });

    document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.reveal-scale').forEach(function(el) {
      observer.observe(el);
    });
  }

  /* ─── Skill bars ─────────────────────────────────────────── */
  function initSkillBars() {
    var bars = document.querySelectorAll('.skill-bar-fill');
    if (!bars.length) return;

    // Safety: show bars after 3 s even if observer doesn't fire
    setTimeout(function() {
      bars.forEach(function(fill) {
        if (!fill.style.width || fill.style.width === '0%') {
          fill.style.width = fill.getAttribute('data-pct') + '%';
        }
      });
    }, 3000);

    if (!('IntersectionObserver' in window)) {
      bars.forEach(function(fill) {
        fill.style.width = fill.getAttribute('data-pct') + '%';
      });
      return;
    }

    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.getAttribute('data-pct') + '%';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    bars.forEach(function(b) { observer.observe(b); });
  }

  /* ─── 3D Card tilt (desktop hover only) ─────────────────── */
  function initCardTilt() {
    // Skip on touch devices — tilt breaks tap interactions
    if (window.matchMedia('(hover:none) and (pointer:coarse)').matches) return;

    var cards = document.querySelectorAll('.skill-card,.project-card,[data-tilt]');
    cards.forEach(function(card) {
      card.addEventListener('mousemove', function(e) {
        var rect = card.getBoundingClientRect();
        var rotX = (((e.clientY - rect.top)  / rect.height) - 0.5) * -16;
        var rotY = (((e.clientX - rect.left) / rect.width)  - 0.5) *  16;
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
      btn.classList.toggle('visible', window.scrollY > 400);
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

  // main.js runs first (builds the DOM), then we init animations.
  // Use a small RAF delay to ensure main.js has finished painting.
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      requestAnimationFrame(function() { requestAnimationFrame(init); });
    });
  } else {
    requestAnimationFrame(function() { requestAnimationFrame(init); });
  }

})();
