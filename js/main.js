/* Falcon Eye — shared layout, language switch, theme and page rendering */
(function () {
  "use strict";

  var GITHUB_USER = "AliSaqer";
  var EMAIL = "alisaqer89@gmail.com";
  var PHONE_DISPLAY = "+972 599 636 176";
  var PHONE_LINK = "+972599636176";
  var CV_PDF = "assets/cv/Ali_Saqer_MEAL_Officer_CV.pdf";
  var CV_DOCX = "assets/cv/Ali_Saqer_MEAL_Officer_CV.docx";

  var ICON = {
    logo: '<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><path d="M4 24c5-8 12-13 20-13s15 5 20 13c-5 8-12 13-20 13S9 32 4 24z" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" style="color:var(--accent)"/><circle cx="24" cy="24" r="7" fill="var(--accent)"/><circle cx="26.5" cy="21.5" r="2.2" fill="var(--bg)"/><path d="M10 13c6-5 15-7 24-3" stroke="var(--accent-2)" stroke-width="2.5" stroke-linecap="round"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M5 21h14"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.6 22.4c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.2 1.2a11 11 0 0 1 5.8 0c2.2-1.5 3.2-1.2 3.2-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.5 11.5 0 0 0 12 .5z"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/></svg>',
    server: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="3" width="20" height="8" rx="2"/><rect x="2" y="13" width="20" height="8" rx="2"/><path d="M6 7h.01M6 17h.01"/></svg>',
    db: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5M3 12c0 1.7 4 3 9 3s9-1.3 9-3"/></svg>',
    mobile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/></svg>',
    repo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>',
    cap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 2 9 2 12 0v-5"/></svg>',
    award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M15.5 13 17 22l-5-3-5 3 1.5-9"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>',
    image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="14" height="14" rx="2"/><path d="m22 8-6 4 6 4z"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor"/></svg>',
    arrow: '<span class="flip" aria-hidden="true">→</span>'
  };

  var NAV = [
    { id: "home", href: "index.html", key: "nav.home" },
    { id: "mgmt", href: "management.html", key: "nav.mgmt" },
    { id: "it", href: "it.html", key: "nav.it" },
    { id: "cv", href: "cv.html", key: "nav.cv" },
    { id: "posts", href: "posts.html", key: "nav.posts" },
    { id: "contact", href: "contact.html", key: "nav.contact" }
  ];

  var store = {
    get: function (k, d) { try { return localStorage.getItem(k) || d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  var lang = store.get("fe-lang", "en");
  var theme = store.get("fe-theme", "dark");
  var page = document.body.getAttribute("data-page");

  function t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key; }
  function L(obj) { return obj ? (obj[lang] || obj.en) : ""; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  /* ---------- Layout ---------- */
  function renderHeader() {
    var el = document.getElementById("site-header");
    if (!el) return;
    var links = NAV.map(function (n) {
      return '<li><a href="' + n.href + '"' + (n.id === page ? ' aria-current="page"' : "") + ' data-i18n="' + n.key + '">' + t(n.key) + "</a></li>";
    }).join("");
    el.className = "site-header";
    el.innerHTML =
      '<a class="skip-link" href="#main" data-i18n="ui.skip">' + t("ui.skip") + "</a>" +
      '<nav class="container nav" aria-label="Main">' +
        '<a class="brand" href="index.html">' + ICON.logo + '<span>Falcon Eye<small data-i18n="brand.sub">' + t("brand.sub") + "</small></span></a>" +
        '<ul class="nav-links" id="nav-links">' + links + "</ul>" +
        '<div class="nav-tools">' +
          '<button class="icon-btn" id="lang-btn" type="button">' + ICON.globe + '<span data-i18n="ui.lang">' + t("ui.lang") + "</span></button>" +
          '<button class="icon-btn" id="theme-btn" type="button"></button>' +
          '<button class="icon-btn menu-btn" id="menu-btn" type="button" aria-expanded="false" aria-controls="nav-links">' + ICON.menu + "</button>" +
        "</div>" +
      "</nav>";

    document.getElementById("lang-btn").addEventListener("click", function () {
      setLang(lang === "en" ? "ar" : "en");
    });
    document.getElementById("theme-btn").addEventListener("click", function () {
      setTheme(theme === "dark" ? "light" : "dark");
    });
    var menuBtn = document.getElementById("menu-btn");
    menuBtn.addEventListener("click", function () {
      var ul = document.getElementById("nav-links");
      var open = ul.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  function renderFooter() {
    var el = document.getElementById("site-footer");
    if (!el) return;
    el.className = "site-footer";
    el.innerHTML =
      '<div class="container footer-row">' +
        "<span>© " + new Date().getFullYear() + ' Ali Saqer · Falcon Eye. <span data-i18n="footer.built">' + t("footer.built") + "</span></span>" +
        "<nav>" +
          '<a href="mailto:' + EMAIL + '">' + EMAIL + "</a>" +
          '<a href="https://github.com/' + GITHUB_USER + '" target="_blank" rel="noopener">GitHub</a>' +
          '<a href="https://github.com/' + GITHUB_USER + '/alisaqer.github.io" target="_blank" rel="noopener" data-i18n="footer.source">' + t("footer.source") + "</a>" +
        "</nav>" +
      "</div>";
  }

  function updateToolLabels() {
    var lb = document.getElementById("lang-btn");
    if (lb) { lb.setAttribute("aria-label", t("ui.langLabel")); lb.title = t("ui.langLabel"); }
    var tb = document.getElementById("theme-btn");
    if (tb) { tb.innerHTML = theme === "dark" ? ICON.sun : ICON.moon; tb.setAttribute("aria-label", t("ui.theme")); tb.title = t("ui.theme"); }
    var mb = document.getElementById("menu-btn");
    if (mb) mb.setAttribute("aria-label", t("ui.menu"));
  }

  /* ---------- Language and theme ---------- */
  function applyStatic() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    var titleKey = document.body.getAttribute("data-title");
    document.title = (titleKey ? t(titleKey) + " · " : "") + "Falcon Eye · " + (lang === "ar" ? "علي صقر" : "Ali Saqer");
    updateToolLabels();
  }

  function setLang(l) {
    lang = l;
    store.set("fe-lang", l);
    applyStatic();
    renderPage();
    document.dispatchEvent(new CustomEvent("fe:lang"));
  }

  function setTheme(th) {
    theme = th;
    store.set("fe-theme", th);
    document.documentElement.setAttribute("data-theme", th);
    updateToolLabels();
  }

  /* ---------- Building blocks ---------- */
  function timelineHTML(items) {
    return items.map(function (x) {
      return '<li class="tl-item reveal" data-track="' + x.track + '"><div class="card">' +
        '<div class="tl-head"><div><h3>' + esc(L(x.title)) + '</h3><div class="tl-org">' + esc(L(x.org)) + "</div></div>" +
        '<div style="text-align:end"><div class="tl-period">' + esc(L(x.period)) + '</div><span class="tag">' + esc(t(x.track === "it" ? "filter.it" : "filter.mgmt")) + "</span></div></div>" +
        "<ul>" + L(x.points).map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>" +
        "</div></li>";
    }).join("");
  }

  function chipsHTML(list, cls) {
    return list.map(function (s) { return '<li class="chip' + (cls ? " " + cls : "") + '">' + esc(s) + "</li>"; }).join("");
  }

  function setHTML(id, html) { var el = document.getElementById(id); if (el) el.innerHTML = html; }

  function filtersHTML(options, active) {
    return options.map(function (o) {
      return '<button type="button" class="filter-btn" data-filter="' + o.v + '" aria-pressed="' + (o.v === active ? "true" : "false") + '">' + esc(t(o.k)) + "</button>";
    }).join("");
  }

  function bindFilters(containerId, onPick) {
    var box = document.getElementById(containerId);
    if (!box) return;
    box.addEventListener("click", function (e) {
      var b = e.target.closest(".filter-btn");
      if (!b) return;
      box.querySelectorAll(".filter-btn").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
      onPick(b.getAttribute("data-filter"));
    });
  }

  /* ---------- Pages ---------- */
  var state = { cvTrack: "all", projCat: "all" };

  function renderHome() {
    var years = new Date().getFullYear() - 2016;
    setHTML("stats",
      stat(years + "+", "home.stat1") + stat(SITE.experience.length, "home.stat2") +
      stat(SITE.projects.length, "home.stat3") + stat("2", "home.stat4"));
    function stat(n, k) { return '<div class="stat reveal"><b>' + n + "</b><span>" + esc(t(k)) + "</span></div>"; }
    startTyping();
  }

  function renderMgmt() {
    setHTML("mgmt-timeline", timelineHTML(SITE.experience.filter(function (x) { return x.track === "mgmt"; })));
    setHTML("mgmt-skills", chipsHTML(L(SITE.mgmtSkills)));
    setHTML("mgmt-tools", chipsHTML(SITE.mgmtTools, "accent"));
  }

  function renderIT() {
    setHTML("it-timeline", timelineHTML(SITE.experience.filter(function (x) { return x.track === "it"; })));
    var icons = { net: ICON.server, web: ICON.code, data: ICON.db, mobile: ICON.mobile };
    setHTML("it-skills", SITE.itSkills.map(function (g) {
      return '<div class="card skill-group reveal"><h3>' + icons[g.key] + esc(L(g.title)) + '</h3><ul class="chips">' + chipsHTML(g.items) + "</ul></div>";
    }).join(""));
    setHTML("it-certs", SITE.certifications.filter(function (c) { return c.track === "it"; }).map(function (c) {
      return "<li>" + ICON.award + "<span>" + esc(L(c)) + "</span></li>";
    }).join(""));
    setHTML("project-filters", filtersHTML([
      { v: "all", k: "ui.all" }, { v: "php", k: "pfilter.php" }, { v: "web", k: "pfilter.web" },
      { v: "net", k: "pfilter.net" }, { v: "mobile", k: "pfilter.mobile" }, { v: "other", k: "pfilter.other" }
    ], state.projCat));
    renderProjects();
  }

  function renderProjects() {
    var list = SITE.projects.filter(function (p) { return state.projCat === "all" || p.cat === state.projCat; });
    setHTML("projects", list.map(function (p) {
      var url = "https://github.com/" + GITHUB_USER + "/" + p.repo;
      return '<article class="card project reveal' + (p.featured ? " featured" : "") + '">' +
        '<div class="project-top">' + ICON.repo + (p.featured ? '<span class="badge">' + esc(t("it.thisSite")) + "</span>" : "") +
        (p.status ? '<span class="status status-' + p.status + '"><span class="dot"></span>' + esc(t("status." + p.status)) + "</span>" : "") + "</div>" +
        '<h3 class="mono" dir="ltr">' + esc(p.repo) + "</h3>" +
        "<p>" + esc(L(p.desc)) + "</p>" +
        '<div class="meta"><span class="lang-dot" style="--c:' + p.color + '" dir="ltr">' + esc(p.lang) + "</span><span>" + p.year + "</span></div>" +
        '<div class="project-links"><a href="' + url + '" target="_blank" rel="noopener">' + esc(t("ui.viewCode")) + " " + ICON.arrow + "</a></div>" +
        "</article>";
    }).join(""));
    observeReveal();
  }

  function renderCV() {
    setHTML("cv-filters", filtersHTML([
      { v: "all", k: "ui.all" }, { v: "mgmt", k: "filter.mgmt" }, { v: "it", k: "filter.it" }
    ], state.cvTrack));
    renderCVTimeline();
    setHTML("cv-edu", SITE.education.map(function (e) {
      return '<li class="tl-item reveal" data-track="mgmt"><div class="card"><div class="tl-head"><div><h3>' + esc(L(e.degree)) +
        '</h3><div class="tl-org">' + esc(L(e.school)) + '</div></div><div class="tl-period">' + esc(L(e.period)) + "</div></div></div></li>";
    }).join(""));
    setHTML("cv-certs", SITE.certifications.map(function (c) { return "<li>" + ICON.award + "<span>" + esc(L(c)) + "</span></li>"; }).join(""));
    setHTML("cv-langs", SITE.languages.map(function (l) {
      return '<div class="reveal"><div style="display:flex;justify-content:space-between;gap:1rem"><strong>' + esc(L(l.name)) +
        '</strong><span class="muted">' + esc(L(l.level)) + '</span></div><div class="meter"><span style="width:' + l.pct + '%"></span></div></div>';
    }).join(""));
  }

  function renderCVTimeline() {
    var list = SITE.experience.filter(function (x) { return state.cvTrack === "all" || x.track === state.cvTrack; });
    setHTML("cv-timeline", timelineHTML(list));
    observeReveal();
  }

  function renderPage() {
    if (page === "post" || page === "write") { var cur = document.querySelector('.nav-links a[href="posts.html"]'); if (cur) cur.setAttribute("aria-current", "page"); }
    if (page === "home") renderHome();
    if (page === "mgmt") renderMgmt();
    if (page === "it") renderIT();
    if (page === "cv") renderCV();
    observeReveal();
  }

  /* ---------- Effects ---------- */
  var typingTimer;
  function startTyping() {
    var el = document.getElementById("typed");
    if (!el) return;
    clearTimeout(typingTimer);
    var text = t("home.typed"), i = 0;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { el.innerHTML = esc(text) + '<span class="cursor">&nbsp;</span>'; return; }
    (function step() {
      el.innerHTML = esc(text.slice(0, i)) + '<span class="cursor">&nbsp;</span>';
      if (i++ < text.length) typingTimer = setTimeout(step, 55);
    })();
  }

  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: 0.08 }) : null;
  function observeReveal() {
    document.querySelectorAll(".reveal:not(.in)").forEach(function (el) { io ? io.observe(el) : el.classList.add("in"); });
  }

  function toast(msg) {
    var el = document.querySelector(".toast");
    if (!el) { el = document.createElement("div"); el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
    el.textContent = msg;
    el.classList.add("show");
    setTimeout(function () { el.classList.remove("show"); }, 1600);
  }

  function bindCopy() {
    document.querySelectorAll("[data-copy]").forEach(function (b) {
      b.addEventListener("click", function (e) {
        e.preventDefault();
        var v = b.getAttribute("data-copy");
        if (navigator.clipboard) navigator.clipboard.writeText(v).then(function () { toast(t("ui.copied")); });
      });
    });
  }

  function fillConstants() {
    document.querySelectorAll("[data-fill]").forEach(function (el) {
      var k = el.getAttribute("data-fill");
      var map = { email: EMAIL, phone: PHONE_DISPLAY, github: "github.com/" + GITHUB_USER };
      el.textContent = map[k];
    });
    document.querySelectorAll("[data-href]").forEach(function (el) {
      var k = el.getAttribute("data-href");
      var map = { email: "mailto:" + EMAIL, phone: "tel:" + PHONE_LINK, whatsapp: "https://wa.me/" + PHONE_LINK.replace("+", ""),
        github: "https://github.com/" + GITHUB_USER, cvpdf: CV_PDF, cvdocx: CV_DOCX };
      el.setAttribute("href", map[k]);
    });
    document.querySelectorAll("[data-icon]").forEach(function (el) { el.innerHTML = ICON[el.getAttribute("data-icon")] || ""; });
  }

  /* ---------- Init ---------- */
  document.documentElement.setAttribute("data-theme", theme);
  renderHeader();
  renderFooter();
  fillConstants();
  applyStatic();
  renderPage();
  bindCopy();
  document.addEventListener("fe:toast", function (e) { toast(e.detail); });
  bindFilters("cv-filters", function (v) { state.cvTrack = v; renderCVTimeline(); });
  bindFilters("project-filters", function (v) { state.projCat = v; renderProjects(); });
})();
