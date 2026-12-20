/* ==========================================================================
   site.js - Shared site chrome
   Responsive navbar, tools dropdown, mobile menu, footer, related tools
   ========================================================================== */
(function () {
  'use strict';

  /* ===== SITE SETTINGS =====
   The AdSense script (ca-pub-4112678750934820) is pasted in every page's <head>.
   Consent: use Google's certified tool (AdSense > Privacy & messaging), so CONSENT_BANNER is false.
   Set CONSENT_BANNER=true only if you want the built-in banner, and then move the AdSense
   script out of the <head> and put your id in ADSENSE_CLIENT so ads load after Accept. */
  var ADSENSE_CLIENT = '';
  var CONSENT_BANNER = false;
  var THEME_KEY = 'cpi-theme';
  var CONSENT_KEY = 'cpi-consent';

  var ENGINEERING_URL = 'https://anurag24-26.github.io/anurag24codes/';

  var TOOLS = [
    { id: 'home', href: 'index.html', name: 'CPI Calculator',
      short: 'Calculate your CPI from subject credits and grades.' },
    { id: 'attendance', href: 'attendance.html', name: 'Attendance Calculator',
      short: 'Check attendance % and how many classes you can miss.' },
    { id: 'sgpa-cgpa', href: 'sgpa-cgpa.html', name: 'SGPA to CGPA',
      short: 'Combine semester SGPAs into a single CGPA.' },
    { id: 'cgpa-percentage', href: 'cgpa-percentage.html', name: 'CGPA Percentage',
      short: 'Convert CGPA to percentage with university formulas.' },
    { id: 'required-cgpa', href: 'required-cgpa.html', name: 'Required CGPA',
      short: 'Find the SGPA you need to reach a target CGPA.' },
    { id: 'grade-calculator', href: 'grade-calculator.html', name: 'Grade Calculator',
      short: 'Weighted marks to final percentage and grade.' }
  ];

  var PAGE = document.body.getAttribute('data-page') || '';
  var isTool = TOOLS.some(function (t) { return t.id === PAGE && t.id !== 'home'; });
  var isGuides = PAGE === 'guides' || PAGE === 'faq';

  var ICON_CAP =
    '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" ' +
    'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M12 4 2 9l10 5 10-5-10-5Z"/><path d="M6 11.5V16c0 1.4 2.7 3 6 3s6-1.6 6-3v-4.5"/>' +
    '<path d="M22 9v5"/></svg>';
  var ICON_CHEV =
    '<svg class="nav-chev" width="13" height="13" viewBox="0 0 24 24" fill="none" ' +
    'stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ' +
    'aria-hidden="true"><path d="m7 10 5 5 5-5"/></svg>';
  var ICON_OUT =
    '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M7 17 17 7M8 7h9v9"/></svg>';
  var ICON_UP =
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M12 19V5M5 12l7-7 7 7"/></svg>';

  var ICON_IG =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/>' +
    '<circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>';
  var ICON_YT =
    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.5 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1c.4-1.2.5-2.5.5-3.8s-.1-2.6-.5-3.8Z"/>' +
    '<path d="m10 9.5 5 2.5-5 2.5v-5Z" fill="currentColor" stroke="none"/></svg>';

  var LOGO_IMG = '<img src="logo.png" width="36" height="36" alt="" decoding="async">';
  var ICON_SUN =
    '<svg class="i-sun" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var ICON_MOON =
    '<svg class="i-moon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>';
  var THEME_BTN = '<button type="button" id="themeToggle" class="theme-toggle" aria-label="Switch to light mode" title="Switch theme">' + ICON_SUN + ICON_MOON + '</button>';

  function cur(active) { return active ? ' is-current" aria-current="page' : ''; }

  /* ---------- Navbar ---------- */
  function buildNav() {
    var menuItems = TOOLS.map(function (t) {
      return '<a href="' + t.href + '" class="' + (t.id === PAGE ? 'is-current' : '') + '">' +
        '<span class="nav-dd-name">' + t.name + '</span>' +
        '<span class="nav-dd-desc">' + t.short + '</span></a>';
    }).join('');

       var MINI = {
      'home': 'CPI Calculator', 'attendance': 'Attendance',
      'sgpa-cgpa': 'SGPA → CGPA', 'cgpa-percentage': 'CGPA → %',
      'required-cgpa': 'Required CGPA', 'grade-calculator': 'Grades'
    };
    var panelTools = TOOLS.map(function (t) {
      return '<a href="' + t.href + '" class="nav-chip' + (t.id === PAGE ? ' is-current' : '') + '">' +
        (MINI[t.id] || t.name) + '</a>';
    }).join('');

    return '' +
      '<div class="nav" id="nav">' +
        '<div class="nav-inner">' +
          '<a href="index.html" class="nav-brand" aria-label="CPI Calculator home">' +
            '<span class="nav-mark">' + LOGO_IMG + '</span>CPI Calculator' +
          '</a>' +

          '<nav class="nav-desktop" aria-label="Main navigation">' +
            '<a href="index.html" class="nav-item' + cur(PAGE === 'home') + '">Home</a>' +
            '<div class="nav-dd">' +
              '<button type="button" id="toolsToggle" class="nav-item' + (isTool ? ' is-current' : '') + '" ' +
                'aria-expanded="false" aria-controls="toolsMenu" aria-haspopup="true">Tools ' + ICON_CHEV + '</button>' +
              '<div id="toolsMenu" class="nav-dd-menu">' + menuItems + '</div>' +
            '</div>' +
            '<a href="guides.html" class="nav-item' + (isGuides ? ' is-current' : '') + '">Guides</a>' +
            '<a href="about.html" class="nav-item' + cur(PAGE === 'about') + '">About</a>' +
            '<a href="contact.html" class="nav-item' + cur(PAGE === 'contact') + '">Contact</a>' +
            '<a href="' + ENGINEERING_URL + '" class="nav-pill" target="_blank" rel="noopener noreferrer">' +
              'Engineering ' + ICON_OUT + '</a>' +
          '</nav>' +

          '<div class="nav-actions">' + THEME_BTN +
          '<button type="button" id="navToggle" class="nav-burger" aria-label="Open menu" ' +
            'aria-expanded="false" aria-controls="navPanel">' +
            '<span></span><span></span><span></span></button>' +
          '</div>' +
        '</div>' +

              '<div id="navPanel" class="nav-panel">' +
          '<nav class="nav-panel-inner" aria-label="Mobile navigation">' +
            '<p class="nav-panel-label">Tools</p>' +
            '<div class="nav-grid">' + panelTools + '</div>' +
            '<p class="nav-panel-label">Explore</p>' +
            '<div class="nav-grid nav-grid-3">' +
              '<a href="guides.html" class="nav-chip' + (isGuides ? ' is-current' : '') + '">Guides</a>' +
              '<a href="about.html" class="nav-chip' + (PAGE === 'about' ? ' is-current' : '') + '">About</a>' +
              '<a href="contact.html" class="nav-chip' + (PAGE === 'contact' ? ' is-current' : '') + '">Contact</a>' +
            '</div>' +
            '<a href="' + ENGINEERING_URL + '" class="nav-panel-cta" target="_blank" rel="noopener noreferrer">' +
              'Engineering Resources ' + ICON_OUT + '</a>' +
          '</nav>' +
        '</div>' +
      '</div>';
  }

  /* ---------- Navbar behaviour ---------- */
  function wireNav() {
    var nav = document.getElementById('nav');
    var toggle = document.getElementById('toolsToggle');
    var menu = document.getElementById('toolsMenu');
    var burger = document.getElementById('navToggle');
    if (!nav) return;

    function setMenu(open) {
      if (!menu || !toggle) return;
      menu.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    }
    function setPanel(open) {
      nav.classList.toggle('is-open', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }

    if (toggle && menu) {
      toggle.addEventListener('click', function (e) {
        e.stopPropagation();
        setMenu(!menu.classList.contains('is-open'));
      });
    }
    if (burger) {
      burger.addEventListener('click', function (e) {
        e.stopPropagation();
        setPanel(!nav.classList.contains('is-open'));
      });
    }

    document.addEventListener('click', function (e) {
      if (menu && !menu.contains(e.target) && !toggle.contains(e.target)) setMenu(false);
      if (!nav.contains(e.target)) setPanel(false);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (menu && menu.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
      if (nav.classList.contains('is-open')) { setPanel(false); burger.focus(); }
    });

    nav.querySelectorAll('.nav-panel a').forEach(function (a) {
      a.addEventListener('click', function () { setPanel(false); });
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 860) setPanel(false);
    });

    function onScroll() { nav.classList.toggle('is-scrolled', window.scrollY > 8); }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Footer ---------- */
  function buildFooter() {
    var toolLinks = TOOLS.map(function (t) {
      return '<li><a href="' + t.href + '">' + t.name + '</a></li>';
    }).join('');

    return '' +
      '<div class="ft">' +
        '<div class="ft-grid">' +
          '<div>' +
            '<a href="index.html" class="ft-brand"><span class="nav-mark">' + LOGO_IMG + '</span>CPI Calculator</a>' +
            '<p class="ft-blurb">Free, fast calculators for college students. Everything runs in your browser, so your marks are never uploaded.</p>' +
            '<div class="ft-social">' +
              '<a href="https://www.instagram.com/anurag24codes/" target="_blank" rel="noopener noreferrer me" aria-label="Instagram @anurag24codes">' + ICON_IG + '<span>Instagram</span></a>' +
              '<a href="https://www.youtube.com/@anurag24Tripathi" target="_blank" rel="noopener noreferrer me" aria-label="YouTube @anurag24Tripathi">' + ICON_YT + '<span>YouTube</span></a>' +
            '</div>' +
          '</div>' +
          '<div>' +
            '<h3 class="ft-title">Tools</h3>' +
            '<ul class="ft-list">' + toolLinks + '</ul>' +
          '</div>' +
          '<div>' +
            '<h3 class="ft-title">Explore</h3>' +
            '<ul class="ft-list">' +
              '<li><a href="guides.html">Guides</a></li>' +
              '<li><a href="faq.html">FAQ</a></li>' +
              '<li><a href="about.html">About</a></li>' +
              '<li><a href="contact.html">Contact</a></li>' +
              '<li><a href="' + ENGINEERING_URL + '" target="_blank" rel="noopener noreferrer">Engineering Resources ↗</a></li>' +
            '</ul>' +
          '</div>' +
          '<div>' +
            '<h3 class="ft-title">Legal</h3>' +
            '<ul class="ft-list">' +
              '<li><a href="privacy-policy.html">Privacy Policy</a></li>' +
              '<li><a href="terms.html">Terms &amp; Conditions</a></li>' +
              '<li><a href="disclaimer.html">Disclaimer</a></li>' +
              (CONSENT_BANNER ? '<li><button type="button" id="cookieSettings" class="ft-linkbtn">Cookie Settings</button></li>' : '') +
            '</ul>' +
          '</div>' +
        '</div>' +
        '<div class="ft-bottom">' +
          '<p style="margin:0">© ' + new Date().getFullYear() +
            ' CPI Calculator (cpicalculator.in) · Built by Anurag Tripathi · Made with <span class="ft-heart" aria-label="love">♥</span> for college students</p>' +
          '<button type="button" id="toTop" class="ft-top" aria-label="Back to top">' + ICON_UP + ' Back to top</button>' +
        '</div>' +
      '</div>';
  }

  /* ---------- Related tools ---------- */
  function buildRelated() {
    var others = TOOLS.filter(function (t) { return t.id !== PAGE; });
    return '' +
      '<h2 class="text-xs uppercase tracking-wider text-[var(--muted)] mb-2">More student tools</h2>' +
      '<div>' +
        others.map(function (t) {
          return '<a href="' + t.href + '" class="row-link text-sm">' +
            '<span>' + t.name + '</span>' +
            '<span class="text-[var(--muted)]" aria-hidden="true">→</span></a>';
        }).join('') +
      '</div>' +
      '<a href="' + ENGINEERING_URL + '" class="row-link text-sm" target="_blank" rel="noopener noreferrer">' +
        '<span>Engineering Resources</span>' +
        '<span class="text-[var(--muted)]" aria-hidden="true">↗</span></a>';
  }


  /* ---------- Theme ---------- */
  function currentTheme() { return document.documentElement.getAttribute('data-theme') || 'dark'; }
  function syncThemeBtn() {
    var b = document.getElementById('themeToggle');
    if (!b) return;
    var light = currentTheme() === 'light';
    b.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
    b.setAttribute('title', light ? 'Switch to dark mode' : 'Switch to light mode');
  }
  function setTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    try { localStorage.setItem(THEME_KEY, t); } catch (e) {}
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', t === 'light' ? '#ffffff' : '#000000');
    syncThemeBtn();
  }
  function wireTheme() {
    var b = document.getElementById('themeToggle');
    if (b) b.addEventListener('click', function () {
      setTheme(currentTheme() === 'light' ? 'dark' : 'light');
    });
    syncThemeBtn();
  }

  /* ---------- Consent + ads ---------- */
  function getConsent() { try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; } }
  function setConsent(v) { try { localStorage.setItem(CONSENT_KEY, v); } catch (e) {} }
  function loadAds() {
    if (!ADSENSE_CLIENT || window.__adsLoaded) return;
    window.__adsLoaded = true;
    var s = document.createElement('script');
    s.async = true;
    s.crossOrigin = 'anonymous';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(ADSENSE_CLIENT);
    document.head.appendChild(s);
  }
  function showBanner() {
    if (document.getElementById('consentBanner')) return;
    var d = document.createElement('div');
    d.id = 'consentBanner';
    d.className = 'cc';
    d.setAttribute('role', 'dialog');
    d.setAttribute('aria-label', 'Cookie consent');
    d.innerHTML =
      '<h2>Cookies and ads</h2>' +
      '<p>We use cookies from Google and partners to show ads that keep this site free. ' +
      'You can accept or reject non-essential cookies. Calculator inputs never leave your browser. ' +
      '<a href="privacy-policy.html">Privacy Policy</a></p>' +
      '<div class="cc-row">' +
        '<button type="button" class="cc-btn cc-yes" id="ccYes">Accept</button>' +
        '<button type="button" class="cc-btn cc-no" id="ccNo">Reject</button>' +
      '</div>';
    document.body.appendChild(d);
    document.getElementById('ccYes').addEventListener('click', function () {
      setConsent('granted'); d.remove(); loadAds();
    });
    document.getElementById('ccNo').addEventListener('click', function () {
      setConsent('denied'); d.remove();
    });
  }
  function wireConsent() {
    if (!CONSENT_BANNER) { loadAds(); return; }
    var c = getConsent();
    if (c === 'granted') loadAds();
    if (!c) showBanner();
    var cs = document.getElementById('cookieSettings');
    if (cs) cs.addEventListener('click', showBanner);
  }

  /* ---------- Mount ---------- */
  var header = document.getElementById('site-header');
  if (header) {
    header.innerHTML = buildNav();
    wireNav();
    wireTheme();
  }

  var footer = document.getElementById('site-footer');
  if (footer) {
    footer.innerHTML = buildFooter();
    var top = document.getElementById('toTop');
    if (top) top.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  wireConsent();

  var related = document.getElementById('related-tools');
  if (related) related.innerHTML = buildRelated();
})();