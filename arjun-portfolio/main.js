// ============================================================
//  main.js  –  Renders all portfolio sections from data.js
// ============================================================

(function () {
  'use strict';

  /* ── helpers ── */
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }
  function icon(name) {
    // Simple SVG icons inline (no lucide dep needed for file://)
    var icons = {
      github: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12"/></svg>',
      linkedin: '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
      mail:   '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>',
      ext:    '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
      eye:    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
      dl:     '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
      map:    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
      award:  '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>',
      cal:    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
      heart:  '❤️',
      grad:   '🎓',
      send:   '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
    };
    return icons[name] || '';
  }

  /* ── Section heading helper ── */
  function sectionHeading(eyebrow, title, subtitle, centerClass) {
    var div = el('div', 'section-heading reveal' + (centerClass ? ' text-center' : ''));
    div.innerHTML =
      '<span class="section-eyebrow">' + eyebrow + '</span>' +
      '<h2 class="section-title' + (centerClass ? ' text-center' : '') + '">' + title + '</h2>' +
      '<div class="section-line' + (centerClass ? ' center' : '') + '"></div>' +
      (subtitle ? '<p class="section-sub' + (centerClass ? ' center' : '') + '">' + subtitle + '</p>' : '');
    return div;
  }

  /* ══════════════════════════════════════════════════════════
     HERO
  ══════════════════════════════════════════════════════════ */
  function buildHero() {
    var p = DATA.personal;
    var sec = document.getElementById('home');
    if (!sec) return;

    // CSS shapes (Three.js fallback)
    var shapes = el('div', 'css-shapes', '');
    shapes.id = 'css-shapes';
    shapes.innerHTML = '<div class="css-shape cs1"></div><div class="css-shape cs2"></div><div class="css-shape cs3"></div><div class="css-shape cs4"></div><div class="css-shape cs5"></div>';
    sec.appendChild(shapes);

    var overlay = el('div', 'hero-overlay');
    sec.appendChild(overlay);

    // Orbs
    ['hero-orb hero-orb-1','hero-orb hero-orb-2','hero-orb hero-orb-3'].forEach(function(c){
      sec.appendChild(el('div', c));
    });

    var inner = el('div', 'hero-inner container');

    // ── Left col ──
    var left = el('div', 'hero-left');

    // Badge
    var badge = el('div', 'hero-badge');
    badge.innerHTML = '<span class="hero-badge-dot"></span><span>Available for opportunities</span>';
    left.appendChild(badge);

    // Name
    var name = el('h1', 'hero-name');
    name.innerHTML = '<span class="white">Hi, I\'m </span><span class="gradient-text">' + p.firstName + '</span>';
    left.appendChild(name);

    left.appendChild(el('h2', 'hero-subtitle', p.title));
    left.appendChild(el('p', 'hero-tagline', p.tagline));

    // Buttons
    var btns = el('div', 'hero-btns');

    // ── View Resume ── opens Google Drive preview in new tab
    var viewBtn = el('a', 'btn btn-primary');
    viewBtn.href   = p.resumeViewUrl;
    viewBtn.target = '_blank';
    viewBtn.rel    = 'noopener noreferrer';
    viewBtn.setAttribute('aria-label', 'View resume PDF');
    viewBtn.innerHTML = icon('eye') + ' View Resume';
    btns.appendChild(viewBtn);

    // ── Download CV ── Google Drive direct-download link.
    // We use an <a> with the direct-download URL.
    // Note: Google Drive may show a "virus scan" interstitial for large files —
    // the visitor just needs to click "Download anyway" on that page.
    // Make sure your file sharing is set to "Anyone with the link – Viewer".
    var dlBtn = el('a', 'btn btn-outline');
    dlBtn.href   = p.resumeDownloadUrl;
    dlBtn.target = '_blank';          // opens the GDrive download/interstitial page
    dlBtn.rel    = 'noopener noreferrer';
    dlBtn.setAttribute('aria-label', 'Download resume PDF');
    // Try to suggest a filename via download attribute (works when same-origin; GDrive will
    // honour it on direct download). Keep target=_blank as fallback for CORS cases.
    dlBtn.download = p.resumeFilename;
    dlBtn.innerHTML = icon('dl') + ' Download CV';
    btns.appendChild(dlBtn);

    left.appendChild(btns);

    // Socials
    var socials = el('div', 'hero-socials');
    socials.innerHTML = '<span class="hero-socials-label">Find me on</span>';
    if (p.github) {
      var gh = el('a', 'social-link');
      gh.href = p.github; gh.target = '_blank'; gh.rel = 'noopener noreferrer';
      gh.setAttribute('aria-label','GitHub');
      gh.innerHTML = icon('github');
      socials.appendChild(gh);
    }
    if (p.linkedin) {
      var li = el('a', 'social-link');
      li.href = p.linkedin; li.target = '_blank'; li.rel = 'noopener noreferrer';
      li.setAttribute('aria-label','LinkedIn');
      li.innerHTML = icon('linkedin');
      socials.appendChild(li);
    }
    if (p.email) {
      var em = el('a', 'social-link');
      em.href = 'mailto:' + p.email;
      em.setAttribute('aria-label','Email');
      em.innerHTML = icon('mail');
      socials.appendChild(em);
    }
    left.appendChild(socials);

    // ── Right col – photo ──
    var photoWrap = el('div', 'hero-photo-wrap');
    var ring  = el('div', 'hero-photo-ring');
    var ringBg = el('div', 'hero-photo-bg');
    var circle = el('div', 'hero-photo-circle');

    var img = document.createElement('img');
    img.src = 'images/profile.jpg';
    img.alt = 'Arjun P';
    img.onerror = function() {
      this.style.display = 'none';
      circle.innerHTML = '<div class="hero-photo-fallback">A</div>';
    };
    circle.appendChild(img);

    var floatBadge = el('div', 'hero-badge-float');
    floatBadge.innerHTML = '<span>🎓</span><div><span>CSE Student</span><small>VTU · Batch 2029</small></div>';

    photoWrap.appendChild(ring);
    photoWrap.appendChild(ringBg);
    photoWrap.appendChild(circle);
    photoWrap.appendChild(floatBadge);

    inner.appendChild(left);
    inner.appendChild(photoWrap);

    // Scroll arrow
    var scrollBtn = el('button', 'hero-scroll');
    scrollBtn.setAttribute('aria-label','Scroll down');
    scrollBtn.innerHTML = 'SCROLL<div class="scroll-arrow">↓</div>';
    scrollBtn.addEventListener('click', function(){
      var aboutEl = document.getElementById('about');
      if (aboutEl) aboutEl.scrollIntoView({ behavior: 'smooth' });
    });

    sec.appendChild(inner);
    sec.appendChild(scrollBtn);
  }

  /* ══════════════════════════════════════════════════════════
     ABOUT
  ══════════════════════════════════════════════════════════ */
  function buildAbout() {
    var p = DATA.personal;
    var sec = document.getElementById('about');
    if (!sec) return;

    sec.appendChild(el('div','about-bg-blob b1'));
    sec.appendChild(el('div','about-bg-blob b2'));

    var wrap = el('div', 'section-pad container');
    wrap.appendChild(sectionHeading('About Me','Who I Am', p.bio));

    // Grid
    var grid = el('div','about-grid');

    // Left – text
    var left = el('div','');
    left.appendChild(el('p','about-bio reveal', p.bioExtended));
    var infos = [
      { icon:'📍', label:'Location', val: p.location },
      { icon:'✅', label:'Status',   val: 'Open to opportunities' },
      { icon:'💡', label:'Interests',val: 'Web Dev, AI, Embedded Systems' },
    ];
    infos.forEach(function(info){
      var row = el('div','about-info-item reveal');
      row.innerHTML = '<span class="about-info-icon">' + info.icon + '</span>' +
        '<span class="about-info-label">' + info.label + '</span>' +
        '<span class="about-info-val">' + info.val + '</span>';
      left.appendChild(row);
    });

    // Right – stats
    var right = el('div','');
    var stats = [
      { val:'8.3', label:'CGPA',         sub:'Out of 10', color:'#8B5CF6', bg:'rgba(139,92,246,.1)',  border:'rgba(139,92,246,.2)' },
      { val:'2+',  label:'Projects',     sub:'Completed', color:'#3B82F6', bg:'rgba(59,130,246,.1)',  border:'rgba(59,130,246,.2)' },
      { val:'1',   label:'Certification',sub:'Earned',    color:'#22D3EE', bg:'rgba(34,211,238,.1)',  border:'rgba(34,211,238,.2)' },
      { val:'2029',label:'Graduation',   sub:'Expected',  color:'#34D399', bg:'rgba(52,211,153,.1)',  border:'rgba(52,211,153,.2)' },
    ];
    stats.forEach(function(s){
      var row = el('div','about-stat reveal');
      var box = el('div','about-stat-box');
      box.style.background = s.bg;
      box.style.border = '2px solid ' + s.border;
      var valEl = el('div','about-stat-val', s.val);
      valEl.style.color = s.color;
      box.appendChild(valEl);
      row.appendChild(box);
      var text = el('div');
      text.appendChild(el('div','about-stat-label', s.label));
      text.appendChild(el('div','about-stat-sub',   s.sub));
      row.appendChild(text);
      right.appendChild(row);
    });

    grid.appendChild(left);
    grid.appendChild(right);
    wrap.appendChild(grid);

    // Highlight cards
    var cards = el('div','about-cards');
    var highlights = [
      { icon:'💻', title:'Developer',      desc:'Passionate about clean code and functional web experiences.',  grad:'linear-gradient(135deg,#8B5CF6,#3B82F6)' },
      { icon:'🎓', title:'Student',        desc:'Pursuing B.E. in CSE at PESITM Shivamogga under VTU.',         grad:'linear-gradient(135deg,#3B82F6,#22D3EE)' },
      { icon:'💡', title:'Problem Solver', desc:'I enjoy breaking complex problems into thoughtful solutions.',  grad:'linear-gradient(135deg,#FACC15,#FF9F43)' },
      { icon:'🛠️',title:'Creator',         desc:'From community portals to embedded systems — I build things.', grad:'linear-gradient(135deg,#EC4899,#FF6B6B)' },
    ];
    highlights.forEach(function(h){
      var card = el('div','about-card reveal');
      var iconBox = el('div','about-card-icon');
      iconBox.style.background = h.grad;
      iconBox.textContent = h.icon;
      card.appendChild(iconBox);
      card.appendChild(el('div','about-card-title', h.title));
      card.appendChild(el('div','about-card-desc',  h.desc));
      cards.appendChild(card);
    });
    wrap.appendChild(cards);

    sec.appendChild(wrap);
  }

  /* ══════════════════════════════════════════════════════════
     SKILLS
  ══════════════════════════════════════════════════════════ */
  function buildSkills() {
    var sec = document.getElementById('skills');
    if (!sec) return;

    sec.appendChild(el('div','skills-blob'));

    var wrap = el('div','section-pad container');
    wrap.appendChild(sectionHeading('Technical Skills','What I Work With','A focused set of technologies and tools I\'ve been learning and applying.'));

    DATA.skills.forEach(function(cat){
      var catDiv = el('div','skills-category reveal');

      var header = el('div','skills-cat-header');
      var dot = el('div','skills-cat-dot');
      dot.style.background = cat.gradient;
      var catLine = el('div','skills-cat-line');
      catLine.style.background = 'linear-gradient(90deg,' + cat.color + '30,transparent)';
      header.appendChild(dot);
      header.appendChild(el('div','skills-cat-title', cat.category));
      header.appendChild(catLine);
      catDiv.appendChild(header);

      var grid = el('div','skills-grid');
      cat.items.forEach(function(skill){
        var card = el('div','skill-card');
        // Top colour bar
        var topbar = document.createElement('style');
        // Apply via inline pseudo isn't possible; use border-top instead
        card.style.borderTop = '3px solid ' + cat.color;
        card.style.borderTopLeftRadius = '20px';
        card.style.borderTopRightRadius = '20px';

        card.appendChild(el('div','skill-icon', skill.icon));
        card.appendChild(el('div','skill-name', skill.name));

        var barWrap = el('div','skill-bar-wrap');
        var info = el('div','skill-bar-info');
        info.appendChild(el('span','skill-bar-label','Proficiency'));
        var pctEl = el('span','skill-bar-pct', skill.level + '%');
        pctEl.style.color = cat.color;
        info.appendChild(pctEl);
        barWrap.appendChild(info);

        var bg = el('div','skill-bar-bg');
        var fill = el('div','skill-bar-fill');
        fill.setAttribute('data-pct', skill.level);
        fill.style.background = cat.gradient;
        fill.style.boxShadow = '0 0 10px ' + cat.color + '60';
        bg.appendChild(fill);
        barWrap.appendChild(bg);
        card.appendChild(barWrap);
        grid.appendChild(card);
      });

      catDiv.appendChild(grid);
      wrap.appendChild(catDiv);
    });

    sec.appendChild(wrap);
  }

  /* ══════════════════════════════════════════════════════════
     PROJECTS
  ══════════════════════════════════════════════════════════ */
  function buildProjects() {
    var sec = document.getElementById('projects');
    if (!sec) return;

    var wrap = el('div','section-pad container');
    wrap.appendChild(sectionHeading('My Work','Featured Projects','Real projects I\'ve built — from web applications to embedded systems.'));

    var grid = el('div','projects-grid');

    DATA.projects.forEach(function(proj, i){
      var card = el('div','project-card reveal');

      // Top banner
      var top = el('div','project-card-top');
      top.style.background = proj.gradient;
      top.innerHTML = '<div class="project-card-top-deco1"></div><div class="project-card-top-deco2"></div>';

      var typeBadge = el('div','project-type-badge');
      typeBadge.innerHTML = '<span>⊞</span> ' + proj.type;
      top.appendChild(typeBadge);

      var num = el('div','project-num', String(i + 1).padStart(2,'0'));
      top.appendChild(num);
      card.appendChild(top);

      // Body
      var body = el('div','project-card-body');
      body.appendChild(el('h3','project-title', proj.title));
      body.appendChild(el('p','project-desc', proj.description));

      var tags = el('div','project-tags');
      proj.technologies.forEach(function(tech){
        var tag = el('span','project-tag', tech);
        tag.style.background = proj.accent + '18';
        tag.style.color = proj.accent;
        tag.style.border = '1px solid ' + proj.accent + '30';
        tags.appendChild(tag);
      });
      body.appendChild(tags);

      var links = el('div','project-links');
      if (proj.liveUrl) {
        var live = el('a','project-link project-link-primary');
        live.href = proj.liveUrl;
        live.target = '_blank';
        live.rel = 'noopener noreferrer';
        live.style.background = proj.gradient;
        live.innerHTML = icon('ext') + ' Live Demo';
        links.appendChild(live);
      }
      body.appendChild(links);
      card.appendChild(body);
      grid.appendChild(card);
    });

    wrap.appendChild(grid);
    sec.appendChild(wrap);
  }

  /* ══════════════════════════════════════════════════════════
     EDUCATION
  ══════════════════════════════════════════════════════════ */
  function buildEducation() {
    var sec = document.getElementById('education');
    if (!sec) return;

    var wrap = el('div','section-pad container');
    wrap.appendChild(sectionHeading('Education','Academic Journey','Building a strong foundation in computer science and engineering.'));

    DATA.education.forEach(function(edu){
      var row = el('div','edu-row reveal');

      // Timeline
      var tl = el('div','edu-timeline');
      var ico = el('div','edu-icon');
      ico.style.background = edu.gradient;
      ico.textContent = '🎓';
      tl.appendChild(ico);
      tl.appendChild(el('div','edu-line'));
      row.appendChild(tl);

      // Card
      var card = el('div','edu-card');
      var topbar = el('div','edu-card-topbar');
      topbar.style.background = edu.gradient;
      card.appendChild(topbar);

      var status = el('div','edu-status');
      status.innerHTML = '<div class="edu-status-dot"></div><span>' + edu.status + '</span>';
      card.appendChild(status);

      card.appendChild(el('h3','edu-degree', edu.degree));
      card.appendChild(el('div','edu-institution', edu.institution));
      card.appendChild(el('div','edu-university', edu.university));

      var meta = el('div','edu-meta');
      var metaItems = [
        { icon:'📍', text: edu.location },
        { icon:'📅', text: edu.startYear + ' – ' + edu.endYear },
        { icon:'🏅', text: 'CGPA: ' + edu.cgpa },
      ];
      metaItems.forEach(function(m){
        var item = el('div','edu-meta-item');
        item.innerHTML = '<span class="edu-meta-icon">' + m.icon + '</span>' + m.text;
        meta.appendChild(item);
      });
      card.appendChild(meta);

      // CGPA bar
      var barWrap = el('div','edu-bar-wrap');
      var barInfo = el('div','edu-bar-info');
      barInfo.appendChild(el('span','edu-bar-label','Academic Performance'));
      barInfo.appendChild(el('span','edu-bar-val', edu.cgpa));
      barWrap.appendChild(barInfo);
      var barBg = el('div','edu-bar-bg');
      var barFill = el('div','edu-bar-fill');
      barFill.style.width = edu.cgpaPct + '%';
      barBg.appendChild(barFill);
      barWrap.appendChild(barBg);
      card.appendChild(barWrap);

      // Tags
      var tags = el('div','edu-tags');
      edu.highlights.forEach(function(h){
        tags.appendChild(el('span','edu-tag', h));
      });
      card.appendChild(tags);

      row.appendChild(card);
      wrap.appendChild(row);
    });

    sec.appendChild(wrap);
  }

  /* ══════════════════════════════════════════════════════════
     CERTIFICATIONS
  ══════════════════════════════════════════════════════════ */
  function buildCertifications() {
    var sec = document.getElementById('certifications');
    if (!sec) return;

    var wrap = el('div','section-pad container');
    wrap.appendChild(sectionHeading('Certifications','Credentials Earned','Courses and certifications I\'ve completed.',true));

    var grid = el('div','cert-grid');

    DATA.certifications.forEach(function(cert){
      var card = el('div','cert-card reveal-scale');

      var top = el('div','cert-top');
      top.style.background = cert.gradient;
      top.innerHTML = '<div class="cert-top-deco1"></div><div class="cert-top-deco2"></div>';
      var topContent = el('div','cert-top-content');
      topContent.innerHTML = '<span class="cert-icon">' + cert.icon + '</span><span class="cert-badge-pill">Certificate</span>';
      top.appendChild(topContent);
      card.appendChild(top);

      var body = el('div','cert-body');
      body.appendChild(el('h3','cert-title', cert.title));

      var issuerRow = el('div','cert-issuer-row');
      var issuerEl = el('span','cert-issuer', cert.issuer);
      issuerEl.style.color = cert.accent;
      issuerRow.appendChild(issuerEl);
      issuerRow.appendChild(el('span','cert-dot','·'));
      issuerRow.appendChild(el('span','cert-date', cert.date));
      body.appendChild(issuerRow);

      var skills = el('div','cert-skills');
      cert.skills.forEach(function(s){
        var tag = el('span','cert-skill', s);
        tag.style.background = cert.accent + '14';
        tag.style.color = cert.accent;
        tag.style.border = '1px solid ' + cert.accent + '25';
        skills.appendChild(tag);
      });
      body.appendChild(skills);

      if (cert.credentialUrl) {
        var credLink = el('a','project-link project-link-primary');
        credLink.href = cert.credentialUrl;
        credLink.target = '_blank';
        credLink.rel = 'noopener noreferrer';
        credLink.style.background = cert.gradient;
        credLink.innerHTML = icon('ext') + ' View Credential';
        body.appendChild(credLink);
      }

      card.appendChild(body);
      grid.appendChild(card);
    });

    wrap.appendChild(grid);
    sec.appendChild(wrap);
  }

  /* ══════════════════════════════════════════════════════════
     CONTACT
  ══════════════════════════════════════════════════════════ */
  function buildContact() {
    var p = DATA.personal;
    var sec = document.getElementById('contact');
    if (!sec) return;

    sec.appendChild(el('div','contact-glow1'));
    sec.appendChild(el('div','contact-glow2'));

    var wrap = el('div','section-pad container');

    var headingTitle = '<span style="color:#fff">Let\'s Build Something <span style="background:linear-gradient(135deg,#8B5CF6,#22D3EE);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text">Amazing</span></span>';
    var headDiv = el('div','section-heading text-center reveal');
    headDiv.innerHTML =
      '<span class="section-eyebrow">Get In Touch</span>' +
      '<h2 class="section-title light">' + headingTitle + '</h2>' +
      '<div class="section-line center"></div>' +
      '<p class="section-sub center" style="color:rgba(255,255,255,.5)">I\'m always open to discussing projects, collaborations, or opportunities.</p>';
    wrap.appendChild(headDiv);

    var cards = el('div','contact-cards');
    var contactItems = [];
    if (p.email)    contactItems.push({ icon: icon('mail'),     label:'Email',    val: p.email,                                href:'mailto:'+p.email,     grad:'linear-gradient(135deg,#EC4899,#FF6B6B)', borderHover:'rgba(236,72,153,.5)' });
    if (p.github)   contactItems.push({ icon: icon('github'),   label:'GitHub',   val: p.github.replace('https://',''),       href: p.github,              grad:'linear-gradient(135deg,#8B5CF6,#3B82F6)', borderHover:'rgba(139,92,246,.5)' });
    if (p.linkedin) contactItems.push({ icon: icon('linkedin'), label:'LinkedIn', val: p.linkedin.replace('https://linkedin.com/in/',''), href: p.linkedin, grad:'linear-gradient(135deg,#3B82F6,#22D3EE)', borderHover:'rgba(59,130,246,.5)' });

    if (contactItems.length === 0) {
      var note = el('div','');
      note.style.cssText = 'text-align:center;padding:2rem;background:rgba(255,255,255,.05);border-radius:20px;border:1px solid rgba(255,255,255,.1);max-width:600px;margin:0 auto 3rem;';
      note.innerHTML = '<p style="color:rgba(255,255,255,.55)">Add your email, GitHub and LinkedIn in <code style="color:#C4B5FD;font-family:monospace">data.js</code></p>';
      wrap.appendChild(note);
    } else {
      contactItems.forEach(function(item){
        var card = el('a','contact-card reveal');
        card.href = item.href;
        if (!item.href.startsWith('mailto:')) { card.target = '_blank'; card.rel = 'noopener noreferrer'; }
        card.style.borderColor = 'rgba(255,255,255,.1)';
        card.onmouseover = function(){ this.style.borderColor = item.borderHover; };
        card.onmouseout  = function(){ this.style.borderColor = 'rgba(255,255,255,.1)'; };

        var iconBox = el('div','contact-card-icon');
        iconBox.style.background = item.grad;
        iconBox.innerHTML = item.icon;
        card.appendChild(iconBox);
        card.appendChild(el('div','contact-card-label', item.label));
        card.appendChild(el('div','contact-card-val',   item.val));
        cards.appendChild(card);
      });
      wrap.appendChild(cards);
    }

    // CTA
    var cta = el('div','contact-cta');
    var ctaBtn = el('a','btn');
    ctaBtn.href = p.email ? 'mailto:' + p.email : '#contact';
    ctaBtn.innerHTML = icon('send') + ' Say Hello';
    cta.appendChild(ctaBtn);
    var loc = el('div','contact-loc');
    loc.innerHTML = icon('map') + ' ' + p.location;
    cta.appendChild(loc);
    wrap.appendChild(cta);

    // ── Contact Form ──────────────────────────────────────
    var formWrap = el('div','cf-wrap reveal');

    var formHead = el('div','cf-head');
    formHead.innerHTML =
      '<h3 class="cf-title">Send Me a Message</h3>' +
      '<p class="cf-sub">Fill in the form and I\'ll get back to you as soon as possible.</p>';
    formWrap.appendChild(formHead);

    var form = document.createElement('form');
    form.id = 'contact-form';
    form.noValidate = true;
    form.setAttribute('autocomplete','on');

    // helper: build a field row
    function cfField(id, label, type, placeholder, isTextarea) {
      var group = el('div','cf-group');
      var lbl = document.createElement('label');
      lbl.htmlFor = id;
      lbl.className = 'cf-label';
      lbl.textContent = label;
      group.appendChild(lbl);

      var input;
      if (isTextarea) {
        input = document.createElement('textarea');
        input.rows = 5;
      } else {
        input = document.createElement('input');
        input.type = type || 'text';
      }
      input.id   = id;
      input.name = id;
      input.placeholder = placeholder;
      input.className = 'cf-input';
      input.required = true;

      var err = el('span','cf-error','');
      err.id = id + '-err';
      err.setAttribute('role','alert');

      group.appendChild(input);
      group.appendChild(err);
      return group;
    }

    // Two-column row for name + email
    var row1 = el('div','cf-row');
    row1.appendChild(cfField('cf_name',  'Full Name',      'text',  'Your full name'));
    row1.appendChild(cfField('cf_email', 'Gmail Address',  'email', 'your@gmail.com'));
    form.appendChild(row1);

    form.appendChild(cfField('cf_subject', 'Subject', 'text', 'What is this about?'));
    form.appendChild(cfField('cf_message', 'Message', null,   'Write your message here...', true));

    // Honeypot (spam trap — hidden from real users)
    var honey = el('div','cf-honey');
    var honeyInput = document.createElement('input');
    honeyInput.type = 'text';
    honeyInput.name = '_honey';
    honeyInput.tabIndex = -1;
    honeyInput.setAttribute('autocomplete','off');
    honey.appendChild(honeyInput);
    form.appendChild(honey);

    // Submit button
    var submitBtn = document.createElement('button');
    submitBtn.type = 'submit';
    submitBtn.id   = 'cf-submit';
    submitBtn.className = 'btn btn-primary cf-submit';
    submitBtn.innerHTML =
      '<span id="cf-btn-text">' + icon('send') + ' Send Message</span>' +
      '<span id="cf-btn-loading" style="display:none">' +
        '<svg class="cf-spinner" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>' +
        ' Sending…' +
      '</span>';
    form.appendChild(submitBtn);

    // Status message
    var statusMsg = el('div','cf-status','');
    statusMsg.id = 'cf-status';
    statusMsg.setAttribute('role','status');
    statusMsg.setAttribute('aria-live','polite');
    form.appendChild(statusMsg);

    formWrap.appendChild(form);
    wrap.appendChild(formWrap);

    sec.appendChild(wrap);
  }

  /* ══════════════════════════════════════════════════════════
     FOOTER
  ══════════════════════════════════════════════════════════ */
  function buildFooter() {
    var p = DATA.personal;
    var footer = document.getElementById('footer');
    if (!footer) return;

    footer.appendChild(el('div','footer-glow'));
    var inner = el('div','footer-inner container');

    var brand = el('div');
    brand.appendChild(el('div','footer-brand-name', 'Arjun P'));
    brand.appendChild(el('div','footer-brand-sub', 'Computer Science Engineer'));
    inner.appendChild(brand);

    var socials = el('div','footer-socials');
    if (p.github) {
      var gh = el('a','footer-social'); gh.href = p.github; gh.target='_blank'; gh.rel='noopener noreferrer'; gh.innerHTML = icon('github'); socials.appendChild(gh);
    }
    if (p.linkedin) {
      var li = el('a','footer-social'); li.href = p.linkedin; li.target='_blank'; li.rel='noopener noreferrer'; li.innerHTML = icon('linkedin'); socials.appendChild(li);
    }
    if (p.email) {
      var em = el('a','footer-social'); em.href = 'mailto:'+p.email; em.innerHTML = icon('mail'); socials.appendChild(em);
    }
    inner.appendChild(socials);
    footer.appendChild(inner);

    var year = new Date().getFullYear();
    var copy = el('div','footer-copy container');
    copy.innerHTML = '© ' + year + ' Arjun P — Built with ❤️ and lots of coffee';
    footer.appendChild(copy);
  }

  /* ══════════════════════════════════════════════════════════
     BOOT
  ══════════════════════════════════════════════════════════ */
  function boot() {
    buildHero();
    buildAbout();
    buildSkills();
    buildProjects();
    buildEducation();
    buildCertifications();
    buildContact();
    buildFooter();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
