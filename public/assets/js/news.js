/* ============================================================
   NEWS — list with search, category, sort and pagination, plus
   the single-article view for news.html?id=...
   ============================================================ */
(function () {
  "use strict";

  var state = { q: "", cat: "", sort: "new", show: 6 };
  var searchTimer = null;

  function listEl() { return document.getElementById("news-grid"); }
  function byId(id) { return (PROFILE.news || []).filter(function (n) { return n.id === id; })[0]; }
  function articleId() { return new URLSearchParams(window.location.search).get("id") || ""; }

  function categories() {
    var out = [];
    (PROFILE.news || []).forEach(function (n) {
      if (out.indexOf(n.category) === -1) out.push(n.category);
    });
    return out;
  }

  function bodyOf(n) {
    var body = I18N.lang() === "bn" && n.bodyBn ? n.bodyBn : n.body;
    return Array.isArray(body) ? body : String(body || "").split(/\n\n+/).filter(Boolean);
  }

  function readingTime(n) {
    var words = bodyOf(n).join(" ").split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 200));
  }

  function series() {
    var q = state.q.toLowerCase();
    var items = (PROFILE.news || []).filter(function (n) {
      if (state.cat && n.category !== state.cat) return false;
      if (!q) return true;
      var hay = [n.title, n.titleBn, n.excerpt, n.excerptBn, n.category, bodyOf(n).join(" ")].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });
    items.sort(function (a, b) {
      if (state.sort === "old") return a.date.localeCompare(b.date);
      if (state.sort === "az") return I18N.pick(a, "title").localeCompare(I18N.pick(b, "title"));
      return b.date.localeCompare(a.date);
    });
    return items;
  }

  function card(n, wide) {
    var title = I18N.pick(n, "title");
    return '<a class="news-card' + (wide ? " is-wide" : "") + '" href="/news?id=' + encodeURIComponent(n.id) + '" data-reveal>' +
      '<div class="img"><img class="fade-img" src="' + MP.esc(n.cover) + '" alt="' + MP.esc(title) + '" width="1000" height="563" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=\'/assets/img/fallback-wide.svg\'"></div>' +
      '<div class="txt">' +
        '<div class="news-meta"><span class="news-cat">' + MP.esc(I18N.t("newsCat." + n.category)) + '</span><span>' + MP.esc(MP.date(n.date)) + '</span><span>·</span><span>' + MP.esc(I18N.pick(n, "source")) + '</span></div>' +
        '<h3>' + MP.esc(title) + '</h3>' +
        '<p>' + MP.esc(I18N.pick(n, "excerpt")) + '</p>' +
        '<span class="link-arrow">' + MP.esc(I18N.t("cta.readMore")) + '<i data-lucide="arrow-right"></i></span>' +
      '</div>' +
    '</a>';
  }

  function renderToolbar() {
    var cat = document.getElementById("n-category");
    var sort = document.getElementById("n-sort");
    if (cat) {
      var all = I18N.t("news.all");
      cat.innerHTML = '<option value="">' + MP.esc(all) + '</option>' + categories().map(function (c) {
        return '<option value="' + MP.esc(c) + '">' + MP.esc(I18N.t("newsCat." + c)) + '</option>';
      }).join("");
      cat.value = state.cat;
    }
    if (sort) {
      sort.innerHTML = '<option value="new">' + MP.esc(I18N.t("news.sortNew")) + '</option>' +
        '<option value="old">' + MP.esc(I18N.t("news.sortOld")) + '</option>' +
        '<option value="az">' + MP.esc(I18N.t("news.sortAz")) + '</option>';
      sort.value = state.sort;
    }
    var input = document.getElementById("n-search");
    if (input && input.value !== state.q) input.value = state.q;
  }

  function renderList() {
    document.getElementById("news-hero").hidden = false;
    document.getElementById("news-list-view").hidden = false;
    document.getElementById("news-article").hidden = true;
    document.getElementById("news-notfound").hidden = true;
    document.body.classList.add("has-mobile-bar");

    renderToolbar();
    var items = series();
    var shown = items.slice(0, state.show);
    var featured = !state.q && !state.cat;
    var grid = listEl();
    grid.innerHTML = shown.map(function (n, i) { return card(n, featured && i === 0); }).join("");

    var count = document.getElementById("news-count");
    if (count) {
      var key = items.length === 1 ? "news.resultsOne" : "news.results";
      count.innerHTML = '<strong>' + I18N.number(items.length) + '</strong> ' + I18N.t(key);
    }

    var empty = document.getElementById("news-empty");
    if (empty) {
      empty.hidden = items.length > 0;
      if (!items.length) {
        empty.innerHTML = '<span class="ico"><i data-lucide="search-x"></i></span>' +
          '<h3>' + I18N.t("news.empty") + '</h3>' +
          '<p>' + I18N.t("news.emptyText") + '</p>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-news-reset>' + I18N.t("cta.reset") + '</button>';
      }
    }

    var more = document.getElementById("news-more");
    if (more) {
      var left = items.length - shown.length;
      more.hidden = left <= 0;
      more.innerHTML = I18N.t("cta.showMore") + ' <span>(' + I18N.number(left) + ')</span>';
    }

    var chip = document.getElementById("news-chip");
    if (chip) {
      if (state.q) {
        chip.hidden = false;
        chip.innerHTML = '<span class="query-chip">' + MP.esc(I18N.t("news.query")) + ': ' + MP.esc(state.q) + '<button type="button" data-news-clear-chip aria-label="' + MP.esc(I18N.t("common.clear")) + '"><i data-lucide="x"></i></button></span>';
      } else {
        chip.hidden = true;
        chip.innerHTML = "";
      }
    }

    document.title = I18N.t("news.title") + " | " + I18N.pick(PROFILE.profile, "name");
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", I18N.t("news.lead"));

    MP.icons();
    MP.initReveal(grid);
    MP.initImages(grid);
  }

  function renderArticle(n) {
    document.getElementById("news-hero").hidden = true;
    document.getElementById("news-list-view").hidden = true;
    document.getElementById("news-article").hidden = false;
    document.getElementById("news-notfound").hidden = true;

    var title = I18N.pick(n, "title");
    var excerpt = I18N.pick(n, "excerpt");
    var source = I18N.pick(n, "source");
    var body = bodyOf(n);
    var minutes = readingTime(n);
    var shareText = title + " — " + window.location.href;

    var related = (PROFILE.news || []).filter(function (x) { return x.id !== n.id && x.category === n.category; });
    var others = (PROFILE.news || []).filter(function (x) { return x.id !== n.id && related.indexOf(x) === -1; });
    related = related.concat(others).slice(0, 3);

    var article = document.getElementById("news-article");
    article.innerHTML = '<article class="article-wrap">' +
      '<nav class="breadcrumb" aria-label="Breadcrumb">' +
        '<a href="/">' + MP.esc(I18N.t("common.home")) + '</a><i data-lucide="chevron-right"></i>' +
        '<a href="/news">' + MP.esc(I18N.t("nav.news")) + '</a><i data-lucide="chevron-right"></i>' +
        '<span>' + MP.esc(title) + '</span>' +
      '</nav>' +
      '<header class="article-head" style="margin-top:20px">' +
        '<div class="news-meta"><span class="news-cat">' + MP.esc(I18N.t("newsCat." + n.category)) + '</span><span>' + MP.esc(MP.date(n.date)) + '</span><span>·</span><span>' + MP.esc(source) + '</span><span>·</span><span>' + I18N.number(minutes) + ' ' + MP.esc(I18N.t("news.readingTime")) + '</span></div>' +
        '<h1>' + MP.esc(title) + '</h1>' +
        '<p class="lead">' + MP.esc(excerpt) + '</p>' +
      '</header>' +
      '<div class="article-cover">' +
        '<img src="' + MP.esc(n.cover) + '" alt="' + MP.esc(title) + '" width="1200" height="675" decoding="async" onerror="this.onerror=null;this.src=\'/assets/img/fallback-wide.svg\'">' +
        '<span class="credit">' + MP.esc(source) + '</span>' +
      '</div>' +
      '<div class="article-body">' + body.map(function (p) { return '<p>' + MP.esc(p) + '</p>'; }).join("") + '</div>' +
      '<div class="article-foot">' +
        '<div class="share-row">' +
          '<span class="label">' + MP.esc(I18N.t("news.share")) + '</span>' +
          '<a class="share-btn" href="https://wa.me/?text=' + encodeURIComponent(shareText) + '" target="_blank" rel="noopener"><i data-lucide="message-circle"></i>' + MP.esc(I18N.t("news.shareWa")) + '</a>' +
          '<button type="button" class="share-btn" data-copy-news><i data-lucide="link-2"></i>' + MP.esc(I18N.t("news.copy")) + '</button>' +
          '<a class="share-btn" href="https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(window.location.href) + '" target="_blank" rel="noopener"><i data-lucide="facebook"></i>' + MP.esc(I18N.t("news.shareFb")) + '</a>' +
        '</div>' +
        '<div class="detail-block">' +
          '<h2>' + MP.esc(I18N.t("news.related")) + '</h2>' +
          '<div class="news-page-grid">' + related.map(function (r) { return card(r, false); }).join("") + '</div>' +
        '</div>' +
        '<a class="link-arrow" href="/news">' + MP.esc(I18N.t("news.back")) + '<i data-lucide="arrow-left"></i></a>' +
      '</div>' +
    '</article>';

    document.title = title + " — " + I18N.pick(PROFILE.profile, "name");
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", excerpt);
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", title);
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", excerpt);
    var ogImg = document.querySelector('meta[property="og:image"]');
    if (ogImg) ogImg.setAttribute("content", n.cover);
    var twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute("content", title);
    var twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute("content", excerpt);
    var twImg = document.querySelector('meta[name="twitter:image"]');
    if (twImg) twImg.setAttribute("content", n.cover);

    MP.icons();
    MP.initReveal(article);
    MP.initImages(article);
  }

  function notFound() {
    document.getElementById("news-hero").hidden = true;
    document.getElementById("news-list-view").hidden = true;
    document.getElementById("news-article").hidden = true;
    document.getElementById("news-notfound").hidden = false;
    document.title = I18N.t("news.notFound") + " | " + I18N.pick(PROFILE.profile, "name");
    MP.icons();
  }

  function current() {
    var id = articleId();
    if (!id) { renderList(); return; }
    var n = byId(id);
    if (!n) { notFound(); return; }
    renderArticle(n);
  }

  function bind() {
    var search = document.getElementById("n-search");
    var cat = document.getElementById("n-category");
    var sort = document.getElementById("n-sort");
    var more = document.getElementById("news-more");

    if (search) {
      search.addEventListener("input", function () {
        clearTimeout(searchTimer);
        searchTimer = setTimeout(function () {
          state.q = search.value.trim();
          state.show = 6;
          renderList();
        }, 150);
      });
    }
    if (cat) {
      cat.addEventListener("change", function () {
        state.cat = cat.value;
        state.show = 6;
        renderList();
      });
    }
    if (sort) {
      sort.addEventListener("change", function () {
        state.sort = sort.value;
        state.show = 6;
        renderList();
      });
    }
    if (more) {
      more.addEventListener("click", function () {
        state.show += 6;
        renderList();
      });
    }
    document.addEventListener("click", function (e) {
      if (e.target.closest("[data-news-clear]") || e.target.closest("[data-news-clear-chip]")) {
        state.q = "";
        state.show = 6;
        if (search) search.value = "";
        renderList();
      }
      if (e.target.closest("[data-news-reset]")) {
        state.q = "";
        state.cat = "";
        state.sort = "new";
        state.show = 6;
        if (search) search.value = "";
        renderList();
      }
      if (e.target.closest("[data-copy-news]")) {
        MP.copy(window.location.href);
      }
    });
  }

  MP.onReady(function () {
    bind();
    current();
    window.addEventListener("mp:lang", current);
  });
})();
