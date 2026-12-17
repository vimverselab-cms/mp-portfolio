/* ============================================================
   CITIZEN DESK — three forms, validation, saved details,
   local history, reference IDs and the WhatsApp handoff.
   ============================================================ */
(function () {
  "use strict";

  var state = { type: "complaint", project: null, lastWa: "" };
  var saved = null;
  var history = [];
  var el = {};
  var REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var TYPE_META = {
    complaint: { title: "contact.formTitle", sub: "home.desk.complaintText", send: "contact.sendComplaint" },
    suggestion: { title: "contact.formTitleSuggestion", sub: "home.desk.suggestionText", send: "contact.sendSuggestion" },
    appointment: { title: "contact.formTitleAppointment", sub: "home.desk.appointmentText", send: "contact.sendAppointment" }
  };
  var URGENCY_KEY = { low: "contact.urgencyLow", normal: "contact.urgencyNormal", high: "contact.urgencyHigh" };
  var PROJECT_CATEGORY = {
    Roads: "road", Water: "water", Health: "health", Education: "education",
    Digital: "education", Agriculture: "other", Skills: "other", Sports: "other", Climate: "other"
  };

  function $(id) { return document.getElementById(id); }
  function esc(value) { return MP.esc(value); }

  function dateISO(d) {
    var y = d.getFullYear();
    var m = d.getMonth() + 1;
    var day = d.getDate();
    return y + "-" + (m < 10 ? "0" + m : m) + "-" + (day < 10 ? "0" + day : day);
  }

  function validPhone(value) {
    var v = String(value || "").replace(/[\s\-()]/g, "");
    return /^(?:\+?88)?01[3-9]\d{8}$/.test(v);
  }

  function unionById(id) { return (PROFILE.unions || []).filter(function (u) { return u.id === id; })[0]; }
  function categoryById(id) { return (PROFILE.complaintCategories || []).filter(function (c) { return c.id === id; })[0]; }
  function purposeById(id) { return (PROFILE.appointmentPurposes || []).filter(function (p) { return p.id === id; })[0]; }

  /* ---------- storage ---------- */
  function loadSaved() {
    var raw = MP.read(CONFIG.storageKeys.citizen, null);
    if (!raw || typeof raw !== "object") return null;
    var out = {};
    ["name", "phone", "area"].forEach(function (key) {
      if (typeof raw[key] === "string") out[key] = raw[key].slice(0, 160);
    });
    if (typeof raw.union === "string" && unionById(raw.union)) out.union = raw.union;
    return out.name || out.phone || out.area ? out : null;
  }
  function loadHistory() {
    var raw = MP.read(CONFIG.storageKeys.history, []);
    if (!Array.isArray(raw)) return [];
    return raw.filter(function (h) {
      return h && typeof h.ref === "string" && typeof h.type === "string" && typeof h.date === "string";
    }).slice(0, 20);
  }
  function persistHistory() {
    MP.write(CONFIG.storageKeys.history, history.slice(0, 20));
  }

  /* ---------- options ---------- */
  function fillOptions() {
    if (!el.union) return;
    var keep = {
      union: el.union.value,
      category: el.category.value,
      purpose: el.purpose.value,
      time: el.time.value,
      people: el.people.value
    };
    el.union.innerHTML = '<option value="" disabled selected>' + esc(I18N.t("contact.unionPh")) + '</option>' +
      PROFILE.unions.map(function (u) {
        return '<option value="' + esc(u.id) + '">' + esc(I18N.pick(u, "name")) + '</option>';
      }).join("");
    el.category.innerHTML = '<option value="" disabled selected>' + esc(I18N.t("contact.categoryPh")) + '</option>' +
      PROFILE.complaintCategories.map(function (c) {
        return '<option value="' + esc(c.id) + '">' + esc(I18N.pick(c, "label")) + '</option>';
      }).join("");
    el.purpose.innerHTML = '<option value="" disabled selected>' + esc(I18N.t("contact.purposePh")) + '</option>' +
      PROFILE.appointmentPurposes.map(function (p) {
        return '<option value="' + esc(p.id) + '">' + esc(I18N.pick(p, "label")) + '</option>';
      }).join("");
    el.time.innerHTML = '<option value="" disabled selected>' + esc(I18N.t("contact.timePh")) + '</option>' +
      (CONFIG.appointmentSlots || []).map(function (t) {
        return '<option value="' + esc(t) + '">' + esc(I18N.time(t)) + '</option>';
      }).join("");
    var max = Number(CONFIG.maxPeoplePerAppointment) || 6;
    var peopleOptions = [];
    for (var i = 1; i <= max; i += 1) peopleOptions.push('<option value="' + i + '">' + esc(I18N.number(i)) + '</option>');
    el.people.innerHTML = peopleOptions.join("");

    el.union.value = keep.union && unionById(keep.union) ? keep.union : "";
    el.category.value = keep.category && categoryById(keep.category) ? keep.category : "";
    el.purpose.value = keep.purpose && purposeById(keep.purpose) ? keep.purpose : "";
    el.time.value = keep.time && (CONFIG.appointmentSlots || []).indexOf(keep.time) !== -1 ? keep.time : "";
    el.people.value = keep.people && Number(keep.people) >= 1 && Number(keep.people) <= max ? keep.people : "1";
  }

  function applySaved() {
    saved = loadSaved();
    if (!saved) { el.savedBanner.hidden = true; return; }
    if (saved.name) el.name.value = saved.name;
    if (saved.phone) el.phone.value = saved.phone;
    if (saved.union && unionById(saved.union)) el.union.value = saved.union;
    if (saved.area) el.area.value = saved.area;
    el.savedBanner.hidden = false;
  }

  /* ---------- tab UI ---------- */
  function updateUrl() {
    try {
      var params = new URLSearchParams(window.location.search);
      params.set("tab", state.type);
      if (state.project && state.type === "complaint") params.set("project", state.project.id);
      else params.delete("project");
      var qs = params.toString();
      window.history.replaceState(null, "", window.location.pathname + (qs ? "?" + qs : "") + window.location.hash);
    } catch (err) {}
  }

  function setType(type, updateLink) {
    if (!TYPE_META[type]) type = "complaint";
    state.type = type;

    document.querySelectorAll("[data-tab]").forEach(function (btn) {
      var active = btn.getAttribute("data-tab") === type;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
      btn.setAttribute("tabindex", active ? "0" : "-1");
    });
    document.querySelectorAll("[data-for]").forEach(function (group) {
      group.hidden = group.getAttribute("data-for") !== type;
    });

    el.detailsField.hidden = type === "appointment";
    el.details.required = type !== "appointment";
    el.category.required = type === "complaint";
    el.purpose.required = type === "appointment";
    el.date.required = type === "appointment";
    el.time.required = type === "appointment";
    el.people.required = type === "appointment";

    el.formTitle.textContent = I18N.t(TYPE_META[type].title);
    el.formSub.textContent = I18N.t(TYPE_META[type].sub);
    el.sendLabel.textContent = I18N.t(TYPE_META[type].send);

    if (type === "suggestion") {
      el.detailsLabel.textContent = I18N.t("contact.suggestionLabel");
      el.details.placeholder = I18N.t("contact.detailsSuggestionPh");
    } else {
      el.detailsLabel.textContent = I18N.t("contact.details");
      el.details.placeholder = I18N.t("contact.detailsPh");
    }
    el.photoNote.hidden = type !== "complaint";
    el.projectBanner.hidden = !state.project || type !== "complaint";

    clearErrors();
    if (updateLink) updateUrl();
    MP.icons();
  }

  function syncUrgency() {
    var current = document.querySelector('input[name="urgency"]:checked');
    document.querySelectorAll("#urgency-row .radio-pill").forEach(function (label) {
      var input = label.querySelector("input");
      label.classList.toggle("is-picked", !!(input && input.checked));
    });
    return current ? current.value : "normal";
  }

  /* ---------- errors ---------- */
  function mark(target, on) {
    var field = target && target.closest ? target.closest(".field") : null;
    if (field) field.classList.toggle("has-error", !!on);
    if (target && target.setAttribute) target.setAttribute("aria-invalid", on ? "true" : "false");
  }
  function clearErrors() {
    el.error.hidden = true;
    el.error.innerHTML = "";
    document.querySelectorAll(".field.has-error").forEach(function (f) { f.classList.remove("has-error"); });
    document.querySelectorAll("#citizen-form [aria-invalid='true']").forEach(function (f) { f.setAttribute("aria-invalid", "false"); });
  }
  function showErrors(errors) {
    el.error.innerHTML = "<strong>" + esc(I18N.t("contact.errorTitle")) + "</strong><ul>" +
      errors.map(function (e) { return "<li>" + esc(e) + "</li>"; }).join("") + "</ul>";
    el.error.hidden = false;
    el.error.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "center" });
    var first = document.querySelector(".field.has-error .input, .field.has-error .select, .field.has-error .textarea, .field.has-error input");
    if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 260);
  }

  /* ---------- project context ---------- */
  function applyProject() {
    var id = new URLSearchParams(window.location.search).get("project");
    if (!id) return;
    var p = (PROFILE.projects || []).filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    state.project = p;
    if (state.type !== "complaint") setType("complaint", false);
    el.projectContextTitle.textContent = I18N.pick(p, "title") + " · " + p.id;
    el.projectBanner.hidden = false;
    var mapped = PROJECT_CATEGORY[p.category];
    if (mapped && categoryById(mapped)) el.category.value = mapped;
    updateUrl();
  }

  /* ---------- how it works ---------- */
  function renderSteps() {
    var box = document.getElementById("how-steps");
    if (!box) return;
    box.innerHTML = (PROFILE.howItWorks || []).map(function (s) {
      var icon = s.icon || "circle";
      return '<div class="step"><span class="n"><i data-lucide="' + esc(icon) + '"></i></span><div><h4>' +
        esc(I18N.pick(s, "title")) + '</h4><p>' + esc(I18N.pick(s, "text")) + '</p></div></div>';
    }).join("");
    MP.icons();
  }

  /* ---------- recent history ---------- */
  function typeLabel(type) {
    if (type === "suggestion") return I18N.t("contact.typeSuggestion");
    if (type === "appointment") return I18N.t("contact.typeAppointment");
    return I18N.t("contact.typeComplaint");
  }
  function renderRecent() {
    if (!el.recentList) return;
    if (!history.length) {
      el.recentList.innerHTML = '<p class="recent-empty">' + esc(I18N.t("contact.recentEmpty")) + '</p>';
      el.clearHistory.hidden = true;
      return;
    }
    el.recentList.innerHTML = history.slice(0, 3).map(function (h) {
      return '<div class="recent-item"><div><div class="ref">' + esc(h.ref) + '</div><div class="meta">' +
        esc(typeLabel(h.type)) + ' · ' + esc(MP.date(h.date)) + '</div></div>' +
        '<span class="status">' + esc(I18N.t("contact.sent")) + '</span></div>';
    }).join("");
    el.clearHistory.hidden = false;
  }

  /* ---------- counter ---------- */
  function updateCounter() {
    var n = el.details.value.length;
    var max = Number(el.details.getAttribute("maxlength")) || 600;
    el.detailsCount.textContent = I18N.number(n) + " / " + I18N.number(max);
    el.detailsCountWrap.classList.toggle("is-near", n > max - 60);
  }

  /* ---------- message ---------- */
  function timeNow() {
    var now = new Date();
    var time = now.toLocaleTimeString(I18N.lang() === "bn" ? "bn-BD" : "en-GB", { hour: "numeric", minute: "2-digit", hour12: true });
    return I18N.date(MP.todayISO()) + ", " + time;
  }
  function buildMessage(ref) {
    var name = el.name.value.trim();
    var phone = el.phone.value.trim();
    var union = unionById(el.union.value);
    var unionText = union ? I18N.pick(union, "name") : el.union.value;
    var area = el.area.value.trim();
    var lines = [];

    if (state.type === "complaint") {
      lines.push("📨 CITIZEN DESK — COMPLAINT — Ref: " + ref);
      lines.push("");
      lines.push("👤 Name: " + name);
      lines.push("📞 Phone: " + phone);
      lines.push("📍 Union/Ward: " + unionText + " · Area: " + area);
      if (state.project) lines.push("🏗️ Project: " + I18N.pick(state.project, "title") + " (" + state.project.id + ")");
      var cat = categoryById(el.category.value);
      lines.push("🏷️ Category: " + (cat ? I18N.pick(cat, "label") : el.category.value));
      var urgency = syncUrgency();
      lines.push("⚠️ Urgency: " + I18N.t(URGENCY_KEY[urgency] || "contact.urgencyNormal"));
      lines.push("📝 Details: " + el.details.value.trim());
      lines.push("Time: " + timeNow());
      lines.push("(I will send photos next)");
    } else if (state.type === "suggestion") {
      lines.push("📨 CITIZEN DESK — SUGGESTION — Ref: " + ref);
      lines.push("");
      lines.push("👤 Name: " + name);
      lines.push("📞 Phone: " + phone);
      lines.push("📍 Union/Ward: " + unionText + " · Area: " + area);
      lines.push("📝 Suggestion: " + el.details.value.trim());
      lines.push("Time: " + timeNow());
    } else {
      var purpose = purposeById(el.purpose.value);
      lines.push("📨 CITIZEN DESK — APPOINTMENT — Ref: " + ref);
      lines.push("");
      lines.push("👤 Name: " + name);
      lines.push("📞 Phone: " + phone);
      lines.push("📍 Union/Ward: " + unionText + " · Area: " + area);
      lines.push("🏛️ Purpose: " + (purpose ? I18N.pick(purpose, "label") : el.purpose.value));
      lines.push("📅 Preferred date: " + I18N.date(el.date.value));
      lines.push("🕘 Preferred time: " + I18N.time(el.time.value));
      lines.push("👥 Number of people: " + I18N.number(el.people.value));
      if (el.note.value.trim()) lines.push("📝 Note: " + el.note.value.trim());
      lines.push("Time: " + timeNow());
    }

    var text = lines.join("\n");
    if (text.length > 1800) text = text.slice(0, 1780) + "…";
    return text;
  }

  /* ---------- success ---------- */
  function expectedKey() {
    if (state.type === "suggestion") return "contact.responseSuggestion";
    if (state.type === "appointment") return "contact.responseAppointment";
    return "contact.responseComplaint";
  }
  function showSuccess(ref, url) {
    state.lastWa = url;
    el.formHead.hidden = true;
    el.formTabs.hidden = true;
    el.formWrap.hidden = true;
    el.formSuccess.hidden = false;
    el.successRef.textContent = ref;
    el.successWa.setAttribute("href", url);
    el.successExpected.textContent = I18N.t(expectedKey());
    MP.icons();
    setTimeout(function () { el.formSuccess.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "center" }); }, 60);
  }

  function resetForm() {
    el.formSuccess.hidden = true;
    el.formHead.hidden = false;
    el.formTabs.hidden = false;
    el.formWrap.hidden = false;
    el.details.value = "";
    el.note.value = "";
    el.category.value = "";
    el.purpose.value = "";
    el.date.value = "";
    el.time.value = "";
    el.people.value = "1";
    setUrgency("normal");
    state.project = null;
    el.projectBanner.hidden = true;
    if (saved) el.savedBanner.hidden = false;
    updateUrl();
    updateCounter();
    clearErrors();
    setType(state.type, true);
    setTimeout(function () { el.formHead.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth", block: "start" }); }, 60);
    MP.icons();
  }

  function setUrgency(value) {
    document.querySelectorAll('input[name="urgency"]').forEach(function (input) {
      input.checked = input.value === value;
    });
    syncUrgency();
  }

  /* ---------- submit ---------- */
  function validate() {
    var errors = [];
    var name = el.name.value.trim();
    var phone = el.phone.value.trim();
    var area = el.area.value.trim();
    var union = el.union.value;

    if (!name || name.length < 2) { errors.push(I18N.t("contact.errName")); mark(el.name, true); }
    if (!validPhone(phone)) { errors.push(I18N.t("contact.errPhone")); mark(el.phone, true); }
    if (!union || !unionById(union)) { errors.push(I18N.t("contact.errUnion")); mark(el.union, true); }
    if (!area || area.length < 2) { errors.push(I18N.t("contact.errArea")); mark(el.area, true); }

    if (state.type === "complaint") {
      if (!el.category.value || !categoryById(el.category.value)) { errors.push(I18N.t("contact.errCategory")); mark(el.category, true); }
      if (el.details.value.trim().length < 20) { errors.push(I18N.t("contact.errDetails")); mark(el.details, true); }
    } else if (state.type === "suggestion") {
      if (el.details.value.trim().length < 20) { errors.push(I18N.t("contact.errDetails")); mark(el.details, true); }
    } else {
      if (!el.purpose.value || !purposeById(el.purpose.value)) { errors.push(I18N.t("contact.errPurpose")); mark(el.purpose, true); }
      var today = MP.todayISO();
      var maxD = new Date();
      maxD.setDate(maxD.getDate() + (Number(CONFIG.maxAppointmentDaysAhead) || 60));
      var max = dateISO(maxD);
      if (!el.date.value) { errors.push(I18N.t("contact.errDate")); mark(el.date, true); }
      else if (el.date.value < today) { errors.push(I18N.t("contact.errDatePast")); mark(el.date, true); }
      else if (el.date.value > max) { errors.push(I18N.t("contact.errDateFar")); mark(el.date, true); }
      else if (I18N.weekdayIndex(el.date.value) === 5) { errors.push(I18N.t("contact.errDateFriday")); mark(el.date, true); }
      if (!el.time.value) { errors.push(I18N.t("contact.errTime")); mark(el.time, true); }
      var ppl = Number(el.people.value);
      if (!ppl || ppl < 1 || ppl > (Number(CONFIG.maxPeoplePerAppointment) || 6)) { errors.push(I18N.t("contact.errPeople")); mark(el.people, true); }
    }
    return errors;
  }

  function submit(e) {
    e.preventDefault();
    clearErrors();
    var errors = validate();
    if (errors.length) { showErrors(errors); return; }

    var ref = MP.refId();
    var message = buildMessage(ref);
    var url = MP.waLink(message);
    var name = el.name.value.trim();
    var phone = el.phone.value.trim();
    var union = el.union.value;
    var area = el.area.value.trim();

    if (el.save.checked) {
      saved = { name: name, phone: phone, union: union, area: area };
      MP.write(CONFIG.storageKeys.citizen, saved);
      el.savedBanner.hidden = false;
    }

    history = [{ ref: ref, type: state.type, date: MP.todayISO(), at: new Date().toISOString(), name: name }]
      .concat(history).slice(0, 20);
    persistHistory();
    renderRecent();

    showSuccess(ref, url);
    MP.openWa(url);
  }

  /* ---------- language refresh ---------- */
  function refreshLanguage() {
    var keep = {
      union: el.union.value,
      category: el.category.value,
      purpose: el.purpose.value,
      time: el.time.value,
      people: el.people.value
    };
    fillOptions();
    if (keep.union && unionById(keep.union)) el.union.value = keep.union;
    if (keep.category && categoryById(keep.category)) el.category.value = keep.category;
    if (keep.purpose && purposeById(keep.purpose)) el.purpose.value = keep.purpose;
    if (keep.time) el.time.value = keep.time;
    if (keep.people) el.people.value = keep.people;
    if (state.project) {
      el.projectContextTitle.textContent = I18N.pick(state.project, "title") + " · " + state.project.id;
      el.projectBanner.hidden = state.type !== "complaint";
    }
    setType(state.type, false);
    updateCounter();
    renderRecent();
    renderSteps();
    if (!el.formSuccess.hidden) el.successExpected.textContent = I18N.t(expectedKey());
    MP.icons();
  }

  /* ---------- boot ---------- */
  function boot() {
    el.name = $("c-name");
    el.phone = $("c-phone");
    el.union = $("c-union");
    el.area = $("c-area");
    el.category = $("c-category");
    el.urgencyRow = $("urgency-row");
    el.details = $("c-details");
    el.detailsLabel = $("details-label");
    el.detailsCount = $("details-count");
    el.detailsCountWrap = $("details-count-wrap");
    el.detailsField = $("details-field");
    el.photoNote = $("photo-note");
    el.purpose = $("c-purpose");
    el.date = $("c-date");
    el.time = $("c-time");
    el.people = $("c-people");
    el.note = $("c-note");
    el.save = $("c-save");
    el.form = $("citizen-form");
    el.error = $("form-error");
    el.savedBanner = $("saved-banner");
    el.projectBanner = $("project-banner");
    el.projectContextTitle = $("project-context-title");
    el.recentList = $("recent-list");
    el.clearHistory = $("clear-history");
    el.formHead = $("form-head");
    el.formTabs = $("form-tabs");
    el.formWrap = $("form-wrap");
    el.formSuccess = $("form-success");
    el.formTitle = $("form-title");
    el.formSub = $("form-sub");
    el.sendLabel = $("send-label");
    el.successRef = $("success-ref");
    el.successExpected = $("success-expected");
    el.successWa = $("success-wa");
    el.successAnother = $("success-another");

    history = loadHistory();
    fillOptions();

    var initial = new URLSearchParams(window.location.search).get("tab");
    if (!TYPE_META[initial]) initial = "complaint";
    setType(initial, false);
    applySaved();
    applyProject();
    renderRecent();
    renderSteps();
    updateCounter();
    syncUrgency();

    var now = new Date();
    var max = new Date(now.getFullYear(), now.getMonth(), now.getDate() + (Number(CONFIG.maxAppointmentDaysAhead) || 60));
    el.date.min = MP.todayISO();
    el.date.max = dateISO(max);

    el.details.addEventListener("input", function () { updateCounter(); mark(el.details, false); });
    [el.name, el.phone, el.area, el.note].forEach(function (input) {
      input.addEventListener("input", function () { mark(input, false); });
    });
    [el.union, el.category, el.purpose, el.date, el.time, el.people].forEach(function (input) {
      input.addEventListener("change", function () { mark(input, false); });
    });
    el.urgencyRow.addEventListener("change", syncUrgency);

    document.querySelectorAll("[data-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () { setType(btn.getAttribute("data-tab"), true); });
    });
    el.formTabs.addEventListener("keydown", function (e) {
      if (["ArrowRight", "ArrowLeft", "Home", "End"].indexOf(e.key) === -1) return;
      e.preventDefault();
      var tabs = Array.prototype.slice.call(document.querySelectorAll("[data-tab]"));
      var index = tabs.indexOf(document.activeElement);
      if (index < 0) index = 0;
      var next = index;
      if (e.key === "ArrowRight") next = (index + 1) % tabs.length;
      if (e.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
      if (e.key === "Home") next = 0;
      if (e.key === "End") next = tabs.length - 1;
      tabs[next].focus();
      setType(tabs[next].getAttribute("data-tab"), true);
    });

    el.form.addEventListener("submit", submit);
    el.successAnother.addEventListener("click", resetForm);
    el.successWa.addEventListener("click", function () {
      if (!state.lastWa) return;
    });

    $("clear-saved").addEventListener("click", function () {
      MP.remove(CONFIG.storageKeys.citizen);
      saved = null;
      el.savedBanner.hidden = true;
      el.name.value = "";
      el.phone.value = "";
      el.union.value = "";
      el.area.value = "";
      MP.toast(I18N.t("toast.cleared"));
    });
    el.clearHistory.addEventListener("click", function () {
      MP.remove(CONFIG.storageKeys.history);
      history = [];
      renderRecent();
      MP.toast(I18N.t("toast.historyCleared"));
    });
    $("project-clear").addEventListener("click", function () {
      state.project = null;
      el.projectBanner.hidden = true;
      updateUrl();
    });

    window.addEventListener("mp:lang", refreshLanguage);
    MP.icons();
  }

  MP.onReady(boot);
})();
