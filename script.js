/* =========================================================================
   LITTLE GLAMOUR STUDIO — MAIN SCRIPT
   Works with dresses.js (SITE, CATEGORIES, DRESSES).
   You normally do NOT need to edit this file.
   ========================================================================= */
(function () {
  "use strict";

  /* ---------------------------------------------------------------------
     1. HELPERS
     --------------------------------------------------------------------- */
  var LOCAL_KEY = "lgs_local_dresses_v1";
  var PAGE_SIZE = 8; // dresses shown before "Load more"

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function slugify(text) {
    return String(text || "")
      .toLowerCase().trim()
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-").replace(/-+/g, "-").replace(/^-|-$/g, "");
  }

  function getParam(name) {
    return new URLSearchParams(window.location.search).get(name) || "";
  }

  function siteUrl(path) {
    var base = (window.SITE_URL_OVERRIDE || (typeof SITE !== "undefined" ? SITE.url : "")).replace(/\/$/, "");
    return base + "/" + String(path || "").replace(/^\//, "");
  }

  function toast(msg) {
    var t = $("#toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "toast"; t.className = "toast"; t.setAttribute("role", "status");
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(function () { t.classList.remove("show"); }, 2600);
  }

  /* ---------------------------------------------------------------------
     2. DATA (dresses.js + this browser's local-storage test dresses)
     --------------------------------------------------------------------- */
  function getLocalDresses() {
    try {
      var data = JSON.parse(localStorage.getItem(LOCAL_KEY) || "[]");
      return Array.isArray(data) ? data : [];
    } catch (e) { return []; }
  }

  function saveLocalDresses(list) {
    // May throw QuotaExceededError — callers handle it.
    localStorage.setItem(LOCAL_KEY, JSON.stringify(list));
  }

  function getAllDresses() {
    var local = getLocalDresses().map(function (d) { d.local = true; return d; });
    var builtIn = (typeof DRESSES !== "undefined" ? DRESSES : []);
    return local.concat(builtIn);
  }

  function findDress(id) {
    var all = getAllDresses();
    for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i];
    return null;
  }

  function getCategory(slug) {
    var cats = (typeof CATEGORIES !== "undefined" ? CATEGORIES : []);
    for (var i = 0; i < cats.length; i++) if (cats[i].slug === slug) return cats[i];
    return null;
  }

  function catName(slug) {
    var c = getCategory(slug);
    return c ? c.name : "Dress Ideas";
  }

  function dressUrl(d) { return "dress.html?id=" + encodeURIComponent(d.id); }

  var COLOR_MAP = [
    ["dusty rose", "#d4a0a7"], ["blush", "#f4b8c5"], ["powder blue", "#b0d0ec"], ["sky blue", "#87ceeb"],
    ["navy", "#1f2a50"], ["royal blue", "#3557c4"], ["champagne", "#e8d3a0"], ["rainbow", "linear-gradient(90deg,#f9c5d1,#fff1a8,#b8e3d4,#c7e3f6)"],
    ["emerald", "#2f8f6a"], ["mint", "#a8e6cf"], ["lemon", "#fff176"], ["lilac", "#c8a8e9"], ["lavender", "#c9b6e4"],
    ["ivory", "#fffaf0"], ["cream", "#fff5e1"], ["beige", "#e8d8c3"], ["peach", "#ffc8a8"], ["coral", "#ff8a7a"],
    ["maroon", "#800020"], ["burgundy", "#7a1f3d"], ["fuchsia", "#d63384"], ["magenta", "#c2185b"], ["pink", "#f4a6b8"],
    ["rose", "#d98a9b"], ["red", "#d93a4a"], ["orange", "#f39a4b"], ["yellow", "#f9d65c"], ["gold", "#c9a45c"],
    ["silver", "#c0c0c0"], ["grey", "#9e9e9e"], ["gray", "#9e9e9e"], ["white", "#ffffff"], ["black", "#222222"],
    ["teal", "#2a9d8f"], ["green", "#4caf7a"], ["purple", "#8e5bb5"], ["blue", "#6fa8dc"], ["brown", "#8b5a3c"]
  ];
  function colorToCss(name) {
    var n = String(name || "").toLowerCase();
    for (var i = 0; i < COLOR_MAP.length; i++) if (n.indexOf(COLOR_MAP[i][0]) !== -1) return COLOR_MAP[i][1];
    return "#d98a9b";
  }

  /* ---------------------------------------------------------------------
     3. CARD + GRID RENDERING
     --------------------------------------------------------------------- */
  function cardHTML(d, index) {
    var w = d.width || 600, h = d.height || 800;
    var tag = d.local ? '<span class="tag-local" title="Saved only in this browser">Local test</span>'
      : (d.placeholder ? '<span class="tag-placeholder" title="Demo image — replace with your own photo">Placeholder</span>' : "");
    var loading = index < 2 ? 'fetchpriority="high"' : 'loading="lazy"';
    return '' +
      '<article class="card" style="animation-delay:' + Math.min(index % PAGE_SIZE, 8) * 50 + 'ms">' +
        tag +
        '<button type="button" class="card-zoom" data-zoom="' + esc(d.id) + '" aria-label="Zoom image: ' + esc(d.title) + '">&#x2922;</button>' +
        '<a class="card-media" href="' + dressUrl(d) + '">' +
          '<img src="' + esc(d.image) + '" alt="' + esc(d.alt || d.title) + '" width="' + w + '" height="' + h + '" ' + loading + ' decoding="async">' +
        '</a>' +
        '<div class="card-body">' +
          '<a class="card-cat" href="gallery.html?category=' + esc(d.category) + '">' + esc(catName(d.category)) + '</a>' +
          '<h3 class="card-title"><a href="' + dressUrl(d) + '">' + esc(d.title) + '</a></h3>' +
          '<div class="card-meta">' +
            '<span class="card-color"><span class="color-dot" style="background:' + colorToCss(d.color) + '"></span>' + esc(d.color) + '</span>' +
            '<a class="card-link" href="' + dressUrl(d) + '">View details &rarr;</a>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function renderGrid(el, list, append, startIndex) {
    if (!el) return;
    if (!append) el._list = [];
    el._list = (el._list || []).concat(list);
    var html = list.map(function (d, i) { return cardHTML(d, (startIndex || 0) + i); }).join("");
    if (append) el.insertAdjacentHTML("beforeend", html); else el.innerHTML = html;
  }

  // Zoom buttons in any grid open the lightbox with that grid's dresses
  document.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("[data-zoom]") : null;
    if (!btn) return;
    e.preventDefault();
    var grid = btn.closest(".masonry");
    var list = (grid && grid._list) || getAllDresses();
    var id = btn.getAttribute("data-zoom");
    var idx = 0;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) idx = i;
    Lightbox.open(list, idx);
  });

  /* ---------------------------------------------------------------------
     4. LIGHTBOX (zoom, next/prev, keyboard, swipe)
     --------------------------------------------------------------------- */
  var Lightbox = {
    el: null, list: [], index: 0, lastFocus: null,
    build: function () {
      if (this.el) return;
      var box = document.createElement("div");
      box.className = "lightbox"; box.id = "lightbox";
      box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Image viewer");
      box.innerHTML =
        '<button type="button" class="lb-btn lb-close" aria-label="Close">&times;</button>' +
        '<button type="button" class="lb-btn lb-prev" aria-label="Previous image">&#8249;</button>' +
        '<figure class="lightbox-figure"><img class="lightbox-img" alt=""><figcaption class="lightbox-caption"></figcaption></figure>' +
        '<button type="button" class="lb-btn lb-next" aria-label="Next image">&#8250;</button>';
      document.body.appendChild(box);
      this.el = box;
      var self = this;
      $(".lb-close", box).addEventListener("click", function () { self.close(); });
      $(".lb-prev", box).addEventListener("click", function () { self.step(-1); });
      $(".lb-next", box).addEventListener("click", function () { self.step(1); });
      $(".lightbox-img", box).addEventListener("click", function () { this.classList.toggle("zoomed"); });
      box.addEventListener("click", function (e) { if (e.target === box) self.close(); });
      document.addEventListener("keydown", function (e) {
        if (!box.classList.contains("open")) return;
        if (e.key === "Escape") self.close();
        if (e.key === "ArrowRight") self.step(1);
        if (e.key === "ArrowLeft") self.step(-1);
      });
      var startX = null;
      box.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
      box.addEventListener("touchend", function (e) {
        if (startX === null) return;
        var dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 50 && !$(".lightbox-img", box).classList.contains("zoomed")) self.step(dx < 0 ? 1 : -1);
        startX = null;
      });
    },
    open: function (list, index) {
      this.build();
      this.list = list && list.length ? list : [];
      this.index = index || 0;
      this.lastFocus = document.activeElement;
      this.show();
      this.el.classList.add("open");
      document.body.classList.add("no-scroll");
      $(".lb-close", this.el).focus();
      var many = this.list.length > 1;
      $(".lb-prev", this.el).style.display = many ? "" : "none";
      $(".lb-next", this.el).style.display = many ? "" : "none";
    },
    show: function () {
      var d = this.list[this.index];
      if (!d) return;
      var img = $(".lightbox-img", this.el);
      img.classList.remove("zoomed");
      img.src = d.image;
      img.alt = d.alt || d.title;
      $(".lightbox-caption", this.el).innerHTML =
        "<strong>" + esc(d.title) + "</strong> · " + esc(catName(d.category)) +
        ' · <a href="' + dressUrl(d) + '">View details</a>' +
        '<br><small>' + (this.index + 1) + " / " + this.list.length + " — tap image to zoom</small>";
    },
    step: function (dir) {
      if (!this.list.length) return;
      this.index = (this.index + dir + this.list.length) % this.list.length;
      this.show();
    },
    close: function () {
      if (!this.el) return;
      this.el.classList.remove("open");
      document.body.classList.remove("no-scroll");
      if (this.lastFocus && this.lastFocus.focus) this.lastFocus.focus();
    }
  };

  /* ---------------------------------------------------------------------
     5. COMMON (all pages): menu, footer year, back-to-top, active link
     --------------------------------------------------------------------- */
  function initCommon() {
    var toggle = $(".nav-toggle"), nav = $(".main-nav");
    if (toggle && nav) {
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
      $$("a", nav).forEach(function (a) {
        a.addEventListener("click", function () { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); });
      });
    }

    var page = document.body.getAttribute("data-page");
    $$(".main-nav a").forEach(function (a) {
      if (a.getAttribute("data-nav") === page) { a.classList.add("active"); a.setAttribute("aria-current", "page"); }
    });

    $$(".js-year").forEach(function (el) { el.textContent = new Date().getFullYear(); });

    // footer category links
    var fc = $("#footer-categories");
    if (fc && typeof CATEGORIES !== "undefined") {
      fc.innerHTML = CATEGORIES.slice(0, 6).map(function (c) {
        return '<li><a href="gallery.html?category=' + esc(c.slug) + '">' + esc(c.name) + "</a></li>";
      }).join("");
    }

    var topBtn = document.createElement("button");
    topBtn.className = "back-to-top"; topBtn.type = "button";
    topBtn.setAttribute("aria-label", "Back to top"); topBtn.innerHTML = "&#8593;";
    document.body.appendChild(topBtn);
    topBtn.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
    window.addEventListener("scroll", function () {
      topBtn.classList.toggle("show", window.scrollY > 600);
    }, { passive: true });
  }

  /* ---------------------------------------------------------------------
     6. HOMEPAGE
     --------------------------------------------------------------------- */
  function categoryCardsHTML() {
    var all = getAllDresses();
    return CATEGORIES.map(function (c) {
      var count = all.filter(function (d) { return d.category === c.slug; }).length;
      return '<a class="category-card" href="gallery.html?category=' + esc(c.slug) + '">' +
        '<span class="category-icon" aria-hidden="true">' + esc(c.icon || "👗") + '</span>' +
        '<h3>' + esc(c.name) + '</h3>' +
        '<span class="count">' + count + (count === 1 ? " idea" : " ideas") + '</span>' +
        '<p>' + esc(c.description) + '</p></a>';
    }).join("");
  }

  function initHome() {
    var all = getAllDresses();
    var featured = all.filter(function (d) { return d.featured; }).slice(0, 6);
    if (!featured.length) featured = all.slice(0, 6);
    var latest = all.slice().sort(function (a, b) { return String(b.date || "").localeCompare(String(a.date || "")); }).slice(0, 8);

    renderGrid($("#featured-grid"), featured);
    renderGrid($("#latest-grid"), latest);
    var cg = $("#category-grid");
    if (cg) cg.innerHTML = categoryCardsHTML();

    var collage = $("#hero-collage");
    if (collage) {
      collage.innerHTML = featured.slice(0, 2).map(function (d, i) {
        return '<a href="' + dressUrl(d) + '"><img src="' + esc(d.image) + '" alt="' + esc(d.alt || d.title) + '" width="' + (d.width || 600) + '" height="' + (d.height || 800) + '"' + (i === 0 ? ' fetchpriority="high"' : "") + "></a>";
      }).join("");
    }

    var form = $("#hero-search");
    if (form) form.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = $("input", form).value.trim();
      window.location.href = "gallery.html" + (q ? "?q=" + encodeURIComponent(q) : "");
    });

    var countEl = $("#total-count");
    if (countEl) countEl.textContent = all.length;
  }

  /* ---------------------------------------------------------------------
     7. GALLERY PAGE (filters, search, load more)
     --------------------------------------------------------------------- */
  function initGallery() {
    var grid = $("#gallery-grid"), chips = $("#filters"), input = $("#search-input"),
      clearBtn = $("#search-clear"), moreBtn = $("#load-more"), countEl = $("#result-count"),
      emptyEl = $("#empty-state"), titleEl = $("#gallery-title"), introEl = $("#gallery-intro");
    var state = { category: getParam("category"), q: getParam("q"), shown: PAGE_SIZE, list: [] };
    if (state.category && !getCategory(state.category)) state.category = "";
    var defaultTitle = titleEl ? titleEl.textContent : "", defaultIntro = introEl ? introEl.textContent : "";
    var defaultDocTitle = document.title;

    var all = getAllDresses();
    chips.innerHTML = '<button type="button" class="chip" data-cat="">All Dresses (' + all.length + ")</button>" +
      CATEGORIES.map(function (c) {
        var n = all.filter(function (d) { return d.category === c.slug; }).length;
        return '<button type="button" class="chip" data-cat="' + esc(c.slug) + '">' + esc(c.name) + " (" + n + ")</button>";
      }).join("");
    input.value = state.q;

    function matches(d) {
      if (state.category && d.category !== state.category) return false;
      if (!state.q) return true;
      var hay = [d.title, d.color, d.description, d.alt, catName(d.category)].join(" ").toLowerCase();
      return state.q.toLowerCase().split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
    }

    function updateUrl() {
      var p = new URLSearchParams();
      if (state.category) p.set("category", state.category);
      if (state.q) p.set("q", state.q);
      var qs = p.toString();
      history.replaceState(null, "", "gallery.html" + (qs ? "?" + qs : ""));
    }

    function updateHeading() {
      var c = getCategory(state.category);
      if (c) {
        titleEl.textContent = c.name;
        introEl.textContent = c.description;
        document.title = c.name + " – Girls Dress Ideas | " + SITE.name;
      } else {
        titleEl.textContent = defaultTitle;
        introEl.textContent = defaultIntro;
        document.title = defaultDocTitle;
      }
    }

    function render() {
      state.list = getAllDresses().filter(matches);
      var visible = state.list.slice(0, state.shown);
      renderGrid(grid, visible);
      emptyEl.classList.toggle("hidden", state.list.length > 0);
      moreBtn.classList.toggle("hidden", state.shown >= state.list.length);
      countEl.textContent = state.list.length
        ? "Showing " + visible.length + " of " + state.list.length + " dress idea" + (state.list.length === 1 ? "" : "s")
        : "";
      clearBtn.classList.toggle("show", !!state.q);
      $$(".chip", chips).forEach(function (ch) {
        var on = ch.getAttribute("data-cat") === state.category;
        ch.classList.toggle("active", on);
        ch.setAttribute("aria-pressed", on ? "true" : "false");
      });
      updateHeading();
      updateUrl();
    }

    chips.addEventListener("click", function (e) {
      var ch = e.target.closest(".chip");
      if (!ch) return;
      state.category = ch.getAttribute("data-cat");
      state.shown = PAGE_SIZE;
      render();
    });

    var timer;
    input.addEventListener("input", function () {
      clearTimeout(timer);
      timer = setTimeout(function () { state.q = input.value.trim(); state.shown = PAGE_SIZE; render(); }, 250);
    });
    $("#search-form").addEventListener("submit", function (e) {
      e.preventDefault(); state.q = input.value.trim(); state.shown = PAGE_SIZE; render();
    });
    clearBtn.addEventListener("click", function () { input.value = ""; state.q = ""; state.shown = PAGE_SIZE; render(); input.focus(); });
    $("#reset-filters").addEventListener("click", function () {
      input.value = ""; state.q = ""; state.category = ""; state.shown = PAGE_SIZE; render();
    });

    moreBtn.addEventListener("click", function () {
      var start = state.shown;
      state.shown += PAGE_SIZE;
      var next = state.list.slice(start, state.shown);
      renderGrid(grid, next, true, start);
      moreBtn.classList.toggle("hidden", state.shown >= state.list.length);
      countEl.textContent = "Showing " + Math.min(state.shown, state.list.length) + " of " + state.list.length + " dress ideas";
    });

    render();
  }

  /* ---------------------------------------------------------------------
     8. DRESS DETAIL PAGE (meta tags, schema, share, related)
     --------------------------------------------------------------------- */
  function setMeta(selector, attr, value) {
    var el = $(selector);
    if (!el && selector.indexOf("canonical") !== -1) {
      el = document.createElement("link");
      el.rel = "canonical";
      document.head.appendChild(el);
    }
    if (el) el.setAttribute(attr, value);
  }

  function initDress() {
    var id = getParam("id");
    var d = id ? findDress(id) : null;
    var wrap = $("#dress-detail"), notFound = $("#dress-not-found");

    if (!d) {
      wrap.classList.add("hidden");
      notFound.classList.remove("hidden");
      document.title = "Dress Not Found | " + SITE.name;
      var robots = document.createElement("meta");
      robots.name = "robots"; robots.content = "noindex";
      document.head.appendChild(robots);
      renderGrid($("#notfound-grid"), getAllDresses().slice(0, 4));
      return;
    }

    var cat = getCategory(d.category);
    var pageUrl = siteUrl(dressUrl(d));
    var imgAbs = d.local ? siteUrl("images/brand/og-cover.png") : siteUrl(d.image);
    var shortDesc = (d.description || "").slice(0, 155);
    var title = d.title + " – " + catName(d.category) + " Idea | " + SITE.name;

    // --- SEO: title, description, canonical, Open Graph, Twitter
    document.title = title;
    setMeta('meta[name="description"]', "content", shortDesc);
    setMeta('link[rel="canonical"]', "href", pageUrl);
    setMeta('meta[property="og:title"]', "content", d.title + " | " + SITE.name);
    setMeta('meta[property="og:description"]', "content", shortDesc);
    setMeta('meta[property="og:url"]', "content", pageUrl);
    setMeta('meta[property="og:image"]', "content", imgAbs);
    setMeta('meta[property="og:image:alt"]', "content", d.alt || d.title);
    setMeta('meta[name="twitter:title"]', "content", d.title);
    setMeta('meta[name="twitter:description"]', "content", shortDesc);
    setMeta('meta[name="twitter:image"]', "content", imgAbs);

    // --- Content
    $("#bc-category").textContent = catName(d.category);
    $("#bc-category").href = "gallery.html?category=" + encodeURIComponent(d.category);
    $("#bc-title").textContent = d.title;

    var img = $("#dress-image");
    img.src = d.image;
    img.alt = d.alt || d.title;
    img.width = d.width || 600;
    img.height = d.height || 800;
    $("#dress-tag").innerHTML = d.local ? '<span class="tag-local">Local test</span>' : (d.placeholder ? '<span class="tag-placeholder">Placeholder</span>' : "");

    $("#dress-title").textContent = d.title;
    $("#dress-category").innerHTML = '<a href="gallery.html?category=' + esc(d.category) + '">' + esc(catName(d.category)) + "</a>";
    $("#dress-color").innerHTML = '<span class="color-dot" style="background:' + colorToCss(d.color) + '"></span> ' + esc(d.color);
    $("#dress-description").textContent = d.description || "";
    $("#dress-cat-eyebrow").textContent = catName(d.category);
    $("#dress-cat-text").textContent = cat ? cat.description : "";
    $("#dress-more-link").href = "gallery.html?category=" + encodeURIComponent(d.category);
    $("#dress-more-link").textContent = "More " + catName(d.category);

    var openZoom = function () { Lightbox.open([d], 0); };
    $("#dress-zoom").addEventListener("click", function (e) { e.stopPropagation(); openZoom(); });
    $("#dress-media").addEventListener("click", openZoom);

    // --- Share buttons
    var shareText = d.title + " – " + catName(d.category) + " inspiration from " + SITE.name;
    $("#share-pinterest").href = "https://www.pinterest.com/pin/create/button/?url=" + encodeURIComponent(pageUrl) +
      "&media=" + encodeURIComponent(imgAbs) + "&description=" + encodeURIComponent(shareText);
    $("#share-facebook").href = "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(pageUrl);
    $("#share-copy").addEventListener("click", function () {
      var link = window.location.protocol.indexOf("http") === 0 ? window.location.href : pageUrl;
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(link).then(function () { toast("Link copied!"); }, function () { window.prompt("Copy this link:", link); });
      } else {
        window.prompt("Copy this link:", link);
      }
    });

    // --- Related: same category first, then others
    var all = getAllDresses().filter(function (x) { return x.id !== d.id; });
    var same = all.filter(function (x) { return x.category === d.category; });
    var other = all.filter(function (x) { return x.category !== d.category; });
    renderGrid($("#related-grid"), same.concat(other).slice(0, 6));

    // --- Structured data (Google Images + breadcrumbs)
    var schema = [
      {
        "@context": "https://schema.org",
        "@type": "ImageObject",
        "name": d.title,
        "description": d.description,
        "contentUrl": imgAbs,
        "url": pageUrl,
        "caption": d.alt || d.title,
        "creditText": SITE.name,
        "creator": { "@type": "Organization", "name": SITE.name },
        "copyrightNotice": "© " + SITE.name,
        "license": siteUrl("disclaimer.html"),
        "acquireLicensePage": siteUrl("contact.html"),
        "datePublished": d.date || undefined
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": siteUrl("") },
          { "@type": "ListItem", "position": 2, "name": catName(d.category), "item": siteUrl("gallery.html?category=" + d.category) },
          { "@type": "ListItem", "position": 3, "name": d.title, "item": pageUrl }
        ]
      }
    ];
    var s = document.createElement("script");
    s.type = "application/ld+json";
    s.textContent = JSON.stringify(schema);
    document.head.appendChild(s);
  }

  /* ---------------------------------------------------------------------
     9. CONTACT FORM
     Works automatically on Netlify (Netlify Forms). On any other host
     (e.g. GitHub Pages) it opens the visitor's email app instead.
     --------------------------------------------------------------------- */
  function initContact() {
    var form = $("#contact-form");
    if (!form) return;
    var status = $("#form-status");
    $$(".js-email").forEach(function (a) { a.href = "mailto:" + SITE.email; a.textContent = SITE.email; });

    function show(msg, ok) {
      status.textContent = msg;
      status.className = "form-status show " + (ok ? "ok" : "err");
    }

    function mailtoFallback(data) {
      var body = "Name: " + data.get("name") + "\nEmail: " + data.get("email") + "\n\n" + data.get("message");
      window.location.href = "mailto:" + SITE.email + "?subject=" + encodeURIComponent(data.get("subject") || "Message from website") +
        "&body=" + encodeURIComponent(body);
      show("Your email app has been opened with your message. Please press Send there.", true);
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var data = new FormData(form);
      if (data.get("bot-field")) return; // spam trap
      var btn = $("button[type=submit]", form);
      btn.disabled = true; btn.textContent = "Sending…";

      if (window.location.protocol.indexOf("http") !== 0) {
        mailtoFallback(data); btn.disabled = false; btn.textContent = "Send Message"; return;
      }
      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data).toString()
      }).then(function (res) {
        if (res.ok) { show("Thank you! Your message has been sent. We will reply soon.", true); form.reset(); }
        else mailtoFallback(data);
      }).catch(function () { mailtoFallback(data); })
        .then(function () { btn.disabled = false; btn.textContent = "Send Message"; });
    });
  }

  /* ---------------------------------------------------------------------
     10. START
     --------------------------------------------------------------------- */
  window.LGS = {
    LOCAL_KEY: LOCAL_KEY, esc: esc, slugify: slugify, toast: toast, catName: catName,
    getLocalDresses: getLocalDresses, saveLocalDresses: saveLocalDresses, getAllDresses: getAllDresses,
    colorToCss: colorToCss, Lightbox: Lightbox
  };

  document.addEventListener("DOMContentLoaded", function () {
    initCommon();
    var page = document.body.getAttribute("data-page");
    try {
      if (page === "home") initHome();
      if (page === "gallery") initGallery();
      if (page === "dress") initDress();
      if (page === "contact") initContact();
    } catch (err) {
      console.error("Little Glamour Studio error:", err);
    }
  });
})();
