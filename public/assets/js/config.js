/* ============================================================
   SITE CONFIG — the owner edits this file only.
   Everything here is read through CONFIG so the rest of the
   theme never hardcodes the office name, number or hours.
   ============================================================ */

const CONFIG = {
  /* ---- identity ---- */
  officeName: "Office of Farhan Kabir Chowdhury, MP",
  officeNameBn: "ফরহান কবির চৌধুরী এমপি-র কার্যালয়",
  refPrefix: "CD", // used on citizen-desk reference IDs, e.g. CD-261114-K7Q2
  partyLabel: "", // deliberately empty: this theme is non-partisan

  /* ---- WhatsApp handoff (international format, no + or spaces) ---- */
  whatsappNumber: "8801817807594",

  /* ---- language: "bn" or "en" (visitors can switch at any time) ---- */
  defaultLang: "bn",

  /* ---- office ---- */
  officeHours: "Sat–Thu, 10am–5pm",
  officeHoursBn: "শনি–বৃহস্পতি, সকাল ১০টা–বিকাল ৫টা",
  phoneDisplay: "+880 1817 807594",
  phoneDial: "+8801817807594",
  email: "citizen.desk@nabagram2.example",
  address: "Citizen Desk, Nabagram Sadar, Nabagram-2, Bangladesh",
  addressBn: "সিটিজেন ডেস্ক, নবগ্রাম সদর, নবগ্রাম-২, বাংলাদেশ",

  /* ---- appointment desk ---- */
  appointmentSlots: ["10:00", "11:00", "15:00", "16:00"],
  maxAppointmentDaysAhead: 60,
  maxPeoplePerAppointment: 6,

  /* ---- external links ---- */
  mapEmbed: "https://www.google.com/maps?q=Kushtia%2C%20Bangladesh&z=9&output=embed",
  social: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    youtube: "https://www.youtube.com/",
    tiktok: "https://www.tiktok.com/"
  },

  /* ---- local storage keys (versioned) ---- */
  storageKeys: {
    lang: "mp.lang.v1",
    theme: "mp.theme.v1",
    citizen: "mp.citizen.v1",
    history: "mp.history.v1",
    waTip: "mp.waTip.v1"
  }
};

/* expose for inline scripts and defensive checks */
window.CONFIG = CONFIG;
