/* ============================================================
   PROJECT DETAIL — reads ?id=, renders the full record and keeps
   the language/theme shell from app.js.
   ============================================================ */
(function () {
  "use strict";

  var activeImage = 0;
  var current = null;
  var CIRC = 2 * Math.PI * 42;

  function byId(id) {
    return (PROFILE.projects || []).filter(function (p) { return p.id === id; })[0];
  }

  function statusClass(status) {
    return status === "Completed" ? "is-completed" : (status === "Ongoing" ? "is-ongoing" : "is-planned");
  }

  function paragraphs(text) {
    return String(text || "").split(/\n\n+/).filter(Boolean).map(function (p) {
      return "<p>" + MP.esc(p) + "</p>";
    }).join("");
  }

  function notFound() {
    var view = document.getElementById("project-view");
    var nf = document.getElementById("project-notfound");
    if (view) view.hidden = true;
    if (nf) nf.hidden = false;
    var title = document.getElementById("project-title");
    var lead = document.getElementById("project-lead");
    var meta = document.getElementById("project-meta");
    var crumb = document.getElementById("crumb-current");
    var bar = document.getElementById("project-mobile-bar");
    if (title) title.textContent = I18N.t("project.notFound");
    if (lead) lead.textContent = I18N.t("project.notFoundText");
    if (meta) meta.innerHTML = "";
    if (crumb) crumb.textContent = I18N.t("common.notFound");
    if (bar) bar.hidden = true;
    document.body.classList.remove("has-mobile-bar");
    document.title = I18N.t("project.notFound") + " | " + I18N.pick(PROFILE.profile, "name");
    MP.icons();
  }

  function relatedProjects(p) {
    var same = PROFILE.projects.filter(function (x) {
      return x.id !== p.id && (x.category === p.category || x.status === p.status);
    });
    var others = PROFILE.projects.filter(function (x) {
      return x.id !== p.id && same.indexOf(x) === -1;
    });
    return same.concat(others).slice(0, 3);
  }

  function relatedCard(p) {
    var title = I18N.pick(p, "title");
    return '<a class="related-card" href="/project?id=' + encodeURIComponent(p.id) + '">' +
      '<div class="img"><img src="' + MP.esc(p.images[0]) + '" alt="' + MP.esc(title) + '" width="640" height="400" loading="lazy" onerror="this.onerror=null;this.src=\'/assets/img/fallback-wide.svg\'"></div>' +
      '<div class="txt"><h4>' + MP.esc(title) + '</h4><p>' + MP.esc(I18N.pick(p, "area")) + ' · ' + MP.esc(I18N.t("status." + p.status)) + '</p></div>' +
    '</a>';
  }

  function render() {
    var p = byId(new URLSearchParams(window.location.search).get("id") || "");
    if (!p) { notFound(); return; }
    current = p;
    activeImage = 0;

    var title = I18N.pick(p, "title");
    var summary = I18N.pick(p, "summary");
    var details = I18N.pick(p, "details");
    var area = I18N.pick(p, "area");
    var cat = I18N.t("category." + p.category);
    var status = I18N.t("status." + p.status);
    var budget = I18N.budget(p.budget);
    var budgetExact = I18N.money(p.budget);
    var start = I18N.date(p.startDate);
    var end = I18N.date(p.endDate);
    var progress = Number(p.progress) || 0;
    var offset = CIRC * (1 - progress / 100);
    var updates = p.updates || [];
    var milestones = p.milestones || [];
    var images = (p.images || []).filter(Boolean);
    var reportHref = "/contact?tab=complaint&project=" + encodeURIComponent(p.id);
    var shareText = title + " — " + window.location.href;

    document.getElementById("project-view").hidden = false;
    document.getElementById("project-notfound").hidden = true;
    document.getElementById("project-title").textContent = title;
    document.getElementById("project-lead").textContent = summary;
    document.getElementById("crumb-current").textContent = title;
    document.getElementById("project-meta").innerHTML =
      '<span><i data-lucide="tag"></i>' + MP.esc(cat) + '</span>' +
      '<span><i data-lucide="map-pin"></i>' + MP.esc(area) + '</span>' +
      '<span><i data-lucide="wallet"></i>' + MP.esc(budget) + '</span>' +
      '<span><i data-lucide="activity"></i>' + MP.number(progress) + '% ' + MP.esc(I18N.t("project.progress")) + '</span>';

    var bar = document.getElementById("project-mobile-bar");
    if (bar) { bar.hidden = false; document.body.classList.add("has-mobile-bar"); }
    var report = document.getElementById("pm-report");
    if (report) report.setAttribute("href", reportHref);

    var thumbs = images.map(function (src, i) {
      return '<button type="button" class="thumb' + (i === 0 ? " is-active" : "") + '" data-thumb="' + i + '" aria-label="' + MP.esc(I18N.t("project.photo") + " " + (i + 1)) + '"><img src="' + MP.esc(src) + '" alt="" width="320" height="240" loading="lazy" onerror="this.onerror=null;this.src=\'/assets/img/fallback-wide.svg\'"></button>';
    }).join("");

    var content = '' +
      '<div class="pp-grid">' +
        '<div class="project-main">' +
          '<div class="pp-cover" id="pp-cover" role="button" tabindex="0" aria-label="' + MP.esc(I18N.t("project.gallery")) + '">' +
            '<img id="pp-cover-img" src="' + MP.esc(images[0] || "/assets/img/fallback-wide.svg") + '" alt="' + MP.esc(title) + '" width="1200" height="750" decoding="async" onerror="this.onerror=null;this.src=\'/assets/img/fallback-wide.svg\'">' +
            '<span class="zoom"><i data-lucide="maximize-2"></i>' + MP.esc(I18N.t("project.gallery")) + '</span>' +
          '</div>' +
          (images.length > 1 ? '<div class="pp-thumbs">' + thumbs + '</div>' : '') +
        '</div>' +

        '<aside class="pp-side">' +
          '<div class="sticky-card">' +
            '<div class="topline"><span class="badge ' + statusClass(p.status) + '">' + MP.esc(status) + '</span><span class="muted" style="font-size:9px;font-weight:700;letter-spacing:.08em;text-transform:uppercase">' + MP.esc(cat) + '</span></div>' +
            '<h2 class="display-sm" style="margin-top:10px">' + MP.esc(title) + '</h2>' +
            '<div class="ring-wrap">' +
              '<div class="ring">' +
                '<svg viewBox="0 0 100 100" aria-hidden="true"><circle class="track" cx="50" cy="50" r="42"></circle><circle class="value" id="pp-ring" cx="50" cy="50" r="42" style="stroke-dasharray:' + CIRC.toFixed(2) + ';stroke-dashoffset:' + CIRC.toFixed(2) + '"></circle></svg>' +
                '<span class="label"><strong>' + MP.number(progress) + '%</strong><span>' + MP.esc(I18N.t("project.progress")) + '</span></span>' +
              '</div>' +
              '<div class="ring-copy"><div class="lab">' + MP.esc(I18N.t("project.status")) + '</div><div class="val">' + MP.esc(status) + '</div><p>' + MP.esc(I18N.t("project.updated")) + ': ' + MP.esc(updates.length ? MP.date(updates[0].date) : I18N.t("project.noUpdates")) + '</p></div>' +
            '</div>' +
            '<div class="meta-grid">' +
              '<div class="meta-item"><div class="lab">' + MP.esc(I18N.t("project.budget")) + '</div><div class="val" title="' + MP.esc(budgetExact) + '">' + MP.esc(budget) + '</div></div>' +
              '<div class="meta-item"><div class="lab">' + MP.esc(I18N.t("project.area")) + '</div><div class="val">' + MP.esc(area) + '</div></div>' +
              '<div class="meta-item"><div class="lab">' + MP.esc(I18N.t("project.start")) + '</div><div class="val">' + MP.esc(start) + '</div></div>' +
              '<div class="meta-item"><div class="lab">' + MP.esc(I18N.t("project.end")) + '</div><div class="val">' + MP.esc(end) + '</div></div>' +
            '</div>' +
            '<div class="pp-actions">' +
              '<a class="btn btn-primary" href="' + reportHref + '"><i data-lucide="triangle-alert"></i>' + MP.esc(I18N.t("project.report")) + '</a>' +
              '<a class="btn btn-ghost" href="/contact"><i data-lucide="message-square-text"></i>' + MP.esc(I18N.t("cta.desk")) + '</a>' +
            '</div>' +
            '<p class="pp-note">' + MP.esc(I18N.t("contact.sidebarFreeText")) + ' <a href="/policy#privacy" style="text-decoration:underline">' + MP.esc(I18N.t("footer.privacy")) + '</a> · <a href="/policy#terms" style="text-decoration:underline">' + MP.esc(I18N.t("footer.terms")) + '</a></p>' +
          '</div>' +
          '<div class="side-card">' +
            '<h3>' + MP.esc(I18N.t("project.latestUpdate")) + '</h3>' +
            (updates.length ? '<p class="meta" style="margin-top:8px;font-size:9px;color:var(--muted)">' + MP.esc(MP.date(updates[0].date)) + '</p><p style="color:var(--heading);font-weight:600;margin-top:4px;font-size:12px">' + MP.esc(I18N.pick(updates[0], "title")) + '</p>' + paragraphs(I18N.pick(updates[0], "text")) : '<p>' + MP.esc(I18N.t("project.noUpdates")) + '</p>') +
          '</div>' +
        '</aside>' +
      '</div>' +

      '<section class="detail-block">' +
        '<h2>' + MP.esc(I18N.t("project.overview")) + '</h2>' +
        '<div class="detail-body">' + paragraphs(details) + '</div>' +
        (p.scope && p.scope.length ? '<h3 style="margin-top:24px">' + MP.esc(I18N.t("project.scope")) + '</h3><ul class="scope-list">' + p.scope.map(function (s) {
          return '<li><span class="tick"><i data-lucide="check"></i></span><span>' + MP.esc(I18N.pick(s, "text")) + '</span></li>';
        }).join("") + '</ul>' : '') +
      '</section>' +

      (milestones.length ? '<section class="detail-block"><h2>' + MP.esc(I18N.t("project.timeline")) + '</h2><div class="milestones">' + milestones.map(function (m) {
        return '<div class="milestone"><div class="date">' + MP.esc(MP.date(m.date)) + '</div><h4>' + MP.esc(I18N.pick(m, "title")) + '</h4><p>' + MP.esc(I18N.pick(m, "text")) + '</p></div>';
      }).join("") + '</div></section>' : '') +

      (updates.length ? '<section class="detail-block"><h2>' + MP.esc(I18N.t("project.updates")) + '</h2><div class="update-list">' + updates.map(function (u) {
        return '<div class="update-item"><div class="date">' + MP.esc(MP.date(u.date)) + '</div><h4>' + MP.esc(I18N.pick(u, "title")) + '</h4><p>' + MP.esc(I18N.pick(u, "text")) + '</p></div>';
      }).join("") + '</div></section>' : '') +

      '<section class="detail-block">' +
        '<h2>' + MP.esc(I18N.t("project.location")) + '</h2>' +
        '<div class="map-mini"><iframe src="' + MP.esc(CONFIG.mapEmbed || "") + '" title="' + MP.esc(I18N.t("project.location") + " — " + area) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>' +
        '<p class="help" style="margin-top:8px">' + MP.esc(I18N.t("home.constituency.mapNote")) + '</p>' +
      '</section>' +

      '<section class="detail-block">' +
        '<h2>' + MP.esc(I18N.t("project.related")) + '</h2>' +
        '<div class="related-grid">' + relatedProjects(p).map(relatedCard).join("") + '</div>' +
      '</section>' +

      '<div class="share-row">' +
        '<span class="label">' + MP.esc(I18N.t("project.share")) + '</span>' +
        '<a class="share-btn" href="https://wa.me/?text=' + encodeURIComponent(shareText) + '" target="_blank" rel="noopener"><i data-lucide="message-circle"></i>' + MP.esc(I18N.t("news.shareWa")) + '</a>' +
        '<button type="button" class="share-btn" data-copy-project><i data-lucide="link-2"></i>' + MP.esc(I18N.t("news.copy")) + '</button>' +
        '<a class="share-btn" href="https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(window.location.href) + '" target="_blank" rel="noopener"><i data-lucide="facebook"></i>' + MP.esc(I18N.t("news.shareFb")) + '</a>' +
      '</div>';

    document.getElementById("project-content").innerHTML = content;
    MP.icons();
    MP.initReveal(document.getElementById("project-content"));
    MP.initImages(document.getElementById("project-content"));

    var ring = document.getElementById("pp-ring");
    if (ring) {
      window.requestAnimationFrame(function () {
        setTimeout(function () { ring.style.strokeDashoffset = offset.toFixed(2); }, 120);
      });
    }

    var cover = document.getElementById("pp-cover");
    if (cover) {
      var open = function () { MP.openLightbox(lightboxItems(p), activeImage); };
      cover.addEventListener("click", open);
      cover.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
      });
    }

    document.querySelectorAll("[data-thumb]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeImage = Number(btn.getAttribute("data-thumb"));
        var img = document.getElementById("pp-cover-img");
        if (img && images[activeImage]) {
          img.src = images[activeImage];
          img.alt = title + " — " + (activeImage + 1);
        }
        document.querySelectorAll("[data-thumb]").forEach(function (b) { b.classList.remove("is-active"); });
        btn.classList.add("is-active");
      });
    });

    document.title = title + " — " + I18N.pick(PROFILE.profile, "name");
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", summary);
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute("content", title);
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute("content", summary);
    var ogImg = document.querySelector('meta[property="og:image"]');
    if (ogImg && images[0]) ogImg.setAttribute("content", images[0]);
    var twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.setAttribute("content", title);
    var twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.setAttribute("content", summary);
    var twImg = document.querySelector('meta[name="twitter:image"]');
    if (twImg && images[0]) twImg.setAttribute("content", images[0]);
  }

  function lightboxItems(p) {
    var title = I18N.pick(p, "title");
    return (p.images || []).map(function (src, i) {
      return { src: src, alt: title + " — " + (i + 1), caption: title, meta: I18N.pick(p, "area") };
    });
  }

  document.addEventListener("click", function (e) {
    if (e.target.closest("[data-copy-project]")) {
      MP.copy(window.location.href);
    }
  });

  MP.onReady(function () {
    render();
    window.addEventListener("mp:lang", render);
  });
})();
