/* ============================================================
   APP SHELL + LANDING UI
   Shared by every page: theme, language, drawer, overlays,
   WhatsApp bubble, toasts, back-to-top, .ics files and the
   data-driven sections on the landing page.
   ============================================================ */
(function () {
  "use strict";

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var COARSE = window.matchMedia && window.matchMedia("(pointer: coarse)").matches;

  /* ---------- small utilities ---------- */
  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function read(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return parsed == null ? fallback : parsed;
    } catch (err) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (err) { return false; }
  }
  function remove(key) {
    try { localStorage.removeItem(key); } catch (err) {}
  }
  function todayISO() {
    var d = new Date();
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }
  function refId() {
    var d = new Date();
    var date = String(d.getFullYear()).slice(-2) + pad(d.getMonth() + 1) + pad(d.getDate());
    var chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    var out = "";
    var i;
    if (window.crypto && window.crypto.getRandomValues) {
      var arr = new Uint32Array(4);
      window.crypto.getRandomValues(arr);
      for (i = 0; i < 4; i += 1) out += chars[arr[i] % chars.length];
    } else {
      for (i = 0; i < 4; i += 1) out += chars[Math.floor(Math.random() * chars.length)];
    }
    return (CONFIG.refPrefix || "CD") + "-" + date + "-" + out;
  }
  function icons() { if (window.lucide) window.lucide.createIcons(); }
  function debounce(fn, wait) {
    var t;
    return function () {
      var args = arguments, self = this;
      clearTimeout(t);
      t = setTimeout(function () { fn.apply(self, args); }, wait || 140);
    };
  }
  function waLink(message) {
    var number = String(CONFIG.whatsappNumber || "").replace(/\D/g, "");
    return "https://wa.me/" + number + "?text=" + encodeURIComponent(message || "");
  }
  function openWa(messageOrUrl) {
    var url = /^https?:\/\//i.test(messageOrUrl) ? messageOrUrl : waLink(messageOrUrl);
    var win = null;
    try { win = window.open(url, "_blank"); } catch (err) {}
    if (win) {
      try { win.opener = null; } catch (err) {}
    } else {
      toast(I18N.t("toast.waBlocked"));
    }
    return win;
  }
  function copy(text) {
    var done = function () { toast(I18N.t("toast.copy")); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, fallback);
      return;
    }
    fallback();
    function fallback() {
      try {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        done();
      } catch (err) { toast(text); }
    }
  }
  function toast(message) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("is-visible");
    clearTimeout(el._timer);
    el._timer = setTimeout(function () { el.classList.remove("is-visible"); }, 2800);
  }
  function imageFallback(el, kind) {
    if (!el) return;
    el.onerror = null;
    el.src = "/assets/img/fallback-" + (kind || "wide") + ".svg";
  }
  function img(id, w) { return "https://images.pexels.com/photos/" + id + "/pexels-photo-" + id + ".jpeg?auto=compress&cs=tinysrgb&w=" + w; }

  /* ---------- scroll lock ---------- */
  var lockCount = 0;
  function lockScroll() {
    lockCount += 1;
    document.body.classList.add("is-locked");
  }
  function unlockScroll() {
    lockCount = Math.max(0, lockCount - 1);
    if (lockCount === 0) document.body.classList.remove("is-locked");
  }

  /* ---------- theme ---------- */
  var THEME_KEY = (CONFIG.storageKeys && CONFIG.storageKeys.theme) || "mp.theme.v1";
  var themeAnimTimer;
  function storedTheme() {
    try {
      var v = localStorage.getItem(THEME_KEY);
      return v === "dark" || v === "light" ? v : null;
    } catch (err) { return null; }
  }
  function systemTheme() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  function applyTheme(theme, animate) {
    var dark = theme === "dark";
    var root = document.documentElement;
    if (animate && !REDUCED) {
      root.classList.add("theme-anim");
      clearTimeout(themeAnimTimer);
      themeAnimTimer = setTimeout(function () { root.classList.remove("theme-anim"); }, 340);
    }
    root.classList.toggle("dark", dark);
    root.style.colorScheme = dark ? "dark" : "light";
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#071119" : "#FBFAF7");
    $$("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
      btn.setAttribute("aria-label", I18N.t(dark ? "theme.toLight" : "theme.toDark"));
      btn.setAttribute("title", I18N.t(dark ? "theme.toLight" : "theme.toDark"));
    });
    window.dispatchEvent(new CustomEvent("mp:theme", { detail: { theme: dark ? "dark" : "light" } }));
  }
  function toggleTheme() {
    var next = document.documentElement.classList.contains("dark") ? "light" : "dark";
    try { localStorage.setItem(THEME_KEY, next); } catch (err) {}
    applyTheme(next, true);
  }
  function initTheme() {
    applyTheme(storedTheme() || systemTheme(), false);
    $$("[data-theme-toggle]").forEach(function (btn) {
      if (btn._themeBound) return;
      btn._themeBound = true;
      btn.addEventListener("click", toggleTheme);
    });
    if (window.matchMedia) {
      var mq = window.matchMedia("(prefers-color-scheme: dark)");
      var onChange = function (e) {
        if (!storedTheme()) applyTheme(e.matches ? "dark" : "light", true);
      };
      if (mq.addEventListener) mq.addEventListener("change", onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
  }

  /* ---------- chrome ---------- */
  function socialSVG(name) {
    if (name === "facebook") return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.5c0-.9.3-1.6 1.7-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.4v3.2h2.8V22h3.3Z"/></svg>';
    if (name === "instagram") return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>';
    if (name === "youtube") return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9A28 28 0 0 0 2 12a28 28 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28 28 0 0 0 22 12a28 28 0 0 0-.4-4.8ZM10 15.2V8.8l5.5 3.2L10 15.2Z"/></svg>';
    return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 3c.3 2.2 1.7 3.6 3.9 3.8v2.9c-1.4.1-2.7-.3-3.9-1.1v6.5c0 4.1-3.3 6.9-7.1 6.1-2.6-.5-4.5-2.7-4.8-5.3-.4-3.4 2.2-6.4 5.7-6.4.4 0 .8 0 1.2.1v3.1c-.4-.1-.8-.2-1.2-.2-1.7 0-3 1.5-2.7 3.2.2 1.3 1.4 2.3 2.7 2.3 1.7 0 2.8-1.2 2.8-3V3h3.4Z"/></svg>';
  }

  function mountChrome() {
    var body = document.body;

    /* shared scrim */
    if (!document.getElementById("scrim")) {
      var scrim = document.createElement("div");
      scrim.id = "scrim";
      scrim.className = "scrim";
      scrim.setAttribute("aria-hidden", "true");
      body.appendChild(scrim);
    }

    /* menu drawer */
    if (!document.getElementById("menu")) {
      var links = [
        ["/#about", "nav.about", "about"],
        ["/#vision", "nav.vision", "vision"],
        ["/#development", "nav.development", "development"],
        ["/#parliament", "nav.parliament", "parliament"],
        ["/#news", "nav.news", "news"],
        ["/#events", "nav.events", "events"],
        ["/#gallery", "nav.gallery", "gallery"],
        ["/contact", "nav.desk", "desk"],
        ["/policy", "nav.policy", "policy"]
      ];
      var menu = document.createElement("aside");
      menu.id = "menu";
      menu.className = "menu";
      menu.setAttribute("role", "dialog");
      menu.setAttribute("aria-modal", "true");
      menu.setAttribute("aria-label", "Menu");
      menu.setAttribute("aria-hidden", "true");
      menu.innerHTML =
        '<div class="menu-head">' +
          '<a href="/" class="brand" aria-label="Home">' +
            '<span class="brand-mark"><img class="logo-light" src="/assets/img/logo-light.svg" alt="" width="42" height="42"><img class="logo-dark" src="/assets/img/logo-dark.svg" alt="" width="42" height="42"></span>' +
            '<span class="brand-text"><span class="brand-name" data-profile="name">Member of Parliament</span><span class="brand-sub" data-i18n="brand.sub">Member of Parliament · Nabagram-2</span></span>' +
          '</a>' +
          '<button type="button" class="icon-btn" data-menu-close aria-label="Close menu" data-i18n-aria="menu.close"><i data-lucide="x"></i></button>' +
        '</div>' +
        '<div class="menu-inner">' +
          '<span class="menu-eyebrow" data-i18n="menu.eyebrow">Navigate</span>' +
          '<nav class="menu-links" aria-label="Mobile navigation">' +
            links.map(function (item, i) {
              return '<a class="menu-link" style="--d:' + (60 + i * 38) + 'ms" href="' + item[0] + '" data-nav="' + item[2] + '"><span class="idx">0' + (i + 1) + '</span><span data-i18n="' + item[1] + '">' + item[1] + '</span></a>';
            }).join("") +
          '</nav>' +
          '<p class="menu-tagline" data-i18n="menu.tagline">A constituency office that answers, records and follows up.</p>' +
          '<div class="menu-block">' +
            '<span class="menu-label" data-i18n="menu.contact">Office contact</span>' +
            '<div class="menu-contact">' +
              '<a href="tel:" data-config-href="phone"><i data-lucide="phone"></i><span data-config="phone"></span></a>' +
              '<a href="mailto:" data-config-href="email"><i data-lucide="mail"></i><span data-config="email"></span></a>' +
              '<span style="display:flex;gap:8px;align-items:flex-start"><i data-lucide="map-pin" style="width:14px;height:14px;color:var(--accent-strong);flex:none;margin-top:2px"></i><span data-config="address"></span></span>' +
            '</div>' +
          '</div>' +
          '<div class="menu-block">' +
            '<span class="menu-label" data-i18n="menu.language">Language</span>' +
            '<div class="menu-toggles">' +
              '<div class="seg" role="group" aria-label="Language">' +
                '<button type="button" data-lang-set="bn">বাংলা</button>' +
                '<button type="button" data-lang-set="en">English</button>' +
              '</div>' +
              '<button type="button" class="icon-btn" data-theme-toggle aria-label="Switch theme"><i data-lucide="sun" class="sun"></i><i data-lucide="moon" class="moon"></i></button>' +
            '</div>' +
          '</div>' +
          '<div class="menu-foot">' +
            '<a class="btn btn-primary btn-block" href="/contact" data-i18n="cta.desk">Citizen desk</a>' +
            '<a class="btn btn-ghost btn-block" href="/contact?tab=appointment" data-i18n="cta.appointment">Request appointment</a>' +
            '<div class="menu-social" aria-label="Social links" data-i18n-aria="menu.social">' +
              '<a href="#" target="_blank" rel="noopener" data-social="facebook" aria-label="Facebook">' + socialSVG("facebook") + '</a>' +
              '<a href="#" target="_blank" rel="noopener" data-social="instagram" aria-label="Instagram">' + socialSVG("instagram") + '</a>' +
              '<a href="#" target="_blank" rel="noopener" data-social="youtube" aria-label="YouTube">' + socialSVG("youtube") + '</a>' +
              '<a href="#" target="_blank" rel="noopener" data-social="tiktok" aria-label="TikTok">' + socialSVG("tiktok") + '</a>' +
            '</div>' +
          '</div>' +
        '</div>';
      body.appendChild(menu);
    }

    /* WhatsApp bubble */
    if (!document.getElementById("wa-bubble")) {
      var wa = document.createElement("a");
      wa.id = "wa-bubble";
      wa.className = "wa-bubble";
      wa.target = "_blank";
      wa.rel = "noopener";
      wa.setAttribute("aria-label", "WhatsApp the citizen desk");
      wa.innerHTML =
        '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.45 1.33 4.95L2 22l5.2-1.36a9.9 9.9 0 0 0 4.84 1.25c5.5 0 9.96-4.46 9.96-9.96S17.54 2 12.04 2Zm0 18.13c-1.5 0-2.97-.4-4.25-1.16l-.3-.18-3.09.81.83-3.01-.2-.31a8.14 8.14 0 0 1-1.25-4.32c0-4.5 3.66-8.16 8.16-8.16 4.5 0 8.16 3.66 8.16 8.16 0 4.5-3.66 8.17-8.16 8.17Zm4.47-6.11c-.24-.12-1.45-.71-1.67-.79-.22-.08-.39-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.52.06-.24-.12-1.03-.38-1.96-1.21-.72-.64-1.21-1.44-1.35-1.68-.14-.24-.02-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.75-1.82-.2-.48-.4-.41-.55-.42-.14-.01-.3-.01-.46-.01-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.45-.59 1.65-1.17.2-.57.2-1.06.14-1.17-.06-.11-.22-.17-.46-.29Z"/></svg>' +
        '<span class="wa-tip" data-i18n="cta.whatsapp">WhatsApp the office</span>';
      body.appendChild(wa);
    }

    /* back to top */
    if (!document.getElementById("fixed-back-top")) {
      var top = document.createElement("button");
      top.id = "fixed-back-top";
      top.type = "button";
      top.className = "back-top-fixed";
      top.setAttribute("aria-label", "Back to top");
      top.innerHTML = '<i data-lucide="arrow-up"></i>';
      body.appendChild(top);
    }

    /* toast */
    if (!document.getElementById("toast")) {
      var t = document.createElement("div");
      t.id = "toast";
      t.className = "toast";
      t.setAttribute("role", "status");
      t.setAttribute("aria-live", "polite");
      body.appendChild(t);
    }
  }

  /* ---------- config + profile hydration ---------- */
  function localConfig(key) {
    var bn = I18N.lang() === "bn";
    var map = {
      officeName: bn ? CONFIG.officeNameBn : CONFIG.officeName,
      officeHours: bn ? CONFIG.officeHoursBn : CONFIG.officeHours,
      phone: CONFIG.phoneDisplay,
      email: CONFIG.email,
      address: bn ? CONFIG.addressBn : CONFIG.address
    };
    return map[key] || "";
  }

  function hydrate() {
    $$("[data-config]").forEach(function (el) {
      var key = el.getAttribute("data-config");
      var val = localConfig(key);
      if (val) el.textContent = val;
    });
    $$("[data-config-href]").forEach(function (el) {
      var kind = el.getAttribute("data-config-href");
      if (kind === "phone") el.setAttribute("href", "tel:" + (CONFIG.phoneDial || "").replace(/\s/g, ""));
      if (kind === "email") el.setAttribute("href", "mailto:" + CONFIG.email);
      if (kind === "wa") {
        el.setAttribute("href", waLink(I18N.t("wa." + (el.getAttribute("data-wa") || "greeting"))));
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener");
      }
      if (kind === "map") el.setAttribute("src", CONFIG.mapEmbed || "");
    });
    $$("[data-wa]").forEach(function (el) {
      var kind = el.getAttribute("data-wa") || "greeting";
      el.setAttribute("href", waLink(I18N.t("wa." + kind)));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    });
    $$("[data-profile]").forEach(function (el) {
      var field = el.getAttribute("data-profile");
      var value = I18N.pick(PROFILE.profile, field);
      if (!value) return;
      if (el.tagName === "IMG") {
        el.src = value;
        if (PROFILE.profile.photoAlt) el.alt = PROFILE.profile.photoAlt;
      } else {
        el.textContent = value;
      }
    });
    $$("[data-hero-value]").forEach(function (el) {
      var n = Number(el.getAttribute("data-hero-value")) || 0;
      var suffix = el.getAttribute("data-hero-suffix") || "";
      if (suffix.trim() === "km") suffix = I18N.lang() === "bn" ? " কিমি" : " km";
      el.textContent = I18N.number(n) + suffix;
    });
    $$("[data-bio]").forEach(function (el) {
      var bio = I18N.pick(PROFILE.profile, "bio");
      el.innerHTML = String(bio).split(/\n\n+/).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
    });
    $$("[data-social]").forEach(function (el) {
      var kind = el.getAttribute("data-social");
      if (CONFIG.social && CONFIG.social[kind]) el.setAttribute("href", CONFIG.social[kind]);
    });
    $$("[data-year]").forEach(function (el) { el.textContent = I18N.number(new Date().getFullYear()); });
    var footerFacts = document.getElementById("footer-facts");
    if (footerFacts) {
      var facts = (PROFILE.constituency.facts || []).slice(0, 3);
      footerFacts.innerHTML = '<span class="label">' + esc(I18N.t("footer.facts")) + '</span><div class="footer-fact-grid">' +
        facts.map(function (f) {
          return '<div class="footer-fact"><div class="val">' + esc(I18N.pick(f, "value")) + '</div><div class="lab">' + esc(I18N.pick(f, "label")) + '</div></div>';
        }).join("") + '</div>';
    }
    $$("[data-map]").forEach(function (el) {
      if (el.getAttribute("src")) return;
      el.setAttribute("src", CONFIG.mapEmbed || "");
      el.setAttribute("loading", "lazy");
    });
    $$("[data-wa-link]").forEach(function (el) {
      el.setAttribute("href", waLink(I18N.t("wa.greeting")));
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener");
    });
    var langLabel = $("[data-lang-label]");
    if (langLabel) langLabel.textContent = I18N.lang() === "bn" ? "EN" : "বাং";
    var langToggle = $("[data-lang-toggle]");
    if (langToggle) langToggle.setAttribute("aria-label", I18N.t("lang.switch"));
    var waBubble = document.getElementById("wa-bubble");
    if (waBubble) {
      waBubble.setAttribute("href", waLink(I18N.t("wa.greeting")));
      waBubble.setAttribute("aria-label", I18N.t("cta.whatsapp"));
      var tip = $(".wa-tip", waBubble);
      if (tip) tip.textContent = I18N.t("cta.whatsapp");
    }
    icons();
  }

  /* ---------- page meta ---------- */
  function applyPageMeta() {
    var page = document.body.getAttribute("data-page") || "";
    var p = PROFILE.profile;
    var name = I18N.pick(p, "name");
    var title = I18N.pick(p, "title");
    var seat = I18N.pick(p, "constituency");
    if (page === "home") {
      document.title = name + " — " + title + ", " + seat;
    } else if (page === "contact") {
      document.title = I18N.t("contact.title") + " — " + I18N.t("cta.desk") + " | " + name;
    } else if (page === "policy") {
      document.title = I18N.t("policy.title") + " | " + name;
    }
    var desc = document.querySelector('meta[name="description"]');
    if (desc && page === "home") {
      desc.setAttribute("content", I18N.t("home.hero.lead"));
    }
  }

  /* ---------- header, menu, overlays ---------- */
  var menuOpen = false;
  var menuLastFocus = null;

  function setScrim(on) {
    var scrim = document.getElementById("scrim");
    if (!scrim) return;
    scrim.classList.toggle("is-open", !!on);
    scrim.setAttribute("aria-hidden", on ? "false" : "true");
  }

  function focusFirst(container) {
    var first = container.querySelector("a[href], button:not([disabled]), [tabindex]:not([tabindex='-1'])");
    if (first) first.focus({ preventScroll: true });
  }

  function trapFocus(e, container) {
    if (e.key !== "Tab" || !container) return;
    var focusables = $$("a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])", container)
      .filter(function (el) { return el.offsetParent !== null; });
    if (!focusables.length) return;
    var first = focusables[0];
    var last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function openMenu() {
    var menu = document.getElementById("menu");
    if (!menu) return;
    menuOpen = true;
    menuLastFocus = document.activeElement;
    menu.classList.add("is-open");
    menu.setAttribute("aria-hidden", "false");
    setScrim(true);
    lockScroll();
    icons();
    setTimeout(function () { focusFirst(menu); }, 360);
  }
  function closeMenu(restore) {
    var menu = document.getElementById("menu");
    if (!menu || !menuOpen) return;
    menuOpen = false;
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    setScrim(false);
    unlockScroll();
    if (restore !== false && menuLastFocus && menuLastFocus.focus) menuLastFocus.focus({ preventScroll: true });
  }

  function initHeader() {
    var header = document.getElementById("site-header");
    var onScroll = function () {
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
      var top = document.getElementById("fixed-back-top");
      if (top) top.classList.toggle("is-visible", window.scrollY > 620);
    };
    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () { onScroll(); ticking = false; });
    }, { passive: true });
    onScroll();

    var backTop = document.getElementById("fixed-back-top");
    if (backTop) {
      backTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: REDUCED ? "auto" : "smooth" });
      });
    }

    $$("[data-menu-open]").forEach(function (btn) {
      btn.addEventListener("click", openMenu);
    });
    $$("[data-menu-close]").forEach(function (btn) {
      btn.addEventListener("click", function () { closeMenu(); });
    });
    var scrim = document.getElementById("scrim");
    if (scrim) scrim.addEventListener("click", function () { closeMenu(); });
    var menu = document.getElementById("menu");
    if (menu) {
      menu.addEventListener("click", function (e) {
        if (e.target.closest("a")) closeMenu(false);
      });
    }

    $$("[data-theme-toggle]").forEach(function (btn) {
      if (btn._themeBound) return;
      btn._themeBound = true;
      btn.addEventListener("click", toggleTheme);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        if (videoModal && videoModal.classList.contains("is-open")) { closeVideo(); return; }
        if (lightbox && lightbox.classList.contains("is-open")) { closeLightbox(); return; }
        if (menuOpen) { closeMenu(); return; }
      }
      if (menuOpen) trapFocus(e, document.getElementById("menu"));
      if (lightbox && lightbox.classList.contains("is-open")) trapFocus(e, lightbox);
      if (videoModal && videoModal.classList.contains("is-open")) trapFocus(e, videoModal);
    });

    var navItems = $$("[data-nav]");
    var page = document.body.getAttribute("data-page");
    var navPage = { project: "development", news: "news", contact: "desk", policy: "policy" }[page] || page;
    if (navPage && navPage !== "home") {
      navItems.forEach(function (link) {
        if (link.getAttribute("data-nav") === navPage) {
          link.classList.add("is-active");
          link.setAttribute("aria-current", "page");
        }
      });
    }
    if (page === "home" && "IntersectionObserver" in window) {
      var map = { about: "about", vision: "vision", development: "development", parliament: "parliament", news: "news", gallery: "gallery" };
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var key = entry.target.id;
          if (!map[key]) return;
          $$("[data-nav]").forEach(function (link) {
            var on = link.getAttribute("data-nav") === key;
            link.classList.toggle("is-active", on);
            if (on) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      }, { rootMargin: "-38% 0px -55% 0px", threshold: 0 });
      ["about", "vision", "development", "parliament", "news", "gallery"].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) spy.observe(el);
      });
    }
  }

  /* ---------- language bindings ---------- */
  function initLanguage() {
    document.addEventListener("click", function (e) {
      var set = e.target.closest("[data-lang-set]");
      if (set) {
        I18N.set(set.getAttribute("data-lang-set"));
        return;
      }
      var toggle = e.target.closest("[data-lang-toggle]");
      if (toggle) {
        I18N.set(I18N.lang() === "bn" ? "en" : "bn");
      }
    });
  }

  /* ---------- lightbox ---------- */
  var lightbox = null;
  var lbItems = [];
  var lbIndex = 0;
  var lbLastFocus = null;
  var lbTouchX = null;

  function buildLightbox() {
    if (lightbox) return;
    lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "Image viewer");
    lightbox.innerHTML =
      '<div class="lb-top">' +
        '<span class="lb-count">1 / 1</span>' +
        '<button type="button" class="lb-close" aria-label="' + esc(I18N.t("cta.close")) + '"><i data-lucide="x"></i></button>' +
      '</div>' +
      '<div class="lb-stage">' +
        '<button type="button" class="lb-prev" aria-label="' + esc(I18N.t("cta.prev")) + '"><i data-lucide="chevron-left"></i></button>' +
        '<img class="lb-img" alt="">' +
        '<button type="button" class="lb-next" aria-label="' + esc(I18N.t("cta.next")) + '"><i data-lucide="chevron-right"></i></button>' +
      '</div>' +
      '<div class="lb-foot"><strong></strong><span></span></div>';
    document.body.appendChild(lightbox);
    lightbox.querySelector(".lb-close").addEventListener("click", closeLightbox);
    lightbox.querySelector(".lb-prev").addEventListener("click", function () { stepLightbox(-1); });
    lightbox.querySelector(".lb-next").addEventListener("click", function () { stepLightbox(1); });
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox || e.target.classList.contains("lb-stage")) closeLightbox();
    });
    lightbox.querySelector(".lb-stage").addEventListener("touchstart", function (e) {
      lbTouchX = e.changedTouches[0].clientX;
    }, { passive: true });
    lightbox.querySelector(".lb-stage").addEventListener("touchend", function (e) {
      if (lbTouchX == null) return;
      var dx = e.changedTouches[0].clientX - lbTouchX;
      if (Math.abs(dx) > 46) stepLightbox(dx > 0 ? -1 : 1);
      lbTouchX = null;
    }, { passive: true });
    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "ArrowLeft") { e.preventDefault(); stepLightbox(-1); }
      if (e.key === "ArrowRight") { e.preventDefault(); stepLightbox(1); }
    });
  }

  function paintLightbox() {
    var item = lbItems[lbIndex];
    if (!item) return;
    var imgEl = lightbox.querySelector(".lb-img");
    imgEl.onerror = function () { imageFallback(imgEl, "wide"); };
    imgEl.src = item.src;
    imgEl.alt = item.alt || item.caption || "";
    lightbox.querySelector(".lb-count").textContent = (lbIndex + 1) + " / " + lbItems.length;
    lightbox.querySelector(".lb-foot strong").textContent = item.caption || "";
    lightbox.querySelector(".lb-foot span").textContent = item.meta || "";
  }

  function stepLightbox(delta) {
    if (!lbItems.length) return;
    lbIndex = (lbIndex + delta + lbItems.length) % lbItems.length;
    paintLightbox();
  }

  function openLightbox(items, index) {
    buildLightbox();
    lbItems = Array.isArray(items) ? items.filter(function (i) { return i && i.src; }) : [];
    if (!lbItems.length) return;
    lbIndex = Math.max(0, Math.min(index || 0, lbItems.length - 1));
    lbLastFocus = document.activeElement;
    paintLightbox();
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    lockScroll();
    icons();
    setTimeout(function () { lightbox.querySelector(".lb-close").focus({ preventScroll: true }); }, 40);
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    unlockScroll();
    if (lbLastFocus && lbLastFocus.focus) lbLastFocus.focus({ preventScroll: true });
  }

  /* ---------- video modal ---------- */
  var videoModal = null;
  var videoLastFocus = null;

  function buildVideoModal() {
    if (videoModal) return;
    videoModal = document.createElement("div");
    videoModal.className = "video-modal";
    videoModal.setAttribute("role", "dialog");
    videoModal.setAttribute("aria-modal", "true");
    videoModal.setAttribute("aria-label", I18N.t("home.gallery.video"));
    videoModal.innerHTML =
      '<div class="box">' +
        '<div class="vm-top"><div><h3></h3><p></p></div><button type="button" class="lb-close" aria-label="' + esc(I18N.t("cta.close")) + '"><i data-lucide="x"></i></button></div>' +
        '<video controls playsinline muted loop preload="metadata"></video>' +
      '</div>';
    document.body.appendChild(videoModal);
    videoModal.querySelector(".lb-close").addEventListener("click", closeVideo);
    videoModal.addEventListener("click", function (e) {
      if (e.target === videoModal) closeVideo();
    });
  }

  function openVideo(item) {
    if (!item) return;
    buildVideoModal();
    videoLastFocus = document.activeElement;
    var video = videoModal.querySelector("video");
    video.poster = item.poster || "/assets/img/fallback-video.svg";
    video.src = item.src;
    videoModal.querySelector("h3").textContent = I18N.pick(item, "title");
    videoModal.querySelector("p").textContent = I18N.pick(item, "description");
    videoModal.classList.add("is-open");
    videoModal.setAttribute("aria-hidden", "false");
    lockScroll();
    icons();
    var play = video.play();
    if (play && play.catch) play.catch(function () {});
    setTimeout(function () { videoModal.querySelector(".lb-close").focus({ preventScroll: true }); }, 40);
  }

  function closeVideo() {
    if (!videoModal) return;
    var video = videoModal.querySelector("video");
    try { video.pause(); } catch (err) {}
    video.removeAttribute("src");
    try { video.load(); } catch (err) {}
    videoModal.classList.remove("is-open");
    videoModal.setAttribute("aria-hidden", "true");
    unlockScroll();
    if (videoLastFocus && videoLastFocus.focus) videoLastFocus.focus({ preventScroll: true });
  }

  /* ---------- calendar ---------- */
  function escapeICS(text) {
    return String(text || "")
      .replace(/\\/g, "\\\\")
      .replace(/\n/g, "\\n")
      .replace(/,/g, "\\,")
      .replace(/;/g, "\\;");
  }
  function utcStamp() {
    var d = new Date();
    return d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) + "T" +
      pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + pad(d.getUTCSeconds()) + "Z";
  }
  function icsDate(date, time, addHours) {
    var p = String(date).split("-").map(Number);
    var t = String(time || "10:00").split(":");
    /* Times in the theme are Asia/Dhaka (UTC+6); export unambiguous UTC. */
    var dt = new Date(Date.UTC(p[0], p[1] - 1, p[2], Number(t[0]) + (addHours || 0) - 6, Number(t[1] || 0), 0));
    return dt.getUTCFullYear() + pad(dt.getUTCMonth() + 1) + pad(dt.getUTCDate()) + "T" +
      pad(dt.getUTCHours()) + pad(dt.getUTCMinutes()) + "00Z";
  }
  function downloadICS(id) {
    var ev = (PROFILE.events || []).filter(function (e) { return e.id === id; })[0];
    if (!ev) return;
    var lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Statesman Modern//MP Portfolio//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VEVENT",
      "UID:" + ev.id + "@nabagram2.example",
      "DTSTAMP:" + utcStamp(),
      "DTSTART:" + icsDate(ev.date, ev.time, 0),
      "DTEND:" + icsDate(ev.date, ev.time, 2),
      "SUMMARY:" + escapeICS(I18N.pick(ev, "title")),
      "LOCATION:" + escapeICS(I18N.pick(ev, "venue")),
      "DESCRIPTION:" + escapeICS(I18N.pick(ev, "description")),
      "END:VEVENT",
      "END:VCALENDAR"
    ];
    var blob = new Blob(["\r\n" + lines.join("\r\n") + "\r\n"], { type: "text/calendar;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "nabagram-" + ev.id + ".ics";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 600);
    toast(I18N.t("toast.calendar"));
  }

  /* ---------- shared reveal ---------- */
  var revealObserver = null;
  function initReveal(root) {
    if (REDUCED || !("IntersectionObserver" in window)) {
      $$("[data-reveal]", root).forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    }
    $$("[data-reveal]", root).forEach(function (el) {
      if (!el.classList.contains("is-in")) revealObserver.observe(el);
    });
  }

  /* ---------- image fade ---------- */
  function initImages(root) {
    $$("img.fade-img", root).forEach(function (imgEl) {
      if (imgEl.complete && imgEl.naturalWidth) { imgEl.classList.add("is-loaded"); return; }
      imgEl.addEventListener("load", function () { imgEl.classList.add("is-loaded"); }, { once: true });
      imgEl.addEventListener("error", function () { imgEl.classList.add("is-loaded"); }, { once: true });
    });
  }

  /* ---------- counters ---------- */
  function initCounters(root) {
    $$("[data-count]", root).forEach(function (el) {
      if (el._counted) return;
      el._counted = true;
      var target = Number(el.getAttribute("data-count")) || 0;
      var suffix = el.getAttribute("data-suffix") || "";
      var render = function (n) { el.textContent = I18N.number(n) + suffix; };
      render(target);
      if (REDUCED || !("IntersectionObserver" in window)) return;
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          io.disconnect();
          var start = performance.now();
          var duration = 1350;
          var frame = function (now) {
            var t = Math.min(1, (now - start) / duration);
            var eased = 1 - Math.pow(1 - t, 3);
            render(Math.round(target * eased));
            if (t < 1) requestAnimationFrame(frame);
            else render(target);
          };
          requestAnimationFrame(frame);
        });
      }, { threshold: 0.45 });
      io.observe(el);
    });
  }

  /* ---------- progress ---------- */
  function initProgress(root) {
    $$(".progress-bar[data-p]", root).forEach(function (bar) {
      if (bar._prog) return;
      bar._prog = true;
      var p = Number(bar.getAttribute("data-p")) || 0;
      var paint = function () {
        bar.style.width = p + "%";
        bar.classList.toggle("is-complete", p >= 100);
      };
      if (REDUCED || !("IntersectionObserver" in window)) { paint(); return; }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { paint(); io.disconnect(); }
        });
      }, { threshold: 0.3 });
      io.observe(bar);
    });
  }

  /* ---------- project filters (landing) ---------- */
  var projectState = { category: "", status: "", area: "", q: "", show: 6, all: [] };
  var CAT_ICON = {
    Roads: "route", Education: "graduation-cap", Digital: "laptop", Health: "stethoscope",
    Water: "droplets", Agriculture: "sprout", Skills: "scissors", Sports: "trophy", Climate: "cloud-rain"
  };
  var STATUS_CLASS = { Completed: "is-completed", Ongoing: "is-ongoing", Planned: "is-planned" };

  function projectCard(p, featured) {
    var title = I18N.pick(p, "title");
    var summary = I18N.pick(p, "summary");
    var area = I18N.pick(p, "area");
    var cat = I18N.t("category." + p.category);
    var status = I18N.t("status." + p.status);
    var budget = I18N.budget(p.budget);
    var pct = I18N.number(p.progress);
    var img = p.images && p.images[0] ? p.images[0] : "/assets/img/fallback-wide.svg";
    return '' +
      '<article class="project-card' + (featured ? " is-featured" : "") + '" data-tilt data-reveal>' +
        '<a class="project-media" href="/project?id=' + encodeURIComponent(p.id) + '" aria-label="' + esc(title) + '">' +
          '<img class="fade-img" src="' + esc(img) + '" alt="' + esc(title) + '" width="1000" height="625" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=\'/assets/img/fallback-wide.svg\'">' +
          '<div class="project-media-top">' +
            '<span class="badge ' + (STATUS_CLASS[p.status] || "is-planned") + '">' + esc(status) + '</span>' +
            '<span class="project-cat"><i data-lucide="' + (CAT_ICON[p.category] || "folder") + '"></i>' + esc(cat) + '</span>' +
          '</div>' +
        '</a>' +
        '<div class="project-body">' +
          '<div class="project-meta"><i data-lucide="map-pin"></i>' + esc(area) + '</div>' +
          '<h3 class="project-title"><a href="/project?id=' + encodeURIComponent(p.id) + '">' + esc(title) + '</a></h3>' +
          '<p class="project-summary">' + esc(summary) + '</p>' +
          '<div class="project-progress">' +
            '<div class="progress-head"><span>' + I18N.t("home.development.progress") + '</span><strong>' + pct + '%</strong></div>' +
            '<div class="progress"><div class="progress-bar" data-p="' + Number(p.progress) + '"></div></div>' +
          '</div>' +
          '<div class="project-foot">' +
            '<div class="project-budget">' + budget + '<small>' + I18N.t("home.development.budget") + '</small></div>' +
            '<a class="project-link" href="/project?id=' + encodeURIComponent(p.id) + '">' + I18N.t("cta.viewProject") + '<i data-lucide="arrow-right"></i></a>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function renderProjectFilters() {
    var cat = $("#f-category");
    var status = $("#f-status");
    var area = $("#f-area");
    if (!cat || !status || !area) return;
    var cats = Array.from(new Set(PROFILE.projects.map(function (p) { return p.category; })));
    var areas = Array.from(new Set(PROFILE.projects.map(function (p) { return p.area; })));
    var areaLabels = {};
    PROFILE.projects.forEach(function (p) {
      if (!areaLabels[p.area]) areaLabels[p.area] = I18N.pick(p, "area");
    });
    var statuses = ["Ongoing", "Completed", "Planned"];
    var all = I18N.t("home.development.all");
    cat.innerHTML = '<option value="">' + all + '</option>' + cats.map(function (c) {
      return '<option value="' + esc(c) + '">' + esc(I18N.t("category." + c)) + '</option>';
    }).join("");
    status.innerHTML = '<option value="">' + all + '</option>' + statuses.map(function (s) {
      return '<option value="' + s + '">' + esc(I18N.t("status." + s)) + '</option>';
    }).join("");
    area.innerHTML = '<option value="">' + all + '</option>' + areas.map(function (a) {
      return '<option value="' + esc(a) + '">' + esc(areaLabels[a] || a) + '</option>';
    }).join("");
    cat.value = projectState.category;
    status.value = projectState.status;
    area.value = projectState.area;
  }

  function renderProjects() {
    var grid = document.getElementById("project-grid");
    if (!grid) return;
    var q = projectState.q.toLowerCase();
    var filtered = PROFILE.projects.filter(function (p) {
      if (projectState.category && p.category !== projectState.category) return false;
      if (projectState.status && p.status !== projectState.status) return false;
      if (projectState.area && p.area !== projectState.area) return false;
      if (q) {
        var hay = [p.title, p.titleBn, p.summary, p.summaryBn, p.area, p.areaBn, p.category].join(" ").toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
    var shown = filtered.slice(0, projectState.show);
    grid.innerHTML = shown.map(function (p, i) { return projectCard(p, i === 0 && !projectState.q && !projectState.category && !projectState.status && !projectState.area); }).join("");
    var count = document.getElementById("project-count");
    if (count) {
      var countKey = filtered.length === 1 ? "home.development.resultsOne" : "home.development.results";
      count.innerHTML = '<strong>' + I18N.number(filtered.length) + '</strong> ' + I18N.t(countKey);
    }
    var empty = document.getElementById("project-empty");
    if (empty) {
      empty.hidden = filtered.length > 0;
      if (!filtered.length) {
        empty.innerHTML =
          '<span class="ico"><i data-lucide="search-x"></i></span>' +
          '<h3>' + I18N.t("home.development.emptyTitle") + '</h3>' +
          '<p>' + I18N.t("home.development.emptyText") + '</p>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-project-reset>' + I18N.t("cta.reset") + '</button>';
      }
    }
    var more = document.getElementById("project-more");
    if (more) {
      var left = filtered.length - shown.length;
      more.hidden = left <= 0;
      more.innerHTML = I18N.t("cta.showMore") + ' <span>(' + I18N.number(left) + ')</span>';
    }
    var chip = document.getElementById("project-chip");
    if (chip) {
      if (projectState.q) {
        chip.innerHTML = '<span class="query-chip">' + esc(I18N.t("home.development.query")) + ': ' + esc(projectState.q) + '<button type="button" data-clear-project-search aria-label="Clear"><i data-lucide="x"></i></button></span>';
        chip.hidden = false;
      } else {
        chip.innerHTML = "";
        chip.hidden = true;
      }
    }
    icons();
    initReveal(grid);
    initProgress(grid);
    initImages(grid);
  }

  function initProjects() {
    if (!document.getElementById("project-grid")) return;
    projectState.all = PROFILE.projects;
    renderProjectFilters();
    renderProjects();

    var cat = $("#f-category"), status = $("#f-status"), area = $("#f-area"), search = $("#f-search");
    if (cat) cat.addEventListener("change", function () { projectState.category = cat.value; projectState.show = 6; renderProjects(); });
    if (status) status.addEventListener("change", function () { projectState.status = status.value; projectState.show = 6; renderProjects(); });
    if (area) area.addEventListener("change", function () { projectState.area = area.value; projectState.show = 6; renderProjects(); });
    if (search) {
      search.addEventListener("input", debounce(function () {
        projectState.q = search.value.trim();
        projectState.show = 6;
        renderProjects();
      }, 150));
    }
    document.addEventListener("click", function (e) {
      if (e.target.closest("[data-project-reset]")) {
        projectState.category = "";
        projectState.status = "";
        projectState.area = "";
        projectState.q = "";
        projectState.show = 6;
        if (cat) cat.value = "";
        if (status) status.value = "";
        if (area) area.value = "";
        if (search) search.value = "";
        renderProjects();
        toast(I18N.t("toast.reset"));
      }
      if (e.target.closest("[data-clear-project-search]")) {
        projectState.q = "";
        projectState.show = 6;
        if (search) search.value = "";
        renderProjects();
      }
      var more = e.target.closest("#project-more");
      if (more) {
        projectState.show += 6;
        renderProjects();
      }
    });
  }

  /* ---------- vision ---------- */
  function visionCard(v, index) {
    var done = v.promises.filter(function (p) { return p.status === "Done"; }).length;
    var total = v.promises.length;
    var two = (index + 1) < 10 ? "0" + (index + 1) : String(index + 1);
    var num = I18N.lang() === "bn" ? I18N.bnDigits(two) : two;
    return '' +
      '<article class="flip" tabindex="0" role="button" aria-pressed="false" aria-label="' + esc(I18N.pick(v, "title")) + ': ' + esc(I18N.t("home.vision.flip")) + '" data-flip>' +
        '<div class="flip-inner">' +
          '<div class="flip-face flip-front">' +
            '<span class="flip-index" aria-hidden="true">' + esc(num) + '</span>' +
            '<span class="flip-icon"><i data-lucide="' + esc(v.icon) + '"></i></span>' +
            '<h3 class="flip-title">' + esc(I18N.pick(v, "title")) + '</h3>' +
            '<p class="flip-lead">' + esc(I18N.pick(v, "lead")) + '</p>' +
            '<span class="flip-rule" aria-hidden="true"></span>' +
            '<span class="flip-pill"><i data-lucide="check-check"></i>' + I18N.number(done) + '/' + I18N.number(total) + ' ' + I18N.t("home.vision.done") + '</span>' +
          '</div>' +
          '<div class="flip-face flip-back">' +
            '<div class="back-label"><span>' + I18N.t("home.vision.promises") + '</span><i data-lucide="rotate-ccw"></i></div>' +
            '<h4>' + esc(I18N.pick(v, "title")) + '</h4>' +
            '<ul class="promise-list">' + v.promises.map(function (p) {
              var cls = p.status === "Done" ? "is-done" : (p.status === "In progress" ? "is-progress" : "");
              return '<li class="promise"><span class="promise-dot"></span><span><span class="promise-text">' + esc(I18N.pick(p, "text")) + '</span><span class="promise-status ' + cls + '">' + esc(I18N.t("status." + p.status)) + '</span></span></li>';
            }).join("") + '</ul>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function renderVision() {
    var grid = document.getElementById("vision-grid");
    if (!grid) return;
    grid.innerHTML = PROFILE.vision.map(visionCard).join("");
    icons();
    initReveal(grid);
    $$("[data-flip]", grid).forEach(function (el) {
      el.addEventListener("click", function () {
        el.classList.toggle("is-flipped");
        el.setAttribute("aria-pressed", el.classList.contains("is-flipped") ? "true" : "false");
      });
      el.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          el.click();
        }
      });
    });
  }

  /* ---------- hero stat cards ---------- */
  function renderHeroStats() {
    var box = document.getElementById("hero-stats");
    if (!box) return;
    var nums = PROFILE.keyNumbers;
    var items = [
      { value: I18N.number(nums[0].value) + (I18N.lang() === "bn" ? " কিমি" : " km"), label: I18N.t("home.hero.stat.roads"), icon: nums[0].icon || "route", pos: "one" },
      { value: I18N.number(nums[1].value), label: I18N.t("home.hero.stat.schools"), icon: nums[1].icon || "graduation-cap", pos: "two" },
      { value: I18N.t("home.hero.stat.deskValue"), label: I18N.t("home.hero.stat.desk"), icon: "headset", pos: "three" }
    ];
    box.innerHTML = items.map(function (it) {
      return '<div class="hero-stat hero-stat--' + it.pos + '">' +
        '<span class="ico"><i data-lucide="' + esc(it.icon) + '"></i></span>' +
        '<div><div class="val">' + esc(it.value) + '</div><div class="lab">' + esc(it.label) + '</div></div>' +
      '</div>';
    }).join("");
    icons();
  }

  /* ---------- timeline / stats / constituency ---------- */
  function renderStats() {
    var box = document.getElementById("stat-cells");
    if (!box) return;
    box.innerHTML = PROFILE.keyNumbers.map(function (n) {
      var suffix = n.suffix ? (I18N.lang() === "bn" ? " কিমি" : " km") : "";
      return '<div class="stat-cell">' +
        '<span class="stat-icon"><i data-lucide="' + esc(n.icon) + '"></i></span>' +
        '<div class="stat-value" data-count="' + Number(n.value) + '" data-suffix="' + esc(suffix) + '">' + I18N.number(n.value) + esc(suffix) + '</div>' +
        '<div class="stat-label">' + esc(I18N.pick(n, "label")) + '</div>' +
      '</div>';
    }).join("");
    icons();
    initCounters(box);
  }

  function renderJourney() {
    var box = document.getElementById("timeline");
    if (!box) return;
    box.innerHTML = '<div class="timeline-line"></div>' + PROFILE.profile.journey.map(function (j) {
      return '<div class="timeline-item" data-reveal>' +
        '<span class="year">' + esc(j.year) + '</span>' +
        '<h4>' + esc(I18N.pick(j, "title")) + '</h4>' +
        '<p>' + esc(I18N.pick(j, "text")) + '</p>' +
      '</div>';
    }).join("");
    initReveal(box);
    if (REDUCED || !("IntersectionObserver" in window)) {
      box.classList.add("is-drawn");
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { box.classList.add("is-drawn"); io.disconnect(); }
      });
    }, { threshold: 0.18 });
    io.observe(box);
  }

  function renderConstituency() {
    var facts = document.getElementById("fact-grid");
    if (facts) {
      facts.innerHTML = PROFILE.constituency.facts.map(function (f) {
        var value = I18N.pick(f, "value");
        return '<div class="fact-card"><div class="lab">' + esc(I18N.pick(f, "label")) + '</div><div class="val">' + esc(value) + '</div></div>';
      }).join("");
    }
    var unions = document.getElementById("union-list");
    if (unions) {
      unions.innerHTML = PROFILE.unions.map(function (u, i) {
        var n = i + 1 < 10 ? "0" + (i + 1) : String(i + 1);
        return '<li><span class="n">' + esc(I18N.lang() === "bn" ? I18N.bnDigits(n) : n) + '</span>' + esc(I18N.pick(u, "name")) + '</li>';
      }).join("");
    }
    var livelihoods = document.getElementById("livelihood-pills");
    if (livelihoods) {
      var list = I18N.lang() === "bn" ? PROFILE.constituency.livelihoodsBn : PROFILE.constituency.livelihoods;
      livelihoods.innerHTML = list.map(function (l) { return '<span class="mini-pill">' + esc(l) + '</span>'; }).join("");
    }
    var rivers = document.getElementById("river-pills");
    if (rivers) {
      var rlist = I18N.lang() === "bn" ? PROFILE.constituency.riversBn : PROFILE.constituency.rivers;
      rivers.innerHTML = rlist.map(function (l) { return '<span class="mini-pill">' + esc(l) + '</span>'; }).join("");
    }
  }

  /* ---------- parliament tabs ---------- */
  var parlState = "All";

  function renderParliament() {
    var list = document.getElementById("parl-list");
    if (!list) return;
    var items = PROFILE.parliament.slice().sort(function (a, b) { return b.date.localeCompare(a.date); });
    var counts = { All: items.length, Speech: 0, Question: 0, Committee: 0, Bill: 0 };
    items.forEach(function (i) { counts[i.type] += 1; });
    $$("[data-parl-tab]").forEach(function (tab) {
      var type = tab.getAttribute("data-parl-tab");
      tab.classList.toggle("is-active", type === parlState);
      tab.setAttribute("aria-selected", type === parlState ? "true" : "false");
      var c = tab.querySelector(".tab-count");
      if (c) c.textContent = I18N.number(counts[type] || 0);
    });
    var filtered = parlState === "All" ? items : items.filter(function (i) { return i.type === parlState; });
    if (!filtered.length) {
      list.innerHTML = '<div class="parl-empty">' + I18N.t("home.parliament.empty") + '</div>';
      return;
    }
    list.innerHTML = filtered.map(function (p) {
      return '<div class="parl-item">' +
        '<div class="parl-side">' +
          '<span class="parl-date">' + esc(I18N.date(p.date, { short: true })) + '</span>' +
          '<span class="parl-type parl-type--' + p.type.toLowerCase() + '">' + esc(I18N.t("parl." + p.type)) + '</span>' +
        '</div>' +
        '<div class="parl-main">' +
          '<h3>' + esc(I18N.pick(p, "title")) + '</h3>' +
          '<p>' + esc(I18N.pick(p, "summary")) + '</p>' +
          (p.link ? '<a class="link-arrow" href="' + esc(p.link) + '" target="_blank" rel="noopener">' + I18N.t("cta.readMore") + '<i data-lucide="arrow-up-right"></i></a>' : '') +
        '</div>' +
      '</div>';
    }).join("");
    icons();
  }

  function initParliament() {
    if (!document.getElementById("parl-list")) return;
    renderParliament();
    $$("[data-parl-tab]").forEach(function (tab) {
      tab.addEventListener("click", function () {
        parlState = tab.getAttribute("data-parl-tab");
        renderParliament();
      });
    });
  }

  /* ---------- news teaser + events ---------- */
  function renderNewsTeaser() {
    var box = document.getElementById("news-teaser");
    if (!box) return;
    var items = PROFILE.news.slice().sort(function (a, b) { return b.date.localeCompare(a.date); });
    if (!items.length) { box.innerHTML = ""; return; }
    var f = items[0];
    var html =
      '<a class="news-featured" href="/news?id=' + encodeURIComponent(f.id) + '" data-reveal>' +
        '<div class="cover"><img class="fade-img" src="' + esc(f.cover) + '" alt="' + esc(I18N.pick(f, "title")) + '" width="1200" height="675" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=\'/assets/img/fallback-wide.svg\'">' +
          '<div class="cover-top"><span class="news-cat">' + esc(I18N.t("newsCat." + f.category)) + '</span><span class="badge is-ongoing">' + I18N.t("home.news.latest") + '</span></div>' +
        '</div>' +
        '<div class="body">' +
          '<div class="news-meta"><span>' + esc(I18N.date(f.date)) + '</span><span>·</span><span>' + esc(I18N.pick(f, "source")) + '</span></div>' +
          '<h3 class="news-title">' + esc(I18N.pick(f, "title")) + '</h3>' +
          '<p class="news-excerpt">' + esc(I18N.pick(f, "excerpt")) + '</p>' +
          '<span class="link-arrow">' + I18N.t("cta.readMore") + '<i data-lucide="arrow-right"></i></span>' +
        '</div>' +
      '</a>';
    html += '<div class="news-rows">' + items.slice(1, 3).map(function (n) {
      return '<a class="news-row" href="/news?id=' + encodeURIComponent(n.id) + '">' +
        '<span class="thumb"><img class="fade-img" src="' + esc(n.cover) + '" alt="" width="200" height="200" loading="lazy" onerror="this.onerror=null;this.src=\'/assets/img/fallback-square.svg\'"></span>' +
        '<span><span class="meta">' + esc(I18N.t("newsCat." + n.category)) + ' · ' + esc(I18N.date(n.date)) + '</span><span class="title">' + esc(I18N.pick(n, "title")) + '</span></span>' +
        '<span class="arrow"><i data-lucide="arrow-right"></i></span>' +
      '</a>';
    }).join("") + '</div>';
    box.innerHTML = html;
    icons();
    initReveal(box);
    initImages(box);
  }

  function renderEvents() {
    var list = document.getElementById("event-list");
    if (!list) return;
    var today = todayISO();
    var items = PROFILE.events.filter(function (e) { return e.date >= today; }).sort(function (a, b) { return a.date.localeCompare(b.date); }).slice(0, 4);
    if (!items.length) {
      list.innerHTML = '<div class="event-meta">' + I18N.t("home.events.empty") + '</div>';
      return;
    }
    list.innerHTML = items.map(function (e) {
      var parts = I18N.date(e.date, { short: true }).split(" ");
      return '<div class="event-row">' +
        '<div class="date-badge"><span class="d">' + esc(parts[0]) + '</span><span class="m">' + esc(parts[1] || "") + '</span></div>' +
        '<div><div class="event-title">' + esc(I18N.pick(e, "title")) + '</div>' +
          '<div class="event-meta"><i data-lucide="clock"></i>' + esc(I18N.time(e.time)) + ' · ' + esc(I18N.pick(e, "venue")) + '</div>' +
        '</div>' +
        '<button type="button" class="ics-btn" data-ics="' + esc(e.id) + '" aria-label="' + esc(I18N.t("cta.addCalendar") + ": " + I18N.pick(e, "title")) + '"><i data-lucide="calendar-plus"></i></button>' +
      '</div>';
    }).join("");
    icons();
  }

  function initEvents() {
    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-ics]");
      if (btn) downloadICS(btn.getAttribute("data-ics"));
    });
  }

  /* ---------- gallery + videos ---------- */
  var galleryState = "All";
  var GALLERY_AR = ["2/3", "3/2", "3/2", "3/2", "4/3", "3/2", "4/3", "4/3", "3/2", "4/3", "4/3", "3/2"];

  function galleryItems() {
    return PROFILE.gallery.filter(function (g) {
      return galleryState === "All" || g.category === galleryState;
    });
  }

  function renderGallery() {
    var box = document.getElementById("gallery-grid");
    if (!box) return;
    var items = galleryItems();
    $$("[data-gallery-filter]").forEach(function (btn) {
      var active = btn.getAttribute("data-gallery-filter") === galleryState;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
    if (!items.length) {
      box.innerHTML = '<div class="empty-state" style="column-span:all"><span class="ico"><i data-lucide="image-off"></i></span><h3>' + I18N.t("home.gallery.empty") + '</h3></div>';
      icons();
      return;
    }
    box.innerHTML = items.map(function (g, i) {
      var ar = GALLERY_AR[PROFILE.gallery.indexOf(g) % GALLERY_AR.length];
      var wh = ar === "2/3" ? '600" height="900' : (ar === "3/2" ? '900" height="600' : '800" height="600');
      return '<button type="button" class="gallery-item" data-gallery-index="' + i + '" aria-label="' + esc(I18N.pick(g, "caption")) + '">' +
        '<img class="fade-img" src="' + esc(g.image) + '" alt="' + esc(I18N.pick(g, "caption")) + '" width="' + wh + '" loading="lazy" decoding="async" style="aspect-ratio:' + ar + ';object-fit:cover" onerror="this.onerror=null;this.src=\'/assets/img/fallback-wide.svg\'">' +
        '<span class="gallery-cap">' + esc(I18N.pick(g, "caption")) + '<span>' + esc(I18N.t("home.gallery." + g.category.toLowerCase())) + '</span></span>' +
      '</button>';
    }).join("");
    icons();
    initImages(box);
  }

  function renderVideos() {
    var row = document.getElementById("video-row");
    if (!row) return;
    row.innerHTML = PROFILE.videos.map(function (v, i) {
      return '<button type="button" class="video-card" data-video-index="' + i + '" aria-label="' + esc(I18N.t("cta.play") + ": " + I18N.pick(v, "title")) + '">' +
        '<img class="fade-img" src="' + esc(v.poster) + '" alt="' + esc(I18N.pick(v, "title")) + '" width="1200" height="675" loading="lazy" onerror="this.onerror=null;this.src=\'/assets/img/fallback-video.svg\'">' +
        '<span class="video-tag">' + esc(I18N.pick(v, "tag")) + '</span>' +
        '<span class="play-btn"><i data-lucide="play"></i></span>' +
        '<span class="video-info"><h3>' + esc(I18N.pick(v, "title")) + '</h3><p>' + esc(I18N.pick(v, "description")) + '</p></span>' +
      '</button>';
    }).join("");
    icons();
    initImages(row);
  }

  function initGallery() {
    var box = document.getElementById("gallery-grid");
    if (!box) return;
    renderGallery();
    $$("[data-gallery-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        galleryState = btn.getAttribute("data-gallery-filter");
        renderGallery();
      });
    });
    box.addEventListener("click", function (e) {
      var item = e.target.closest("[data-gallery-index]");
      if (!item) return;
      var items = galleryItems();
      var index = Number(item.getAttribute("data-gallery-index"));
      MP.openLightbox(items.map(function (g) {
        return { src: g.image, alt: I18N.pick(g, "caption"), caption: I18N.pick(g, "caption"), meta: I18N.t("home.gallery." + g.category.toLowerCase()) };
      }), index);
    });
    renderVideos();
    var row = document.getElementById("video-row");
    if (row) {
      row.addEventListener("click", function (e) {
        var card = e.target.closest("[data-video-index]");
        if (!card) return;
        MP.openVideo(PROFILE.videos[Number(card.getAttribute("data-video-index"))]);
      });
    }
  }

  /* ---------- FAQ ---------- */
  function renderFaq() {
    var list = document.getElementById("faq-list");
    if (!list) return;
    list.innerHTML = PROFILE.faqs.map(function (f, i) {
      return '<div class="faq-item' + (i === 0 ? " is-open" : "") + '">' +
        '<button type="button" class="faq-q" aria-expanded="' + (i === 0 ? "true" : "false") + '" aria-controls="faq-a-' + i + '"><span>' + esc(I18N.pick(f, "q")) + '</span><span class="faq-icon"><i data-lucide="plus"></i></span></button>' +
        '<div class="faq-a" id="faq-a-' + i + '"><div class="faq-a-inner"><p>' + esc(I18N.pick(f, "a")) + '</p></div></div>' +
      '</div>';
    }).join("");
    icons();
  }

  function initFaq() {
    var list = document.getElementById("faq-list");
    if (!list) return;
    renderFaq();
    list.addEventListener("click", function (e) {
      var q = e.target.closest(".faq-q");
      if (!q) return;
      var item = q.closest(".faq-item");
      var open = item.classList.contains("is-open");
      $$(".faq-item", list).forEach(function (i) {
        i.classList.remove("is-open");
        var b = i.querySelector(".faq-q");
        if (b) b.setAttribute("aria-expanded", "false");
      });
      if (!open) {
        item.classList.add("is-open");
        q.setAttribute("aria-expanded", "true");
      }
    });
  }

  /* ---------- parallax + tilt ---------- */
  function initHeroParallax() {
    var stage = document.getElementById("hero-stage");
    if (!stage || COARSE || REDUCED) return;
    var ticking = false;
    var x = 0, y = 0;
    stage.addEventListener("pointermove", function (e) {
      var r = stage.getBoundingClientRect();
      x = (e.clientX - r.left) / r.width - 0.5;
      y = (e.clientY - r.top) / r.height - 0.5;
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        stage.style.setProperty("--rx", (-5 + x * 9).toFixed(2) + "deg");
        stage.style.setProperty("--ry", (2 - y * 7).toFixed(2) + "deg");
        ticking = false;
      });
    });
    stage.addEventListener("pointerleave", function () {
      stage.style.setProperty("--rx", "-5deg");
      stage.style.setProperty("--ry", "2deg");
    });
  }

  function initTilt() {
    if (COARSE || REDUCED) return;
    var current = null;
    var ticking = false;
    var last = { x: 0, y: 0 };
    document.addEventListener("pointermove", function (e) {
      var card = e.target.closest("[data-tilt]");
      if (!card) return;
      current = card;
      var r = card.getBoundingClientRect();
      last.x = (e.clientX - r.left) / r.width - 0.5;
      last.y = (e.clientY - r.top) / r.height - 0.5;
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        if (current) {
          current.style.transform = "perspective(900px) rotateX(" + (-last.y * 4).toFixed(2) + "deg) rotateY(" + (last.x * 5).toFixed(2) + "deg) translateY(-3px)";
        }
        ticking = false;
      });
    }, { passive: true });
    document.addEventListener("pointerout", function (e) {
      var card = e.target.closest("[data-tilt]");
      if (!card) return;
      if (e.relatedTarget && card.contains(e.relatedTarget)) return;
      card.style.transform = "";
      if (current === card) current = null;
    });
  }

  /* ---------- scroll hint / marquee ---------- */
  function initScrollCue() {
    $$("[data-scroll-cue]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        var target = document.querySelector(el.getAttribute("data-scroll-cue"));
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" });
      });
    });
  }

  /* ---------- policy side navigation ---------- */
  function initPolicyNav() {
    var links = $$(".policy-nav a[href^='#']");
    if (!links.length) return;
    var map = {};
    links.forEach(function (link) {
      map[link.getAttribute("href").slice(1)] = link;
      link.addEventListener("click", function () {
        links.forEach(function (l) { l.classList.remove("is-active"); });
        link.classList.add("is-active");
      });
    });
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var link = map[entry.target.id];
        if (!link) return;
        links.forEach(function (l) { l.classList.remove("is-active"); });
        link.classList.add("is-active");
      });
    }, { rootMargin: "-26% 0px -62% 0px", threshold: 0 });
    $$(".policy-section-block").forEach(function (block) { io.observe(block); });
  }

  /* ---------- landing language refresh ---------- */
  function refreshLanding() {
    renderHeroStats();
    renderStats();
    renderJourney();
    renderVision();
    renderConstituency();
    renderProjectFilters();
    renderProjects();
    renderParliament();
    renderNewsTeaser();
    renderEvents();
    renderGallery();
    renderVideos();
    renderFaq();
  }

  function initLanding() {
    if (document.body.getAttribute("data-page") !== "home") return;
    refreshLanding();
    initProjects();
    initParliament();
    initEvents();
    initGallery();
    initFaq();
    initHeroParallax();
    initTilt();
    initScrollCue();
    initReveal(document);
    initImages(document);
  }

  /* ---------- boot ---------- */
  function boot() {
    mountChrome();
    I18N.init();
    hydrate();
    applyPageMeta();
    initTheme();
    initLanguage();
    initHeader();
    initPolicyNav();
    icons();

    window.addEventListener("mp:lang", function () {
      hydrate();
      applyPageMeta();
      initTheme();
      refreshLandingMetaOnly();
      if (document.body.getAttribute("data-page") === "home") {
        refreshLanding();
      }
      icons();
    });
    window.addEventListener("mp:theme", function () {
      var wa = document.getElementById("wa-bubble");
      if (wa) wa.style.color = "";
    });

    initImages(document);
    initReveal(document);
    initLanding();

    /* first-visit WhatsApp tooltip */
    var tip = document.querySelector("#wa-bubble .wa-tip");
    if (tip) {
      var seen = false;
      try { seen = localStorage.getItem((CONFIG.storageKeys && CONFIG.storageKeys.waTip) || "mp.waTip.v1") === "1"; } catch (err) {}
      if (!seen) {
        setTimeout(function () {
          tip.classList.add("is-visible");
          setTimeout(function () {
            tip.classList.remove("is-visible");
            try { localStorage.setItem((CONFIG.storageKeys && CONFIG.storageKeys.waTip) || "mp.waTip.v1", "1"); } catch (err) {}
          }, 4200);
        }, 4000);
      }
    }

    MP.booted = true;
    window.dispatchEvent(new CustomEvent("mp:ready"));
  }

  /* re-render only page meta on language changes outside the landing page */
  function refreshLandingMetaOnly() {
    if (document.body.getAttribute("data-page") !== "home") {
      var evs = document.querySelectorAll("[data-ics]");
      if (evs.length) renderEvents();
    }
  }

  window.MP = {
    esc: esc,
    money: function (n) { return I18N.money(n); },
    num: function (n) { return I18N.number(n); },
    number: function (n) { return I18N.number(n); },
    budget: function (n) { return I18N.budget(n); },
    date: function (iso, o) { return I18N.date(iso, o); },
    pick: function (obj, field) { return I18N.pick(obj, field); },
    read: read,
    write: write,
    remove: remove,
    toast: toast,
    waLink: waLink,
    openWa: openWa,
    copy: copy,
    refId: refId,
    icons: icons,
    lockScroll: lockScroll,
    unlockScroll: unlockScroll,
    openLightbox: openLightbox,
    closeLightbox: closeLightbox,
    openVideo: openVideo,
    closeVideo: closeVideo,
    downloadICS: downloadICS,
    todayISO: todayISO,
    debounce: debounce,
    mountChrome: mountChrome,
    initReveal: initReveal,
    initImages: initImages,
    img: img,
    booted: false,
    onReady: function (fn) {
      if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
      else if (window.MP && window.MP.booted) fn();
      else document.addEventListener("mp:ready", fn, { once: true });
    }
  };

  /* page scripts use MP.onReady; expose it before boot */
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
