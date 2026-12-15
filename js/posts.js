/* Falcon Eye — posts: list, single post, and the "write a post" editor.
   Posts are Markdown files in the /posts folder of the GitHub repository.
   Each file starts with a small header (front matter), for example:

   ---
   title: My first post
   date: 2026-12-15
   lang: en
   summary: One sentence shown on the posts list.
   ---
   The post text in **Markdown**.
*/
(function () {
  "use strict";

  var OWNER = "AliSaqer";
  var REPO = "alisaqer.github.io";
  var BRANCH = "main";

  var page = document.body.getAttribute("data-page");
  function lang() { return document.documentElement.lang === "ar" ? "ar" : "en"; }
  function t(k) { return (I18N[lang()] && I18N[lang()][k]) || I18N.en[k] || k; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  function isOwner() { try { return localStorage.getItem("fe-owner") === "1"; } catch (e) { return false; } }
  function ghUrl(action, file) { return "https://github.com/" + OWNER + "/" + REPO + "/" + action + "/" + BRANCH + "/posts/" + encodeURIComponent(file); }

  /* ---------- Front matter ---------- */
  function parsePost(text) {
    var meta = {}, body = text.replace(/^﻿/, "");
    var m = body.match(/^---\s*\r?\n([\s\S]*?)\r?\n---\s*\r?\n?/);
    if (m) {
      m[1].split(/\r?\n/).forEach(function (line) {
        var i = line.indexOf(":");
        if (i > 0) meta[line.slice(0, i).trim().toLowerCase()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, "");
      });
      body = body.slice(m[0].length);
    }
    return { meta: meta, body: body };
  }

  /* ---------- Small, safe Markdown renderer ---------- */
  function safeUrl(u) {
    u = String(u).trim();
    if (/^(https?:|mailto:)/i.test(u) || /^[\w./#?=&%~+-]+$/.test(u)) return u.replace(/"/g, "%22");
    return "#";
  }
  /* In the editor preview, files not uploaded yet are shown from the computer. */
  var mediaResolver = null;
  function mediaSrc(u) { var s = safeUrl(u); return (mediaResolver && mediaResolver(s)) || s; }
  var VIDEO_EXT = /\.(mp4|webm|mov|m4v|ogv)(\?.*)?$/i;
  var YT = /^(?:https?:\/\/)?(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([\w-]{11})/i;
  var VIMEO = /^(?:https?:\/\/)?(?:www\.)?vimeo\.com\/(\d+)/i;
  function embedHTML(url) {
    var m = url.match(YT);
    if (m) return '<figure class="media video-embed"><iframe src="https://www.youtube-nocookie.com/embed/' + m[1] + '" title="YouTube video" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe></figure>';
    m = url.match(VIMEO);
    if (m) return '<figure class="media video-embed"><iframe src="https://player.vimeo.com/video/' + m[1] + '" title="Vimeo video" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen></iframe></figure>';
    return "";
  }
  function mediaBlock(alt, u) {
    var src = mediaSrc(u), cap = alt ? "<figcaption>" + esc(alt) + "</figcaption>" : "";
    var emb = embedHTML(u.trim());
    if (emb) return emb.replace("</figure>", cap + "</figure>");
    if (VIDEO_EXT.test(u)) return '<figure class="media"><video controls preload="metadata" playsinline src="' + src + '"></video>' + cap + "</figure>";
    return '<figure class="media"><img src="' + src + '" alt="' + esc(alt) + '" loading="lazy">' + cap + "</figure>";
  }
  function inline(s) {
    var codes = [];
    s = s.replace(/`([^`]+)`/g, function (_, c) { codes.push(c); return "\u0000" + (codes.length - 1) + "\u0000"; });
    s = esc(s);
    s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, function (_, alt, u) { return '<img src="' + mediaSrc(u) + '" alt="' + alt + '" loading="lazy">'; });
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, txt, u) {
      var url = safeUrl(u), ext = /^https?:/i.test(url);
      return '<a href="' + url + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + txt + "</a>";
    });
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>");
    s = s.replace(/\u0000(\d+)\u0000/g, function (_, i) { return "<code>" + esc(codes[+i]) + "</code>"; });
    return s;
  }
  function markdown(src) {
    var lines = src.replace(/\r\n?/g, "\n").split("\n"), out = [], i = 0;
    while (i < lines.length) {
      var line = lines[i];
      if (/^```/.test(line)) {
        var buf = []; i++;
        while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
        i++; out.push("<pre><code>" + esc(buf.join("\n")) + "</code></pre>"); continue;
      }
      if (/^\s*$/.test(line)) { i++; continue; }
      var h = line.match(/^(#{1,4})\s+(.*)$/);
      if (h) { var n = Math.min(h[1].length + 1, 4); out.push("<h" + n + ">" + inline(h[2]) + "</h" + n + ">"); i++; continue; }
      if (/^(-{3,}|\*{3,})\s*$/.test(line)) { out.push("<hr>"); i++; continue; }
      var mm = line.trim().match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/);
      if (mm) { out.push(mediaBlock(mm[1], mm[2])); i++; continue; }
      if (YT.test(line.trim()) || VIMEO.test(line.trim())) { var em = embedHTML(line.trim()); if (em) { out.push(em); i++; continue; } }
      if (/^>\s?/.test(line)) {
        var q = [];
        while (i < lines.length && /^>\s?/.test(lines[i])) q.push(lines[i++].replace(/^>\s?/, ""));
        out.push("<blockquote>" + markdown(q.join("\n")) + "</blockquote>"); continue;
      }
      if (/^\s*([-*+])\s+/.test(line) || /^\s*\d+[.)]\s+/.test(line)) {
        var ordered = /^\s*\d+[.)]\s+/.test(line), items = [];
        var re = ordered ? /^\s*\d+[.)]\s+/ : /^\s*[-*+]\s+/;
        while (i < lines.length && re.test(lines[i])) items.push("<li>" + inline(lines[i++].replace(re, "")) + "</li>");
        out.push((ordered ? "<ol>" : "<ul>") + items.join("") + (ordered ? "</ol>" : "</ul>")); continue;
      }
      var p = [];
      while (i < lines.length && !/^\s*$/.test(lines[i]) && !/^(#{1,4}\s|```|>|\s*[-*+]\s|\s*\d+[.)]\s)/.test(lines[i]) &&
        !(p.length && (/^!\[[^\]]*\]\([^)\s]+\)$/.test(lines[i].trim()) || YT.test(lines[i].trim()) || VIMEO.test(lines[i].trim())))) p.push(lines[i++]);
      out.push('<p dir="auto">' + inline(p.join("\n")).replace(/\n/g, "<br>") + "</p>");
    }
    return out.join("\n");
  }

  function tp(pl, k) { return (I18N[pl] && I18N[pl][k]) || I18N.en[k] || k; }
  function fmtDate(d, pl) {
    var dt = new Date(d + "T00:00:00");
    if (isNaN(dt)) return esc(d || "");
    return dt.toLocaleDateString((pl || lang()) === "ar" ? "ar-EG" : "en-GB", { year: "numeric", month: "long", day: "numeric" });
  }
  function readMins(body) { return Math.max(1, Math.round(body.split(/\s+/).length / 200)); }

  /* ---------- Loading posts ---------- */
  /* posts/index.json is rebuilt automatically by a GitHub Action when a post is added.
     If it is missing, fall back to asking GitHub for the files in the posts folder. */
  function listFiles() {
    return fetch("posts/index.json?v=" + Date.now(), { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .catch(function () {
        return fetch("https://api.github.com/repos/" + OWNER + "/" + REPO + "/contents/posts?ref=" + BRANCH)
          .then(function (r) { return r.ok ? r.json() : []; })
          .then(function (items) {
            return items.filter(function (x) { return x.type === "file" && /\.md$/i.test(x.name); }).map(function (x) { return x.name; });
          })
          .catch(function () { return []; });
      });
  }
  function loadPost(name) {
    return fetch("posts/" + encodeURIComponent(name) + "?v=" + Date.now(), { cache: "no-store" }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    }).then(function (txt) {
      var p = parsePost(txt);
      p.slug = name.replace(/\.md$/i, "");
      p.meta.title = p.meta.title || p.slug.replace(/[-_]/g, " ");
      p.meta.date = p.meta.date || "";
      return p;
    });
  }

  /* ---------- Posts list ---------- */
  var allPosts = null, postFilter = "all";
  function renderList() {
    var box = document.getElementById("post-list");
    if (!box) return;
    if (!allPosts) { box.innerHTML = '<p class="muted">' + esc(t("posts.loading")) + "</p>"; return; }
    var list = allPosts.filter(function (p) { return postFilter === "all" || (p.meta.lang || "en") === postFilter; });
    if (!list.length) { box.innerHTML = '<div class="card"><p class="muted" style="margin:0">' + esc(t("posts.empty")) + "</p></div>"; return; }
    box.innerHTML = list.map(function (p) {
      var pl = p.meta.lang === "ar" ? "ar" : "en";
      return '<a class="card post-card reveal in" href="post.html?p=' + encodeURIComponent(p.slug) + '" lang="' + pl + '" dir="' + (pl === "ar" ? "rtl" : "ltr") + '">' +
        '<div class="post-meta"><span>' + fmtDate(p.meta.date, pl) + "</span><span>·</span><span>" + readMins(p.body) + " " + esc(tp(pl, "posts.min")) + '</span><span class="tag">' + (pl === "ar" ? "عربي" : "EN") + "</span></div>" +
        "<h3>" + esc(p.meta.title) + "</h3>" +
        (p.meta.summary ? '<p class="muted">' + esc(p.meta.summary) + "</p>" : "") +
        '<span class="go">' + esc(tp(pl, "posts.read")) + ' <span class="flip">→</span></span></a>';
    }).join("");
  }
  function initList() {
    var f = document.getElementById("post-filters");
    function drawFilters() {
      if (!f) return;
      f.innerHTML = [["all", "ui.all"], ["en", "posts.en"], ["ar", "posts.ar"]].map(function (o) {
        return '<button type="button" class="filter-btn" data-filter="' + o[0] + '" aria-pressed="' + (o[0] === postFilter) + '">' + esc(t(o[1])) + "</button>";
      }).join("");
    }
    drawFilters();
    if (f) f.addEventListener("click", function (e) {
      var b = e.target.closest(".filter-btn"); if (!b) return;
      postFilter = b.getAttribute("data-filter"); drawFilters(); renderList();
    });
    renderList();
    listFiles().then(function (names) {
      return Promise.all(names.map(function (n) { return loadPost(n).catch(function () { return null; }); }));
    }).then(function (posts) {
      allPosts = posts.filter(Boolean).sort(function (a, b) { return (b.meta.date || "").localeCompare(a.meta.date || ""); });
      renderList();
    });
    document.addEventListener("fe:lang", function () { drawFilters(); renderList(); });
  }

  /* ---------- Single post ---------- */
  function initPost() {
    var box = document.getElementById("post");
    var slug = new URLSearchParams(location.search).get("p") || "";
    if (!/^[\w.-]+$/.test(slug)) { box.innerHTML = '<p class="muted">' + esc(t("posts.notFound")) + "</p>"; return; }
    var current = null;
    function draw() {
      if (!current) return;
      var pl = current.meta.lang === "ar" ? "ar" : "en";
      box.setAttribute("lang", pl);
      box.setAttribute("dir", pl === "ar" ? "rtl" : "ltr");
      box.innerHTML =
        '<a class="back-link" href="posts.html"><span class="flip">←</span> ' + esc(tp(pl, "posts.back")) + "</a>" +
        "<h1>" + esc(current.meta.title) + "</h1>" +
        '<div class="post-meta"><span>' + fmtDate(current.meta.date, pl) + "</span><span>·</span><span>" + readMins(current.body) + " " + esc(tp(pl, "posts.min")) + "</span></div>" +
        '<div class="prose">' + markdown(current.body) + "</div>" +
        (isOwner() ?
          '<div class="owner-tools" lang="' + lang() + '" dir="' + (lang() === "ar" ? "rtl" : "ltr") + '">' +
            '<p class="hint">' + esc(t("posts.ownerNote")) + "</p>" +
            '<div class="btn-row">' +
              '<a class="btn btn-ghost" href="' + ghUrl("edit", slug + ".md") + '" target="_blank" rel="noopener">' + esc(t("posts.edit")) + "</a>" +
              '<a class="btn btn-danger" href="' + ghUrl("delete", slug + ".md") + '" target="_blank" rel="noopener">' + esc(t("posts.delete")) + "</a>" +
            "</div></div>" : "");
      document.title = current.meta.title + " · Falcon Eye";
    }
    loadPost(slug + ".md").then(function (p) { current = p; draw(); })
      .catch(function () { box.innerHTML = '<p class="muted">' + esc(t("posts.notFound")) + '</p><a href="posts.html">' + esc(t("posts.back")) + "</a>"; });
    document.addEventListener("fe:lang", draw);
  }

  /* ---------- Write a post ---------- */
  function slugify(s) {
    var base = String(s).toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "")
      .replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-").replace(/-+/g, "-").slice(0, 60);
    if (base) return base;
    var d = new Date();
    return "post-" + String(d.getHours()).padStart(2, "0") + String(d.getMinutes()).padStart(2, "0");
  }
  function initWrite() {
    var $ = function (id) { return document.getElementById(id); };
    var title = $("w-title"), date = $("w-date"), plang = $("w-lang"), summary = $("w-summary"), body = $("w-body"), slug = $("w-slug");
    date.value = new Date().toISOString().slice(0, 10);
    var slugTouched = false;
    slug.addEventListener("input", function () { slugTouched = true; update(); });

    var DRAFT = "fe-draft";
    var MEDIA_DIR = "posts/media/";
    var MAX_UPLOAD = 25 * 1024 * 1024; /* GitHub's limit for files added in the browser */
    var media = [];
    try {
      var d = JSON.parse(localStorage.getItem(DRAFT) || "null");
      if (d) { title.value = d.title || ""; summary.value = d.summary || ""; body.value = d.body || ""; plang.value = d.lang || "en"; if (d.slug) { slug.value = d.slug; slugTouched = true; } media = (d.media || []).map(function (m) { return { name: m.name, size: m.size, kind: m.kind, url: "" }; }); }
    } catch (e) {}

    function fileText() {
      return "---\ntitle: " + title.value.replace(/\n/g, " ").trim() +
        "\ndate: " + date.value +
        "\nlang: " + plang.value +
        "\nsummary: " + summary.value.replace(/\n/g, " ").trim() +
        "\n---\n\n" + body.value.trim() + "\n";
    }
    function fileName() { return date.value + "-" + (slug.value || "post") + ".md"; }
    function update() {
      if (!slugTouched) slug.value = slugify(title.value);
      var prev = $("w-preview");
      var pl = plang.value === "ar" ? "ar" : "en";
      prev.setAttribute("dir", pl === "ar" ? "rtl" : "ltr");
      prev.setAttribute("lang", pl);
      prev.innerHTML = "<h1>" + esc(title.value || t("write.untitled")) + "</h1>" +
        (summary.value ? '<p class="muted">' + esc(summary.value) + "</p>" : "") +
        '<div class="prose">' + markdown(body.value) + "</div>";
      $("w-filename").textContent = "posts/" + fileName();
      renderMedia();
      try { localStorage.setItem(DRAFT, JSON.stringify({ title: title.value, summary: summary.value, body: body.value, lang: plang.value, slug: slugTouched ? slug.value : "",
        media: media.map(function (m) { return { name: m.name, size: m.size, kind: m.kind }; }) })); } catch (e) {}
    }

    /* ---------- Images and videos ---------- */
    function mediaPath(name) { return MEDIA_DIR + encodeURIComponent(name).replace(/%2F/gi, "/"); }
    mediaResolver = function (src) {
      for (var i = 0; i < media.length; i++) if (media[i].url && src === mediaPath(media[i].name)) return media[i].url;
      return null;
    };
    function fmtSize(b) { return b > 1048576 ? (b / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(b / 1024)) + " KB"; }
    function renderMedia() {
      var box = $("w-media"), list = $("w-media-list");
      var used = media.filter(function (m) { return body.value.indexOf(mediaPath(m.name)) !== -1; });
      box.hidden = used.length === 0;
      list.innerHTML = used.map(function (m) {
        var big = m.size > MAX_UPLOAD;
        return '<li class="' + (big ? "too-big" : "") + '"><span class="mono" dir="ltr">' + esc(m.name) + "</span><span>" + fmtSize(m.size) +
          (big ? " · " + esc(t("write.tooBig")) : "") + "</span></li>";
      }).join("");
    }
    function insertAtCursor(txt) {
      var st = body.selectionStart, en = body.selectionEnd;
      var before = body.value.slice(0, st);
      var pre = before && !/\n\n$/.test(before) ? (/\n$/.test(before) ? "\n" : "\n\n") : "";
      body.setRangeText(pre + txt + "\n\n", st, en, "end");
      body.focus(); update();
    }
    function addFiles(files, kind) {
      var lines = [];
      Array.prototype.forEach.call(files, function (f) {
        var name = f.name.replace(/[\\/]/g, "-");
        var existing = media.filter(function (m) { return m.name === name; })[0];
        var item = existing || { name: name };
        item.size = f.size; item.kind = kind; item.url = URL.createObjectURL(f);
        if (!existing) media.push(item);
        if (f.size > MAX_UPLOAD) toast(t("write.tooBig") + ": " + name);
        var alt = name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
        lines.push("![" + alt + "](" + mediaPath(name) + ")");
      });
      if (lines.length) insertAtCursor(lines.join("\n\n"));
    }
    $("w-image-file").addEventListener("change", function (e) { addFiles(e.target.files, "image"); e.target.value = ""; });
    $("w-video-file").addEventListener("change", function (e) { addFiles(e.target.files, "video"); e.target.value = ""; });
    document.querySelector('[data-pick="image"]').addEventListener("click", function () { $("w-image-file").click(); });
    document.querySelector('[data-pick="video"]').addEventListener("click", function () { $("w-video-file").click(); });
    document.querySelector('[data-pick="youtube"]').addEventListener("click", function () { $("w-yt").hidden = false; $("w-yt-url").focus(); });
    $("w-yt-add").addEventListener("click", function () {
      var u = $("w-yt-url").value.trim();
      if (!YT.test(u) && !VIMEO.test(u)) { toast(t("write.badLink")); return; }
      insertAtCursor(u); $("w-yt-url").value = ""; $("w-yt").hidden = true;
    });
    $("w-yt-url").addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); $("w-yt-add").click(); } });
    $("w-upload").addEventListener("click", function () {
      window.open("https://github.com/" + OWNER + "/" + REPO + "/upload/" + BRANCH + "/" + MEDIA_DIR.replace(/\/$/, ""), "_blank", "noopener");
    });
    [title, date, plang, summary, body].forEach(function (el) { el.addEventListener("input", update); });
    update();

    /* toolbar */
    document.querySelectorAll("[data-md]").forEach(function (b) {
      b.addEventListener("click", function () {
        var kind = b.getAttribute("data-md"), s = body.selectionStart, e = body.selectionEnd, sel = body.value.slice(s, e);
        var map = {
          h: ["## ", "", "Heading"], b: ["**", "**", "bold"], i: ["*", "*", "italic"],
          link: ["[", "](https://)", "link text"],
          ul: ["- ", "", "item"], ol: ["1. ", "", "item"], quote: ["> ", "", "quote"], code: ["`", "`", "code"]
        }[kind];
        var txt = map[0] + (sel || map[2]) + map[1];
        body.setRangeText(txt, s, e, "end");
        body.focus(); update();
      });
    });

    function toast(msg) { document.dispatchEvent(new CustomEvent("fe:toast", { detail: msg })); }

    $("w-publish").addEventListener("click", function () {
      if (!title.value.trim() || !body.value.trim()) { toast(t("write.needTitle")); return; }
      var url = "https://github.com/" + OWNER + "/" + REPO + "/new/" + BRANCH +
        "?filename=" + encodeURIComponent("posts/" + fileName()) +
        "&value=" + encodeURIComponent(fileText()) +
        "&message=" + encodeURIComponent("New post: " + title.value.trim());
      if (url.length > 7500) {
        navigator.clipboard && navigator.clipboard.writeText(fileText());
        url = "https://github.com/" + OWNER + "/" + REPO + "/new/" + BRANCH + "?filename=" + encodeURIComponent("posts/" + fileName());
        toast(t("write.longPost"));
      }
      window.open(url, "_blank", "noopener");
    });
    $("w-copy").addEventListener("click", function () {
      if (navigator.clipboard) navigator.clipboard.writeText(fileText()).then(function () { toast(t("ui.copied")); });
    });
    $("w-download").addEventListener("click", function () {
      var a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([fileText()], { type: "text/markdown" }));
      a.download = fileName(); a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    });
    $("w-clear").addEventListener("click", function () {
      title.value = summary.value = body.value = ""; slug.value = ""; slugTouched = false; media = [];
      try { localStorage.removeItem(DRAFT); } catch (e) {}
      update();
    });
    document.addEventListener("fe:lang", update);
  }

  /* The "Write a post" button is hidden from visitors. It appears only in a browser
     where Ali has opened write.html once (bookmark: alisaqer.github.io/write.html).
     Publishing itself needs Ali's GitHub login with write access to the repository. */
  try {
    if (page === "write") localStorage.setItem("fe-owner", "1");
    var wl = document.getElementById("write-link");
    if (wl && localStorage.getItem("fe-owner") === "1") wl.hidden = false;
  } catch (e) {}

  if (page === "posts") initList();
  if (page === "post") initPost();
  if (page === "write") initWrite();
})();
