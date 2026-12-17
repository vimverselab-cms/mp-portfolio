/* ============================================================
   PROFILE DATA — edit names, projects, news, events and photos.
   Every entry has an English field and a matching *Bn field.
   Image URLs are loaded from the Pexels CDN (see CREDITS.md).
   ============================================================ */

const PX = "https://images.pexels.com/photos/";
const px = function (id, w) {
  return PX + id + "/pexels-photo-" + id + ".jpeg?auto=compress&cs=tinysrgb&w=" + (w || 1000);
};

const ASSETS = {
  portrait: px(7580763, 1200),
  meeting: px(36384099, 1200),
  columns: px(14544989, 1200),
  roadAerial: px(18746989, 1200),
  roadVillage: px(35469061, 1000),
  roadField: px(20432036, 1000),
  schoolClass: px(35552292, 1000),
  schoolHappy: px(37249876, 1000),
  schoolTeacher: px(36666949, 1000),
  medicalCampus: px(33977829, 1000),
  vaccination: px(20471645, 1000),
  doctor: px(19438557, 1000),
  bridge: px(33626638, 1200),
  waterPump: px(35093531, 1000),
  farmer: px(36848619, 1000),
  riceAerial: px(36500842, 1000),
  solarHouse: px(40878085, 1000),
  solarAerial: px(15663103, 1000),
  sewing: px(36437966, 1000),
  computer: px(35571660, 1000),
  cricket: px(34992748, 1000),
  market: px(34964890, 1000),
  flood: px(39164204, 1200),
  floodShelter: px(35582362, 1000),
  fisherman: px(30553139, 1000),
  students: px(40094668, 1000),
  rickshaw: px(24454698, 1000),
  pineapple: px(35188822, 1000)
};

const PROFILE = {
  profile: {
    name: "Farhan Kabir Chowdhury",
    nameBn: "ফরহান কবির চৌধুরী",
    title: "Member of Parliament",
    titleBn: "সংসদ সদস্য",
    constituency: "Nabagram-2, North Bengal",
    constituencyBn: "নবগ্রাম-২, উত্তরবঙ্গ",
    partyLabel: "",
    photo: ASSETS.portrait,
    photoAlt: "Portrait of Farhan Kabir Chowdhury in a blue suit, reviewing papers by an office window",
    signature: "Farhan Kabir",
    bio: "Farhan Kabir Chowdhury has represented Nabagram-2 in Parliament since 2019. He grew up in Char Kashem, where his father taught at the village high school and his mother ran a small tailoring shop. Before entering public life he taught economics at Nabagram Government College and helped set up an evening school for working children.\n\nIn Parliament he sits on the Standing Committee on Rural Development and Local Government. His constituency work is built around one promise: every citizen should be able to reach the office, get a reference number, and receive a reply. The Citizen Desk now handles complaints, suggestions and appointment requests six days a week, and publishes a monthly summary of what was resolved.\n\nHe lives in Nabagram Sadar with his wife, a teacher, and their two children. When the House is not in session he spends Fridays in the unions, holding open meetings rather than stage events.",
    bioBn: "ফরহান কবির চৌধুরী ২০১৯ সাল থেকে সংসদে নবগ্রাম-২ আসনের প্রতিনিধিত্ব করছেন। তাঁর বেড়ে ওঠা চর কাশেমে; বাবা গ্রামের উচ্চ বিদ্যালয়ে পড়াতেন, মা চালাতেন ছোট একটি দর্জির দোকান। জনজীবনে আসার আগে তিনি নবগ্রাম সরকারি কলেজে অর্থনীতি পড়াতেন এবং কাজ করা শিশুদের জন্য একটি সান্ধ্য বিদ্যালয় গড়ে তুলতে সহায়তা করেন।\n\nসংসদে তিনি পল্লী উন্নয়ন ও স্থানীয় সরকার স্থায়ী কমিটির সদস্য। তাঁর নির্বাচনী কাজ একটি প্রতিশ্রুতিকে ঘিরে: প্রতিটি নাগরিক যেন কার্যালয়ে পৌঁছাতে পারেন, একটি রেফারেন্স নম্বর পান এবং উত্তর পান। নাগরিক ডেস্ক এখন সপ্তাহে ছয় দিন অভিযোগ, পরামর্শ ও সাক্ষাতের আবেদন গ্রহণ করে এবং প্রতি মাসে কী কী সমাধান হয়েছে তার সারসংক্ষেপ প্রকাশ করে।\n\nতিনি স্ত্রী—একজন শিক্ষক—এবং দুই সন্তানকে নিয়ে নবগ্রাম সদরে থাকেন। সংসদ অধিবেশন না থাকলে শুক্রবারে তিনি ইউনিয়নগুলিতে খোলা আলোচনা করেন, মঞ্চনির্ভর অনুষ্ঠান নয়।",
    quote: "Every file that reaches this desk is a family's future. It deserves a number, a reply and a follow-up.",
    quoteBn: "এই ডেস্কে আসা প্রতিটি ফাইল একটি পরিবারের ভবিষ্যৎ। এর প্রাপ্য একটি নম্বর, একটি উত্তর এবং একটি ফলো-আপ।",
    journey: [
      {
        year: "1988",
        title: "Born in Char Kashem",
        titleBn: "চর কাশেমে জন্ম",
        text: "The third of four children in a schoolteacher's family.",
        textBn: "স্কুলশিক্ষকের পরিবারে চার সন্তানের মধ্যে তৃতীয়।"
      },
      {
        year: "2008",
        title: "Economics at Rajshahi University",
        titleBn: "রাজশাহী বিশ্ববিদ্যালয়ে অর্থনীতি",
        text: "Graduated with a focus on rural labour and small markets.",
        textBn: "পল্লীশ্রম ও ছোট বাজারের ওপর গবেষণা নিয়ে স্নাতক সম্পন্ন করেন।"
      },
      {
        year: "2012",
        title: "Teacher and evening school",
        titleBn: "শিক্ষক ও সান্ধ্য বিদ্যালয়",
        text: "Joined Nabagram Government College and opened a free evening class for working children.",
        textBn: "নবগ্রাম সরকারি কলেজে যোগ দেন এবং কাজ করা শিশুদের জন্য বিনামূল্যে সান্ধ্য ক্লাস চালু করেন।"
      },
      {
        year: "2014",
        title: "Nabagram Unnayan Sangathan",
        titleBn: "নবগ্রাম উন্নয়ন সংগঠন",
        text: "Co-founded a village group that built 11km of feeder roads and 42 rainwater harvesting points.",
        textBn: "গ্রামীণ সংগঠনটি সহপ্রতিষ্ঠা করেন, যেটি ১১ কিমি ফিডার রোড ও ৪২টি বৃষ্টির পানি সংরক্ষণ কেন্দ্র নির্মাণ করে।"
      },
      {
        year: "2019",
        title: "Elected Member of Parliament",
        titleBn: "সংসদ সদস্য নির্বাচিত",
        text: "Began the constituency office with four staff and a paper register that is now digital.",
        textBn: "চারজন কর্মী ও একটি কাগজের রেজিস্টার দিয়ে নির্বাচনী কার্যালয় শুরু করেন; এখন তা ডিজিটাল।"
      },
      {
        year: "2024",
        title: "Citizen Desk launched",
        titleBn: "নাগরিক ডেস্ক চালু",
        text: "Introduced reference numbers and a 72-hour first-response standard.",
        textBn: "রেফারেন্স নম্বর ও ৭২ ঘণ্টায় প্রথম উত্তরের মানদণ্ড চালু করেন।"
      },
      {
        year: "2026",
        title: "A record to defend",
        titleBn: "যে রেকর্ড নিয়ে কাজ চলছে",
        text: "142km of roads upgraded, 38 schools reached, 12,480 citizen cases resolved.",
        textBn: "১৪২ কিমি সড়ক উন্নীত, ৩৮টি বিদ্যালয়ে সহায়তা, ১২,৪৮০ নাগরিক মামলা নিষ্পত্তি।"
      }
    ]
  },

  keyNumbers: [
    { value: 142, suffix: " km", label: "Roads upgraded", labelBn: "সড়ক উন্নীত", icon: "route" },
    { value: 38, suffix: "", label: "Schools reached", labelBn: "বিদ্যালয়ে সহায়তা", icon: "graduation-cap" },
    { value: 12480, suffix: "", label: "Citizen cases resolved", labelBn: "নাগরিক মামলা নিষ্পত্তি", icon: "file-check-2" },
    { value: 96214, suffix: "", label: "People served", labelBn: "মানুষের সেবা", icon: "users" }
  ],

  vision: [
    {
      id: "education",
      icon: "graduation-cap",
      title: "Education",
      titleBn: "শিক্ষা",
      lead: "Every child within 15 minutes of a good school.",
      leadBn: "প্রতিটি শিশু যেন ১৫ মিনিটের মধ্যে একটি ভালো বিদ্যালয়ে পৌঁছাতে পারে।",
      promises: [
        { text: "38 schools upgraded with libraries and safe water", textBn: "৩৮টি বিদ্যালয়ে লাইব্রেরি ও নিরাপদ পানি", status: "Done" },
        { text: "120 classrooms equipped with digital boards", textBn: "১২০টি শ্রেণিকক্ষে ডিজিটাল বোর্ড", status: "In progress" },
        { text: "Two new secondary schools in Char Kashem and Goalpara", textBn: "চর কাশেম ও গোয়ালপাড়ায় দুটি নতুন মাধ্যমিক বিদ্যালয়", status: "Planned" }
      ]
    },
    {
      id: "health",
      icon: "stethoscope",
      title: "Health",
      titleBn: "স্বাস্থ্য",
      lead: "A clinic that never turns a mother away.",
      leadBn: "এমন একটি স্বাস্থ্যকেন্দ্র, যা কোনো মাকে ফিরিয়ে দেয় না।",
      promises: [
        { text: "Six union health centres staffed every day", textBn: "ছয়টি ইউনিয়ন স্বাস্থ্যকেন্দ্রে প্রতিদিন জনবল", status: "Done" },
        { text: "24/7 ambulance cover for all nine unions", textBn: "নয়টি ইউনিয়নে ২৪/৭ অ্যাম্বুলেন্স", status: "In progress" },
        { text: "Dialysis unit at Nabagram Sadar Health Centre", textBn: "নবগ্রাম সদর স্বাস্থ্যকেন্দ্রে ডায়ালাইসিস ইউনিট", status: "Planned" }
      ]
    },
    {
      id: "roads",
      icon: "route",
      title: "Roads & connectivity",
      titleBn: "সড়ক ও যোগাযোগ",
      lead: "Roads that hold through the monsoon.",
      leadBn: "বর্ষা এলেও যে সড়ক টেকে।",
      promises: [
        { text: "142km of roads rebuilt or repaired", textBn: "১৪২ কিমি সড়ক নতুন করে নির্মাণ বা মেরামত", status: "Done" },
        { text: "34km of village roads raised above flood level", textBn: "৩৪ কিমি গ্রামীণ সড়ক বন্যার উচ্চতার ওপরে", status: "In progress" },
        { text: "Two bridges over the Rupsha at Char Kashem and Chandpur", textBn: "চর কাশেম ও চাঁদপুরে রূপসা নদীর ওপর দুটি সেতু", status: "Planned" }
      ]
    },
    {
      id: "jobs",
      icon: "briefcase-business",
      title: "Jobs & enterprise",
      titleBn: "কর্মসংস্থান ও উদ্যোগ",
      lead: "Work that lets young people stay.",
      leadBn: "এমন কাজ, যা তরুণদের এলাকায় থাকতে দেয়।",
      promises: [
        { text: "1,200 young people trained in trades and digital work", textBn: "১,২০০ তরুণকে কারিগরি ও ডিজিটাল কাজে প্রশিক্ষণ", status: "Done" },
        { text: "SME loan desk at the citizen office", textBn: "নাগরিক কার্যালয়ে ক্ষুদ্রঋণ ডেস্ক", status: "In progress" },
        { text: "Agro-processing park beside the Boro Bazar", textBn: "বড় বাজারের পাশে কৃষিপণ্য প্রক্রিয়াকরণ পার্ক", status: "Planned" }
      ]
    },
    {
      id: "youth",
      icon: "trophy",
      title: "Youth & sports",
      titleBn: "তরুণ ও ক্রীড়া",
      lead: "Space to play, skills to build.",
      leadBn: "খেলার জায়গা, দক্ষতা গড়ার সুযোগ।",
      promises: [
        { text: "Nine village sports grounds reopened", textBn: "নয়টি গ্রামীণ খেলার মাঠ পুনরায় চালু", status: "Done" },
        { text: "A computer lab in every union", textBn: "প্রতিটি ইউনিয়নে কম্পিউটার ল্যাব", status: "In progress" },
        { text: "Nabagram Youth Games revived as an annual event", textBn: "নবগ্রাম যুব গেমস প্রতি বছর আয়োজন", status: "Done" }
      ]
    },
    {
      id: "women",
      icon: "flower-2",
      title: "Women & inclusion",
      titleBn: "নারী ও অন্তর্ভুক্তি",
      lead: "Every woman counted, every voice heard.",
      leadBn: "প্রতিটি নারী গণনায়, প্রতিটি কণ্ঠ শোনা হবে।",
      promises: [
        { text: "Nine women's cooperatives with bank accounts", textBn: "ব্যাংক হিসাবসহ নয়টি নারী সমবায়", status: "Done" },
        { text: "240 sewing machines and six training rooms", textBn: "২৪০টি সেলাই মেশিন ও ছয়টি প্রশিক্ষণ কক্ষ", status: "In progress" },
        { text: "Childcare corner at the citizen desk", textBn: "নাগরিক ডেস্কে শিশু যত্নের কর্নার", status: "Planned" }
      ]
    }
  ],

  constituency: {
    seat: "Nabagram-2",
    seatBn: "নবগ্রাম-২",
    region: "North Bengal",
    regionBn: "উত্তরবঙ্গ",
    summary: "Nine unions along the Rupsha, a mix of char villages, paddy land and small market towns. The constituency office is in Nabagram Sadar, a 25-minute drive from the district hospital.",
    summaryBn: "রূপসা নদীর পাশে নয়টি ইউনিয়ন—চর গ্রাম, ধানি জমি ও ছোট বাজারশহরের মিশ্রণ। নির্বাচনী কার্যালয় নবগ্রাম সদরে; জেলা হাসপাতাল থেকে ২৫ মিনিটের পথ।",
    mapNote: "Illustrative map. Replace this embed with your own constituency in assets/js/config.js.",
    mapNoteBn: "এটি একটি নমুনা মানচিত্র। assets/js/config.js-এ আপনার নিজের নির্বাচনী এলাকার মানচিত্র বসান।",
    facts: [
      { label: "Population", labelBn: "জনসংখ্যা", value: "96,214", valueBn: "৯৬,২১৪" },
      { label: "Area", labelBn: "আয়তন", value: "284 km²", valueBn: "২৮৪ বর্গকিমি" },
      { label: "Unions & wards", labelBn: "ইউনিয়ন ও ওয়ার্ড", value: "9", valueBn: "৯" },
      { label: "Villages", labelBn: "গ্রাম", value: "112", valueBn: "১১২" },
      { label: "Schools", labelBn: "বিদ্যালয়", value: "38", valueBn: "৩৮" },
      { label: "Health centres", labelBn: "স্বাস্থ্য কেন্দ্র", value: "6", valueBn: "৬" },
      { label: "Voter turnout, 2024", labelBn: "ভোটার উপস্থিতি, ২০২৪", value: "74.2%", valueBn: "৭৪.২%" }
    ],
    livelihoods: ["Paddy and jute", "Vegetables and pineapple", "Small trade", "Fishing", "Handloom and tailoring"],
    livelihoodsBn: ["ধান ও পাট", "সবজি ও আনারস", "ক্ষুদ্র বাণিজ্য", "মাছ ধরা", "তাঁত ও দর্জি"],
    rivers: ["Rupsha", "Dharla", "Chandpur canal"],
    riversBn: ["রূপসা", "ধরলা", "চাঁদপুর খাল"]
  },

  unions: [
    { id: "sadar", name: "Nabagram Sadar", nameBn: "নবগ্রাম সদর" },
    { id: "purbo", name: "Purbo Nabagram", nameBn: "পূর্ব নবগ্রাম" },
    { id: "paschim", name: "Paschim Nabagram", nameBn: "পশ্চিম নবগ্রাম" },
    { id: "goalpara", name: "Goalpara", nameBn: "গোয়ালপাড়া" },
    { id: "rupsha", name: "Rupsha", nameBn: "রূপসা" },
    { id: "chandpur", name: "Chandpur", nameBn: "চাঁদপুর" },
    { id: "boro", name: "Boro Bazar", nameBn: "বড় বাজার" },
    { id: "char", name: "Char Kashem", nameBn: "চর কাশেম" },
    { id: "newpara", name: "Newpara", nameBn: "নিউপাড়া" }
  ],

  projects: [
    {
      id: "nabagram-goalpara-road",
      title: "Nabagram–Goalpara all-weather road",
      titleBn: "নবগ্রাম–গোয়ালপাড়া সারা বছর চলাচলযোগ্য সড়ক",
      category: "Roads",
      area: "Nabagram Sadar",
      areaBn: "নবগ্রাম সদর",
      status: "Ongoing",
      progress: 68,
      budget: 185000000,
      startDate: "2025-01-15",
      endDate: "2026-12-30",
      images: [ASSETS.roadAerial, ASSETS.roadVillage, ASSETS.roadField],
      summary: "14.2km of village road rebuilt with drainage, culverts, streetlights and a raised embankment that stays open through the monsoon.",
      summaryBn: "১৪.২ কিলোমিটার গ্রামীণ সড়ক নতুন করে নির্মাণ—ড্রেন, কালভার্ট, স্ট্রিটলাইট এবং উঁচু বাঁধসহ, যাতে বর্ষায়ও চলাচল বন্ধ না হয়।",
      details: "The road connects Nabagram Sadar with the Goalpara and Rupsha unions, where 18,400 people live and most farmers take produce to Boro Bazar twice a week. The old road was unpaved for 9.6km and flooded for weeks each monsoon. The new design raises the carriageway by 1.2 metres, adds 11 culverts and separates storm water from the village pond network. Local labour was used for earthworks, and a maintenance committee of three union representatives reviews the work every month.",
      detailsBn: "সড়কটি নবগ্রাম সদরকে গোয়ালপাড়া ও রূপসা ইউনিয়নের সঙ্গে যুক্ত করে; সেখানে ১৮,৪০০ মানুষ থাকেন এবং বেশিরভাগ কৃষক সপ্তাহে দুবার বড় বাজারে পণ্য নিয়ে যান। পুরোনো সড়কের ৯.৬ কিলোমিটার কাঁচা ছিল এবং প্রতি বর্ষায় সপ্তাহের পর সপ্তাহ পানিতে ডুবে থাকত। নতুন নকশায় রাস্তা ১.২ মিটার উঁচু করা হয়েছে, ১১টি কালভার্ট যোগ হয়েছে এবং বৃষ্টির পানি গ্রামের পুকুর ব্যবস্থা থেকে আলাদা করা হয়েছে। মাটির কাজে স্থানীয় শ্রমিক নিয়োগ করা হয়েছে; তিন ইউনিয়ন প্রতিনিধির একটি রক্ষণাবেক্ষণ কমিটি প্রতি মাসে কাজ পরিদর্শন করে।",
      scope: [
        { text: "14.2km carriageway, 5.5m wide with 1.2m raised embankment", textBn: "১৪.২ কিমি রাস্তা, ৫.৫ মিটার চওড়া, ১.২ মিটার উঁচু বাঁধ" },
        { text: "11 culverts and 3.8km of roadside drainage", textBn: "১১টি কালভার্ট ও ৩.৮ কিমি রাস্তার পাশে ড্রেন" },
        { text: "220 solar streetlights at village junctions", textBn: "গ্রামের মোড়ে ২২০টি সোলার স্ট্রিটলাইট" },
        { text: "Three bus bays and a bicycle lane near the market", textBn: "বাজারের কাছে তিনটি বাস বে ও একটি সাইকেল লেন" }
      ],
      milestones: [
        { date: "2025-01-15", title: "Work order issued", titleBn: "কাজের আদেশ জারি", text: "Contract signed with the union maintenance committee formed.", textBn: "ইউনিয়ন রক্ষণাবেক্ষণ কমিটি গঠন করে চুক্তি স্বাক্ষর।" },
        { date: "2025-11-20", title: "8.4km base complete", titleBn: "৮.৪ কিমি ভিত্তি সম্পন্ন", text: "First stretch opened to light traffic before the winter harvest.", textBn: "শীতকালীন ফসলের আগে প্রথম অংশে হালকা যান চলাচল শুরু।" },
        { date: "2026-06-15", title: "Drainage finished", titleBn: "ড্রেন শেষ", text: "Culverts and side drains completed before the monsoon.", textBn: "বর্ষার আগে কালভার্ট ও পাশের ড্রেন শেষ।" },
        { date: "2026-12-30", title: "Handover", titleBn: "হস্তান্তর", text: "Streetlights, bus bays and final inspection.", textBn: "স্ট্রিটলাইট, বাস বে ও চূড়ান্ত পরিদর্শন।" }
      ],
      updates: [
        { date: "2026-10-28", title: "Crossing 68% completion", titleBn: "৬৮% অগ্রগতি", text: "12.1km of the carriageway is now open; the remaining 2.1km is in the final base layer.", textBn: "১২.১ কিমি রাস্তা খোলা হয়েছে; বাকি ২.১ কিমি শেষ ভিত্তি স্তরে আছে।" },
        { date: "2026-06-12", title: "Drainage finished before monsoon", titleBn: "বর্ষার আগে ড্রেন শেষ", text: "All 11 culverts tested with the first heavy rain. No waterlogging reported at Goalpara bazaar.", textBn: "প্রথম ভারী বৃষ্টিতে ১১টি কালভার্ট পরীক্ষা করা হয়েছে। গোয়ালপাড়া বাজারে পানি জমেনি।" },
        { date: "2026-02-18", title: "Night work on the Goalpara stretch", titleBn: "গোয়ালপাড়া অংশে রাতের কাজ", text: "Work moved to 8pm–5am to keep the bazaar road open during the day.", textBn: "দিনে বাজারের রাস্তা খোলা রাখতে রাত ৮টা–ভোর ৫টা কাজ চলছে।" }
      ]
    },
    {
      id: "char-kashem-rupsha-bridge",
      title: "Char Kashem–Rupsha bridge",
      titleBn: "চর কাশেম–রূপসা সেতু",
      category: "Roads",
      area: "Char Kashem",
      areaBn: "চর কাশেম",
      status: "Planned",
      progress: 0,
      budget: 420000000,
      startDate: "2027-01-01",
      endDate: "2028-12-31",
      images: [ASSETS.bridge, ASSETS.fisherman, ASSETS.flood],
      summary: "A 420-metre bridge over the Rupsha that replaces a 40-minute boat crossing for 22,000 people.",
      summaryBn: "রূপসা নদীর ওপর ৪২০ মিটার সেতু, যা ২২,০০০ মানুষের ৪০ মিনিটের নৌকা পারাপার বন্ধ করবে।",
      details: "Char Kashem is cut off from the Sadar for up to three months a year when the Rupsha runs high. Students miss school, ambulances take a 27km detour, and farmers pay a boat fare for every sack of paddy. The proposed bridge carries a single two-lane carriageway, a footpath and a separate utility duct so water and electricity can cross with it. The feasibility study, soil survey and environmental screening are complete; the project is waiting for the final development budget.",
      detailsBn: "বর্ষায় রূপসা নদী ফুলে উঠলে চর কাশেম বছরে তিন মাস পর্যন্ত সদর থেকে বিচ্ছিন্ন থাকে। শিক্ষার্থীদের স্কুল মিস হয়, অ্যাম্বুলেন্সকে ২৭ কিমি ঘুরে যেতে হয়, আর কৃষককে প্রতিটি বস্তা ধানের জন্য নৌকাভাড়া দিতে হয়। প্রস্তাবিত সেতুতে দুই লেনের রাস্তা, পথচারী পথ এবং আলাদা ইউটিলিটি ডাক্ট থাকবে, যাতে পানি ও বিদ্যুৎ লাইনও পার হতে পারে। সম্ভাব্যতা সমীক্ষা, মাটি পরীক্ষা ও পরিবেশগত স্ক্রিনিং শেষ; এখন চূড়ান্ত উন্নয়ন বাজেটের অপেক্ষা।",
      scope: [
        { text: "420m prestressed concrete bridge with two 60m navigation spans", textBn: "৪২০ মিটার প্রিস্ট্রেসড কংক্রিট সেতু, দুটি ৬০ মিটার নৌচলাচল স্প্যান" },
        { text: "2.1km approach road and flood-safe embankment", textBn: "২.১ কিমি অ্যাপ্রোচ রোড ও বন্যা নিরাপদ বাঁধ" },
        { text: "Separate duct for water, power and fibre", textBn: "পানি, বিদ্যুৎ ও ফাইবারের জন্য আলাদা ডাক্ট" },
        { text: "Ambulance and school-bus priority lane at both ends", textBn: "দুই প্রান্তে অ্যাম্বুলেন্স ও স্কুলবাসের অগ্রাধিকার লেন" }
      ],
      milestones: [
        { date: "2026-08-20", title: "Feasibility study approved", titleBn: "সম্ভাব্যতা সমীক্ষা অনুমোদিত", text: "Soil, hydrology and environmental screening cleared by the technical committee.", textBn: "কারিগরি কমিটি মাটি, জলবিদ্যা ও পরিবেশগত স্ক্রিনিং অনুমোদন করেছে।" },
        { date: "2027-01-01", title: "Construction starts", titleBn: "নির্মাণ শুরু", text: "Expected start of piling and approach road works.", textBn: "পাইলিং ও অ্যাপ্রোচ রোডের কাজ শুরুর সম্ভাব্য সময়।" },
        { date: "2028-12-31", title: "Open to traffic", titleBn: "যান চলাচলের জন্য খোলা", text: "Target completion before the next monsoon season.", textBn: "পরবর্তী বর্ষার আগে সম্পন্ন করার লক্ষ্য।" }
      ],
      updates: [
        { date: "2026-08-20", title: "Feasibility approved", titleBn: "সম্ভাব্যতা অনুমোদিত", text: "The 420m alignment was chosen over a 510m option that would have cut through farmland.", textBn: "কৃষিজমি কাটা ৫১০ মিটার বিকল্পের বদলে ৪২০ মিটার অ্যালাইনমেন্ট বেছে নেওয়া হয়েছে।" },
        { date: "2026-03-04", title: "Community consultation", titleBn: "জনসম্পৃক্ততা", text: "Three open meetings with boat operators and farmers shaped the landing points.", textBn: "নৌকাচালক ও কৃষকদের সঙ্গে তিনটি খোলা সভায় অবতরণস্থল নির্ধারণ করা হয়েছে।" }
      ]
    },
    {
      id: "school-learning-upgrade",
      title: "38 schools, one learning upgrade",
      titleBn: "৩৮টি বিদ্যালয়, এক শিক্ষা উন্নয়ন",
      category: "Education",
      area: "All 9 unions",
      areaBn: "সব ৯টি ইউনিয়ন",
      status: "Completed",
      progress: 100,
      budget: 96000000,
      startDate: "2023-02-01",
      endDate: "2025-08-30",
      images: [ASSETS.schoolClass, ASSETS.schoolHappy, ASSETS.schoolTeacher],
      summary: "Reading corners, clean water, repaired classrooms and digital boards in every government primary and secondary school in the constituency.",
      summaryBn: "নির্বাচনী এলাকার প্রতিটি সরকারি প্রাথমিক ও মাধ্যমিক বিদ্যালয়ে পড়ার কর্নার, নিরাপদ পানি, মেরামত করা শ্রেণিকক্ষ ও ডিজিটাল বোর্ড।",
      details: "The programme began with a simple audit: 23 of the 38 schools had no working library, 11 had no safe water point, and six had classrooms with broken roofs. Works were phased over three winters so teaching was never interrupted. Every school received 300–600 books chosen with head teachers, a reading corner with mats and shelves, a filtered water point and a notice board for attendance. Secondary schools also received a digital board, a laptop and a two-day teacher training session.",
      detailsBn: "কর্মসূচি শুরু হয় একটি সাধারণ নিরীক্ষা দিয়ে: ৩৮টি বিদ্যালয়ের ২৩টিতে সচল গ্রন্থাগার ছিল না, ১১টিতে নিরাপদ পানির ব্যবস্থা ছিল না, ছয়টির শ্রেণিকক্ষের ছাদ ভাঙা ছিল। শিক্ষা ব্যাহত না করতে তিন শীতকালে কাজ ভাগ করে করা হয়। প্রতিটি বিদ্যালয়ে প্রধান শিক্ষকদের সঙ্গে বাছাই করা ৩০০–৬০০টি বই, মাদুর ও তাকসহ পড়ার কর্নার, ফিল্টার করা পানির পয়েন্ট এবং উপস্থিতির নোটিশ বোর্ড দেওয়া হয়েছে। মাধ্যমিক বিদ্যালয়গুলো ডিজিটাল বোর্ড, একটি ল্যাপটপ এবং দুই দিনের শিক্ষক প্রশিক্ষণও পেয়েছে।",
      scope: [
        { text: "38 school libraries with 14,600 books in total", textBn: "৩৮টি বিদ্যালয় গ্রন্থাগার, মোট ১৪,৬০০ বই" },
        { text: "38 filtered drinking-water points", textBn: "৩৮টি ফিল্টার করা পানির পয়েন্ট" },
        { text: "46 classrooms repaired or re-roofed", textBn: "৪৬টি শ্রেণিকক্ষ মেরামত বা নতুন ছাদ" },
        { text: "120 digital boards and teacher training", textBn: "১২০টি ডিজিটাল বোর্ড ও শিক্ষক প্রশিক্ষণ" }
      ],
      milestones: [
        { date: "2023-02-01", title: "School audit completed", titleBn: "বিদ্যালয় নিরীক্ষা সম্পন্ন", text: "Head teachers ranked needs in a public meeting.", textBn: "প্রধান শিক্ষকেরা খোলা সভায় প্রয়োজনের অগ্রাধিকার নির্ধারণ করেন।" },
        { date: "2024-01-10", title: "First 18 schools handed over", titleBn: "প্রথম ১৮টি বিদ্যালয় হস্তান্তর", text: "Libraries and water points opened before the new academic year.", textBn: "নতুন শিক্ষাবর্ষের আগে গ্রন্থাগার ও পানির পয়েন্ট চালু।" },
        { date: "2025-08-30", title: "All 38 schools complete", titleBn: "সব ৩৮টি বিদ্যালয় সম্পন্ন", text: "Final digital boards installed and training finished.", textBn: "শেষ ডিজিটাল বোর্ড স্থাপন ও প্রশিক্ষণ শেষ।" }
      ],
      updates: [
        { date: "2026-09-12", title: "Library use doubled", titleBn: "গ্রন্থাগার ব্যবহার দ্বিগুণ", text: "Monthly book lending rose from 1,900 to 3,850 across the 38 schools.", textBn: "৩৮টি বিদ্যালয়ে মাসিক বই ধার নেওয়া ১,৯০০ থেকে ৩,৮৫০-এ উন্নীত।" },
        { date: "2025-08-30", title: "Handover complete", titleBn: "হস্তান্তর সম্পন্ন", text: "Every school now has a named maintenance contact.", textBn: "প্রতিটি বিদ্যালয়ে রক্ষণাবেক্ষণের জন্য একজন দায়িত্বপ্রাপ্ত ব্যক্তি আছেন।" }
      ]
    },
    {
      id: "union-digital-labs",
      title: "A digital lab in every union",
      titleBn: "প্রতিটি ইউনিয়নে ডিজিটাল ল্যাব",
      category: "Digital",
      area: "All 9 unions",
      areaBn: "সব ৯টি ইউনিয়ন",
      status: "Ongoing",
      progress: 55,
      budget: 54000000,
      startDate: "2024-07-01",
      endDate: "2026-10-31",
      images: [ASSETS.computer, ASSETS.students, ASSETS.schoolClass],
      summary: "Nine air-conditioned computer labs with 12 workstations each, free for students, women's groups and job-seekers.",
      summaryBn: "নয়টি শীতাতপ নিয়ন্ত্রিত কম্পিউটার ল্যাব, প্রতিটিতে ১২টি ওয়ার্কস্টেশন—শিক্ষার্থী, নারী সমবায় ও চাকরিপ্রার্থীদের জন্য বিনামূল্যে।",
      details: "The labs are housed inside union parishad buildings so they are reachable by bicycle and open after school hours. Each lab has 12 refurbished desktops, broadband, a printer and a trainer who runs three batches a day. Priority hours are reserved for women's cooperatives and for people preparing for government recruitment tests. Five labs are open; the remaining four are waiting for buildings damaged in the last monsoon to be repaired.",
      detailsBn: "ল্যাবগুলো ইউনিয়ন পরিষদ ভবনে রাখা হয়েছে, যাতে সাইকেলে পৌঁছানো যায় এবং স্কুলের পরে খোলা থাকে। প্রতিটি ল্যাবে ১২টি সংস্কার করা ডেস্কটপ, ব্রডব্যান্ড, একটি প্রিন্টার এবং একজন প্রশিক্ষক আছেন, যিনি দিনে তিনটি ব্যাচ চালান। নারী সমবায় ও সরকারি চাকরির পরীক্ষার প্রস্তুতি নেওয়া ব্যক্তিদের জন্য নির্দিষ্ট সময় সংরক্ষিত। পাঁচটি ল্যাব চালু; বাকি চারটির ভবন গত বর্ষায় ক্ষতিগ্রস্ত হওয়ায় মেরামতের অপেক্ষায়।",
      scope: [
        { text: "9 labs × 12 workstations with fibre broadband", textBn: "৯টি ল্যাব × ১২টি ওয়ার্কস্টেশন, ফাইবার ব্রডব্যান্ড" },
        { text: "3 daily batches: school, women, job-seekers", textBn: "দিনে তিনটি ব্যাচ: শিক্ষার্থী, নারী, চাকরিপ্রার্থী" },
        { text: "Free printing for exam forms and CVs", textBn: "পরীক্ষার ফরম ও সিভি ছাপার জন্য বিনামূল্যে" },
        { text: "One trainer per lab, recruited locally", textBn: "প্রতিটি ল্যাবে স্থানীয়ভাবে নিয়োগ করা একজন প্রশিক্ষক" }
      ],
      milestones: [
        { date: "2024-07-01", title: "First lab opens in Sadar", titleBn: "সদরে প্রথম ল্যাব চালু", text: "A pilot with 12 computers and weekend women-only batches.", textBn: "১২টি কম্পিউটার ও সপ্তাহান্তে শুধু নারীদের ব্যাচ দিয়ে পাইলট শুরু।" },
        { date: "2025-12-15", title: "Five labs running", titleBn: "পাঁচটি ল্যাব চালু", text: "Sadar, Goalpara, Boro Bazar, Char Kashem and Newpara.", textBn: "সদর, গোয়ালপাড়া, বড় বাজার, চর কাশেম ও নিউপাড়া।" },
        { date: "2026-10-31", title: "All nine labs", titleBn: "সব নয়টি ল্যাব", text: "Remaining labs open after building repairs.", textBn: "ভবন মেরামতের পরে বাকি ল্যাবগুলো চালু হবে।" }
      ],
      updates: [
        { date: "2026-10-05", title: "1,840 learners enrolled", titleBn: "১,৮৪০ শিক্ষার্থী নিবন্ধিত", text: "Women's batches account for 46% of all enrolments.", textBn: "সব নিবন্ধনের ৪৬% নারী ব্যাচে।" },
        { date: "2026-04-22", title: "Job-seeker clinic added", titleBn: "চাকরিপ্রার্থী ক্লিনিক যোগ", text: "Weekly CV and interview sessions every Thursday afternoon.", textBn: "প্রতি বৃহস্পতিবার বিকেলে সিভি ও ইন্টারভিউ সেশন।" }
      ]
    },
    {
      id: "sadar-health-centre",
      title: "Nabagram Sadar 24/7 health centre",
      titleBn: "নবগ্রাম সদর ২৪/৭ স্বাস্থ্যকেন্দ্র",
      category: "Health",
      area: "Nabagram Sadar",
      areaBn: "নবগ্রাম সদর",
      status: "Ongoing",
      progress: 82,
      budget: 135000000,
      startDate: "2024-03-10",
      endDate: "2026-11-30",
      images: [ASSETS.medicalCampus, ASSETS.vaccination, ASSETS.doctor],
      summary: "A 30-bed health centre with a 24/7 emergency room, a maternity wing and two ambulances for the union network.",
      summaryBn: "৩০ শয্যার স্বাস্থ্যকেন্দ্র—২৪/৭ জরুরি বিভাগ, মাতৃসেবা ওয়ার্ড এবং ইউনিয়ন নেটওয়ার্কের জন্য দুটি অ্যাম্বুলেন্স।",
      details: "The old Sadar clinic closed at 2pm and had no resident doctor after dark. The new centre adds 30 beds, a four-bed maternity room, a basic laboratory, an ultrasound room and a covered ambulance bay. Two ambulances are linked to a single phone number and cover all nine unions; the dispatch desk is staffed by the same team that handles citizen calls. The building is complete and 24-hour staffing began in September; the laboratory and dialysis planning are in the final stage.",
      detailsBn: "পুরোনো সদর ক্লিনিক দুপুর ২টায় বন্ধ হতো এবং রাতের বেলায় আবাসিক চিকিৎসক ছিল না। নতুন কেন্দ্রে ৩০টি শয্যা, চার শয্যার মাতৃসেবা কক্ষ, সাধারণ ল্যাব, আল্ট্রাসাউন্ড কক্ষ ও ঢাকা অ্যাম্বুলেন্স বে যোগ হয়েছে। দুটি অ্যাম্বুলেন্স একটি ফোন নম্বরে যুক্ত এবং নয়টি ইউনিয়নে সেবা দেয়; ডিসপ্যাচ ডেস্কে নাগরিক কলের দলই কাজ করে। ভবন সম্পন্ন এবং সেপ্টেম্বর থেকে ২৪ ঘণ্টা জনবল চালু; ল্যাব ও ডায়ালাইসিস পরিকল্পনা শেষ পর্যায়ে।",
      scope: [
        { text: "30 inpatient beds and a 4-bed maternity room", textBn: "৩০টি ইনডোর শয্যা ও ৪ শয্যার মাতৃসেবা কক্ষ" },
        { text: "24/7 emergency room with two resident doctors", textBn: "২৪/৭ জরুরি বিভাগ, দুইজন আবাসিক চিকিৎসক" },
        { text: "Basic laboratory, ultrasound and pharmacy", textBn: "সাধারণ ল্যাব, আল্ট্রাসাউন্ড ও ফার্মেসি" },
        { text: "Two ambulances covering all nine unions", textBn: "নয়টি ইউনিয়নে দুটি অ্যাম্বুলেন্স" }
      ],
      milestones: [
        { date: "2024-03-10", title: "Construction begins", titleBn: "নির্মাণ শুরু", text: "Old clinic shifted to a temporary site next door.", textBn: "পুরোনো ক্লিনিক পাশের অস্থায়ী জায়গায় সরানো হয়।" },
        { date: "2026-09-01", title: "24-hour service starts", titleBn: "২৪ ঘণ্টা সেবা শুরু", text: "Night shift, emergency room and ambulance dispatch went live.", textBn: "রাতের শিফট, জরুরি বিভাগ ও অ্যাম্বুলেন্স ডিসপ্যাচ চালু।" },
        { date: "2026-11-30", title: "Laboratory and pharmacy", titleBn: "ল্যাব ও ফার্মেসি", text: "Final equipment installation and handover.", textBn: "চূড়ান্ত যন্ত্রপাতি স্থাপন ও হস্তান্তর।" }
      ],
      updates: [
        { date: "2026-10-18", title: "1,260 emergency visits", titleBn: "১,২৬০ জরুরি সেবা", text: "The night shift handled 1,260 cases in its first six weeks.", textBn: "প্রথম ছয় সপ্তাহে রাতের শিফট ১,২৬০টি রোগী দেখেছে।" },
        { date: "2026-09-01", title: "Ambulance line live", titleBn: "অ্যাম্বুলেন্স লাইন চালু", text: "One number, two ambulances, average 19-minute response inside Sadar.", textBn: "এক নম্বর, দুটি অ্যাম্বুলেন্স; সদরে গড় সাড়া ১৯ মিনিট।" }
      ]
    },
    {
      id: "rupsha-safe-water",
      title: "Safe water for 18 villages",
      titleBn: "১৮টি গ্রামে নিরাপদ পানি",
      category: "Water",
      area: "Chandpur",
      areaBn: "চাঁদপুর",
      status: "Ongoing",
      progress: 46,
      budget: 78000000,
      startDate: "2025-02-01",
      endDate: "2027-03-31",
      images: [ASSETS.waterPump, ASSETS.farmer, ASSETS.riceAerial],
      summary: "Arsenic-safe deep tube wells, rainwater harvesting and a village-level water quality register in 18 arsenic-affected villages.",
      summaryBn: "আর্সেনিকপ্রবণ ১৮টি গ্রামে আর্সেনিকমুক্ত গভীর নলকূপ, বৃষ্টির পানি সংরক্ষণ এবং গ্রামভিত্তিক পানির মানের রেজিস্টার।",
      details: "Tube-well testing in 2025 found that 31% of shallow wells in Chandpur and Rupsha had arsenic above the national limit. The project installs 48 deep wells, 120 household rainwater tanks and 18 public filtration points. Each well is tested twice a year and the result is painted on the platform in Bangla and English, so families can see what they are drinking. A women's water committee sets the opening hours and reports breakdowns through the citizen desk.",
      detailsBn: "২০২৫ সালের নলকূপ পরীক্ষায় দেখা যায়, চাঁদপুর ও রূপসায় ৩১% অগভীর কূপে আর্সেনিক জাতীয় সীমার বেশি। প্রকল্পে ৪৮টি গভীর কূপ, ১২০টি বাড়ির বৃষ্টির পানি ট্যাংক এবং ১৮টি সরকারি ফিল্টার পয়েন্ট বসানো হচ্ছে। প্রতিটি কূপ বছরে দুবার পরীক্ষা করা হয় এবং ফলাফল প্ল্যাটফর্মে বাংলা ও ইংরেজিতে লেখা থাকে, যাতে পরিবারগুলো জানতে পারে তারা কী পান করছে। নারীদের পানি কমিটি খোলার সময় নির্ধারণ করে এবং নাগরিক ডেস্কে সমস্যা জানায়।",
      scope: [
        { text: "48 deep tube wells with arsenic testing twice a year", textBn: "৪৮টি গভীর নলকূপ, বছরে দুবার আর্সেনিক পরীক্ষা" },
        { text: "120 household rainwater tanks", textBn: "১২০টি বাড়ির বৃষ্টির পানি ট্যাংক" },
        { text: "18 public filtration and refill points", textBn: "১৮টি সরকারি ফিল্টার ও রিফিল পয়েন্ট" },
        { text: "A painted water-quality register on every platform", textBn: "প্রতিটি প্ল্যাটফর্মে পানির মানের রেজিস্টার" }
      ],
      milestones: [
        { date: "2025-02-01", title: "Water testing starts", titleBn: "পানি পরীক্ষা শুরু", text: "1,140 wells tested across 18 villages.", textBn: "১৮টি গ্রামের ১,১৪০টি কূপ পরীক্ষা।" },
        { date: "2026-05-30", title: "First 22 wells commissioned", titleBn: "প্রথম ২২টি কূপ চালু", text: "Bandarbazar, Chandpur and Rupsha clusters.", textBn: "বন্দরবাজার, চাঁদপুর ও রূপসা ক্লাস্টার।" },
        { date: "2027-03-31", title: "All 48 wells live", titleBn: "সব ৪৮টি কূপ চালু", text: "Household tanks and filtration points completed.", textBn: "বাড়ির ট্যাংক ও ফিল্টার পয়েন্ট সম্পন্ন।" }
      ],
      updates: [
        { date: "2026-10-10", title: "22 wells now running", titleBn: "২২টি কূপ চালু", text: "2,100 households within a five-minute walk of safe water.", textBn: "২,১০০ পরিবার পাঁচ মিনিটের মধ্যে নিরাপদ পানি পাচ্ছে।" },
        { date: "2026-07-04", title: "Monsoon testing", titleBn: "বর্ষার পরীক্ষা", text: "No contamination found in the first 22 wells after heavy rain.", textBn: "ভারী বৃষ্টির পরে প্রথম ২২টি কূপে দূষণ পাওয়া যায়নি।" }
      ]
    },
    {
      id: "solar-irrigation",
      title: "Solar irrigation for char farmers",
      titleBn: "চর কৃষকদের জন্য সোলার সেচ",
      category: "Agriculture",
      area: "Char Kashem",
      areaBn: "চর কাশেম",
      status: "Completed",
      progress: 100,
      budget: 42000000,
      startDate: "2023-01-10",
      endDate: "2024-09-30",
      images: [ASSETS.solarHouse, ASSETS.solarAerial, ASSETS.farmer],
      summary: "64 solar-powered irrigation pumps that cut diesel costs for 1,800 farmers and keep paddy fields watered during load-shedding.",
      summaryBn: "৬৪টি সোলারচালিত সেচ পাম্প, যা ১,৮০০ কৃষকের ডিজেল খরচ কমিয়েছে এবং লোডশেডিংয়েও ধানি জমিতে পানি রাখে।",
      details: "Diesel pumps cost farmers an average of ৳2,400 per bigha each season, and the price spiked whenever fuel was short. The cooperative model places one 7.5kW solar array and pump at each cluster, managed by a five-member farmer committee. Farmers pay a flat hourly rate that goes into a maintenance fund. In the first two seasons the average irrigation cost fell by 38%, and the fund has replaced four inverters without a government top-up.",
      detailsBn: "প্রতি মৌসুমে ডিজেল পাম্পে কৃষকের গড় খরচ ছিল বিঘাপ্রতি ২,৪০০ টাকা, আর জ্বালানি সংকটে দাম বেড়ে যেত। সমবায় মডেলে প্রতিটি ক্লাস্টারে একটি ৭.৫ কিলোওয়াট সোলার অ্যারে ও পাম্প বসানো হয়েছে, যা পাঁচ সদস্যের কৃষক কমিটি পরিচালনা করে। কৃষকরা ঘণ্টাভিত্তিক নির্দিষ্ট ভাড়া দেন, যা রক্ষণাবেক্ষণ তহবিলে জমা হয়। প্রথম দুই মৌসুমে সেচ খরচ গড়ে ৩৮% কমেছে এবং তহবিল থেকে সরকারি সহায়তা ছাড়াই চারটি ইনভার্টার বদলানো হয়েছে।",
      scope: [
        { text: "64 solar pump sets across 18 clusters", textBn: "১৮টি ক্লাস্টারে ৬৪টি সোলার পাম্প সেট" },
        { text: "1,800 farmers, average 38% lower irrigation cost", textBn: "১,৮০০ কৃষক, সেচ খরচ গড়ে ৩৮% কম" },
        { text: "Five-member farmer committee for each cluster", textBn: "প্রতিটি ক্লাস্টারে পাঁচ সদস্যের কৃষক কমিটি" },
        { text: "Maintenance fund funded by hourly fees", textBn: "ঘণ্টাভিত্তিক ভাড়ায় রক্ষণাবেক্ষণ তহবিল" }
      ],
      milestones: [
        { date: "2023-01-10", title: "First 16 pumps installed", titleBn: "প্রথম ১৬টি পাম্প স্থাপন", text: "Pilot clusters in Char Kashem and Newpara.", textBn: "চর কাশেম ও নিউপাড়ায় পাইলট ক্লাস্টার।" },
        { date: "2023-10-15", title: "Cost study published", titleBn: "খরচ সমীক্ষা প্রকাশ", text: "Irrigation cost down 38% in the first boro season.", textBn: "প্রথম বোরো মৌসুমে সেচ খরচ ৩৮% কম।" },
        { date: "2024-09-30", title: "All 64 pumps handed over", titleBn: "সব ৬৪টি পাম্প হস্তান্তর", text: "Committees take over operation and maintenance.", textBn: "কমিটিগুলো পরিচালনা ও রক্ষণাবেক্ষণ গ্রহণ করে।" }
      ],
      updates: [
        { date: "2026-05-20", title: "Fourth inverter replaced", titleBn: "চতুর্থ ইনভার্টার বদল", text: "The maintenance fund covered the full cost, with ৳3.1 lakh left.", textBn: "রক্ষণাবেক্ষণ তহবিল পুরো খরচ বহন করেছে; ৩.১ লাখ টাকা উদ্বৃত্ত আছে।" },
        { date: "2025-02-14", title: "Dry-season expansion", titleBn: "শুষ্ক মৌসুমে সম্প্রসারণ", text: "Twelve pumps now run year-round for vegetables.", textBn: "বারোটি পাম্প এখন সারা বছর সবজি চাষে চলছে।" }
      ]
    },
    {
      id: "women-sewing-cooperatives",
      title: "Nine women's sewing cooperatives",
      titleBn: "নয়টি নারী দর্জি সমবায়",
      category: "Skills",
      area: "Boro Bazar",
      areaBn: "বড় বাজার",
      status: "Ongoing",
      progress: 74,
      budget: 36000000,
      startDate: "2024-04-01",
      endDate: "2026-06-30",
      images: [ASSETS.sewing, ASSETS.meeting, ASSETS.market],
      summary: "240 sewing machines, six training rooms and a shared order desk that sells school uniforms, masks and household linen.",
      summaryBn: "২৪০টি সেলাই মেশিন, ছয়টি প্রশিক্ষণ কক্ষ এবং একটি যৌথ অর্ডার ডেস্ক—স্কুল ইউনিফর্ম, মাস্ক ও ঘরের কাপড় বিক্রি করে।",
      details: "Each cooperative starts with 20–30 women, a rented room and a three-month training course. The office helped the groups register with the Department of Cooperatives, open a bank account and agree on a wage floor. A shared order desk in Boro Bazar takes bulk orders from schools and local shops, so no single group has to find buyers alone. Six groups are producing; three are still in training. The average member now earns ৳6,800 a month, up from ৳1,900 before the programme.",
      detailsBn: "প্রতিটি সমবায় ২০–৩০ জন নারী, একটি ভাড়া করা ঘর এবং তিন মাসের প্রশিক্ষণ দিয়ে শুরু হয়। কার্যালয় দলগুলোকে সমবায় অধিদপ্তরে নিবন্ধন, ব্যাংক হিসাব খোলা এবং ন্যূনতম মজুরিতে একমত হতে সহায়তা করেছে। বড় বাজারে একটি যৌথ অর্ডার ডেস্ক স্কুল ও স্থানীয় দোকানের বাল্ক অর্ডার নেয়, ফলে একক দলকে ক্রেতা খুঁজতে হয় না। ছয়টি দল উৎপাদন করছে; তিনটি এখনও প্রশিক্ষণে। সদস্যদের গড় আয় এখন মাসে ৬,৮০০ টাকা, আগে ছিল ১,৯০০ টাকা।",
      scope: [
        { text: "9 cooperatives, 640 women enrolled", textBn: "৯টি সমবায়, ৬৪০ নারী নিবন্ধিত" },
        { text: "240 sewing machines and 6 training rooms", textBn: "২৪০টি সেলাই মেশিন ও ৬টি প্রশিক্ষণ কক্ষ" },
        { text: "Shared order desk for school uniforms and linen", textBn: "স্কুল ইউনিফর্ম ও ঘরের কাপড়ের যৌথ অর্ডার ডেস্ক" },
        { text: "Wage floor and separate bank account for every group", textBn: "প্রতিটি দলের জন্য ন্যূনতম মজুরি ও আলাদা ব্যাংক হিসাব" }
      ],
      milestones: [
        { date: "2024-04-01", title: "First three groups start", titleBn: "প্রথম তিনটি দল শুরু", text: "Training begins in Boro Bazar, Sadar and Char Kashem.", textBn: "বড় বাজার, সদর ও চর কাশেমে প্রশিক্ষণ শুরু।" },
        { date: "2025-03-08", title: "Order desk opens", titleBn: "অর্ডার ডেস্ক চালু", text: "First bulk order: 2,400 school uniforms.", textBn: "প্রথম বাল্ক অর্ডার: ২,৪০০ স্কুল ইউনিফর্ম।" },
        { date: "2026-06-30", title: "All nine cooperatives", titleBn: "সব নয়টি সমবায়", text: "Final three groups finish training and register.", textBn: "শেষ তিনটি দল প্রশিক্ষণ শেষ করে নিবন্ধিত হবে।" }
      ],
      updates: [
        { date: "2026-09-21", title: "৳1.2 crore in sales", titleBn: "১.২ কোটি টাকা বিক্রি", text: "The nine groups crossed ৳1.2 crore in combined sales this year.", textBn: "নয়টি দল এ বছর মিলিয়ে ১.২ কোটি টাকার বেশি বিক্রি করেছে।" },
        { date: "2026-02-11", title: "Uniform contract renewed", titleBn: "ইউনিফর্ম চুক্তি নবায়ন", text: "Fourteen schools renew their orders for the new session.", textBn: "চৌদ্দটি বিদ্যালয় নতুন সেশনের জন্য অর্ডার নবায়ন করেছে।" }
      ]
    },
    {
      id: "village-sports-grounds",
      title: "Nine village sports grounds",
      titleBn: "নয়টি গ্রামীণ খেলার মাঠ",
      category: "Sports",
      area: "All 9 unions",
      areaBn: "সব ৯টি ইউনিয়ন",
      status: "Completed",
      progress: 100,
      budget: 27000000,
      startDate: "2022-09-01",
      endDate: "2023-12-20",
      images: [ASSETS.cricket, ASSETS.schoolHappy, ASSETS.students],
      summary: "Levelled grounds, changing rooms and drinking water in every union, plus the revived Nabagram Youth Games.",
      summaryBn: "প্রতিটি ইউনিয়নে সমান মাঠ, চেঞ্জিং রুম ও পানির ব্যবস্থা, সঙ্গে পুনরুজ্জীবিত নবগ্রাম যুব গেমস।",
      details: "Most village grounds were uneven, waterlogged or used as informal rubbish tips. The project levelled and drained nine grounds, added a small changing room, two toilets, a tube well and boundary markings for football and cricket. Each ground is managed by a local youth club under a simple maintenance agreement. The first revived Youth Games in 2023 drew 46 teams and 9,000 spectators; the second season added a girls' football competition with eight teams.",
      detailsBn: "বেশিরভাগ গ্রামীণ মাঠ ছিল অসমান, পানিতে ডুবে থাকত বা অনানুষ্ঠানিকভাবে ময়লা ফেলার জায়গা হিসেবে ব্যবহৃত হতো। প্রকল্পে নয়টি মাঠ সমান ও নিষ্কাশন করা হয়েছে, ছোট চেঞ্জিং রুম, দুটি টয়লেট, একটি নলকূপ এবং ফুটবল ও ক্রিকেটের সীমানা যোগ করা হয়েছে। প্রতিটি মাঠ স্থানীয় যুব ক্লাবের সঙ্গে সরল রক্ষণাবেক্ষণ চুক্তিতে পরিচালিত হয়। ২০২৩ সালে পুনরুজ্জীবিত যুব গেমসে ৪৬টি দল ও ৯,০০০ দর্শক এসেছিল; দ্বিতীয় মৌসুমে আট দলের মেয়েদের ফুটবল প্রতিযোগিতা যোগ হয়েছে।",
      scope: [
        { text: "9 levelled and drained grounds", textBn: "৯টি সমান ও নিষ্কাশিত মাঠ" },
        { text: "Changing rooms, toilets and tube wells", textBn: "চেঞ্জিং রুম, টয়লেট ও নলকূপ" },
        { text: "Football and cricket markings on every ground", textBn: "প্রতিটি মাঠে ফুটবল ও ক্রিকেটের সীমানা" },
        { text: "Youth Games with a girls' football league", textBn: "মেয়েদের ফুটবল লিগসহ যুব গেমস" }
      ],
      milestones: [
        { date: "2022-09-01", title: "Ground survey", titleBn: "মাঠ জরিপ", text: "Nine sites selected with local youth clubs.", textBn: "স্থানীয় যুব ক্লাবের সঙ্গে নয়টি জায়গা নির্বাচন।" },
        { date: "2023-06-10", title: "First grounds open", titleBn: "প্রথম মাঠ খোলা", text: "Sadar, Boro Bazar and Goalpara grounds handed to clubs.", textBn: "সদর, বড় বাজার ও গোয়ালপাড়া মাঠ ক্লাবগুলোকে হস্তান্তর।" },
        { date: "2023-12-20", title: "Youth Games return", titleBn: "যুব গেমস ফিরল", text: "46 teams, 9,000 spectators and a new girls' competition.", textBn: "৪৬টি দল, ৯,০০০ দর্শক এবং নতুন মেয়েদের প্রতিযোগিতা।" }
      ],
      updates: [
        { date: "2026-08-17", title: "Second season ends", titleBn: "দ্বিতীয় মৌসুম শেষ", text: "The girls' football final drew 2,400 spectators in Char Kashem.", textBn: "চর কাশেমে মেয়েদের ফুটবল ফাইনালে ২,৪০০ দর্শক।" },
        { date: "2024-01-08", title: "Club agreements signed", titleBn: "ক্লাব চুক্তি স্বাক্ষর", text: "Nine youth clubs now handle day-to-day upkeep.", textBn: "নয়টি যুব ক্লাব এখন দৈনন্দিন রক্ষণাবেক্ষণ দেখছে।" }
      ]
    },
    {
      id: "monsoon-flood-shelters",
      title: "Flood shelters for all nine unions",
      titleBn: "সব নয়টি ইউনিয়নে বন্যা আশ্রয়কেন্দ্র",
      category: "Climate",
      area: "Chandpur",
      areaBn: "চাঁদপুর",
      status: "Ongoing",
      progress: 35,
      budget: 110000000,
      startDate: "2025-06-01",
      endDate: "2027-05-31",
      images: [ASSETS.flood, ASSETS.floodShelter, ASSETS.meeting],
      summary: "Nine raised, solar-powered shelters with safe water, separate spaces for women and a stock of dry food and first-aid kits.",
      summaryBn: "নয়টি উঁচু, সোলারচালিত আশ্রয়কেন্দ্র—নিরাপদ পানি, নারীদের আলাদা জায়গা এবং শুকনো খাবার ও প্রাথমিক চিকিৎসার মজুত।",
      details: "The 2024 floods kept 4,100 people out of their homes for eleven days. Most took refuge on embankments or in schools that had no water or toilets. The new shelters are built on 3-metre plinths beside existing school compounds, so they can be used as classrooms in the dry season. Each has 24-hour solar power, two water points, six toilets, a women's room and a store for 72 hours of dry food. Four shelters are complete; five are in construction.",
      detailsBn: "২০২৪ সালের বন্যায় ৪,১০০ মানুষ এগারো দিন বাড়ির বাইরে ছিলেন। বেশিরভাগ মানুষ বাঁধে বা পানির ও টয়লেটবিহীন বিদ্যালয়ে আশ্রয় নেন। নতুন আশ্রয়কেন্দ্রগুলো বিদ্যমান বিদ্যালয় প্রাঙ্গণের পাশে ৩ মিটার উঁচু প্লিন্থে নির্মিত হচ্ছে, যাতে শুকনো মৌসুমে শ্রেণিকক্ষ হিসেবে ব্যবহার করা যায়। প্রতিটিতে ২৪ ঘণ্টা সোলার বিদ্যুৎ, দুটি পানির পয়েন্ট, ছয়টি টয়লেট, নারীদের কক্ষ এবং ৭২ ঘণ্টার শুকনো খাবারের মজুত থাকবে। চারটি কেন্দ্র সম্পন্ন; পাঁচটি নির্মাণাধীন।",
      scope: [
        { text: "9 shelters on 3m plinths, usable as classrooms", textBn: "৩ মিটার প্লিন্থে ৯টি আশ্রয়কেন্দ্র, শ্রেণিকক্ষ হিসেবে ব্যবহারযোগ্য" },
        { text: "Solar power, two water points and six toilets each", textBn: "প্রতিটিতে সোলার বিদ্যুৎ, দুটি পানির পয়েন্ট ও ছয়টি টয়লেট" },
        { text: "Separate women's room and a child-safe space", textBn: "আলাদা নারীকক্ষ ও শিশু-নিরাপদ জায়গা" },
        { text: "72-hour dry food and first-aid stock", textBn: "৭২ ঘণ্টার শুকনো খাবার ও প্রাথমিক চিকিৎসার মজুত" }
      ],
      milestones: [
        { date: "2025-06-01", title: "Design and community review", titleBn: "নকশা ও জনপর্যালোচনা", text: "Women's groups and union councils chose the nine sites.", textBn: "নারী দল ও ইউনিয়ন পরিষদ নয়টি জায়গা নির্বাচন করে।" },
        { date: "2026-08-15", title: "Four shelters complete", titleBn: "চারটি আশ্রয়কেন্দ্র সম্পন্ন", text: "Bandarbazar, Chandpur, Char Kashem and Rupsha.", textBn: "বন্দরবাজার, চাঁদপুর, চর কাশেম ও রূপসা।" },
        { date: "2027-05-31", title: "Network complete", titleBn: "নেটওয়ার্ক সম্পন্ন", text: "All nine shelters ready before the 2027 monsoon.", textBn: "২০২৭ বর্ষার আগে সব নয়টি কেন্দ্র প্রস্তুত।" }
      ],
      updates: [
        { date: "2026-10-02", title: "Four shelters handed over", titleBn: "চারটি আশ্রয়কেন্দ্র হস্তান্তর", text: "Dry-food stock and solar systems tested with the union councils.", textBn: "ইউনিয়ন পরিষদের সঙ্গে শুকনো খাবার ও সোলার সিস্টেম পরীক্ষা।" },
        { date: "2026-06-01", title: "Monsoon drill", titleBn: "বর্ষা মহড়া", text: "A joint drill with 300 volunteers rehearsed evacuation routes.", textBn: "৩০০ স্বেচ্ছাসেবকের সঙ্গে যৌথ মহড়ায় সরিয়ে নেওয়ার পথ অনুশীলন।" }
      ]
    }
  ],

  parliament: [
    {
      type: "Speech",
      date: "2026-06-11",
      title: "Budget debate: rural roads are climate infrastructure",
      titleBn: "বাজেট আলোচনা: গ্রামীণ সড়কও জলবায়ু অবকাঠামো",
      summary: "Argued that road budgets should include drainage and embankment height, not just asphalt, and cited the 142km programme as a working model.",
      summaryBn: "যুক্তি দিয়েছেন, সড়ক বাজেটে শুধু পিচ নয়—ড্রেন ও বাঁধের উচ্চতাও থাকা উচিত; ১৪২ কিমি কর্মসূচিকে উদাহরণ হিসেবে তুলে ধরেছেন।",
      link: ""
    },
    {
      type: "Question",
      date: "2026-07-02",
      title: "Staffing at Nabagram Sadar health centre",
      titleBn: "নবগ্রাম সদর স্বাস্থ্যকেন্দ্রে জনবল",
      summary: "Asked the Ministry of Health for a timeline on two resident doctors and a laboratory technician for the new 30-bed centre.",
      summaryBn: "স্বাস্থ্য মন্ত্রণালয়ের কাছে নতুন ৩০ শয্যার কেন্দ্রে দুইজন আবাসিক চিকিৎসক ও একজন ল্যাব টেকনিশিয়ানের সময়সীমা জানতে চেয়েছেন।",
      link: ""
    },
    {
      type: "Committee",
      date: "2026-04-09",
      title: "Standing Committee on Rural Development — field report",
      titleBn: "পল্লী উন্নয়ন স্থায়ী কমিটি—মাঠ প্রতিবেদন",
      summary: "Presented the committee's review of maintenance funds in 12 unions, including a recommendation for public monthly spending boards.",
      summaryBn: "১২টি ইউনিয়নে রক্ষণাবেক্ষণ তহবিল পর্যালোচনা পেশ করেছেন; প্রতি মাসে প্রকাশ্য ব্যয় বোর্ড রাখার সুপারিশও দিয়েছেন।",
      link: ""
    },
    {
      type: "Bill",
      date: "2026-01-30",
      title: "Rural Roads Maintenance (Amendment) Bill",
      titleBn: "গ্রামীণ সড়ক রক্ষণাবেক্ষণ (সংশোধন) বিল",
      summary: "Proposed a dedicated maintenance line in every union budget and a five-year maintenance plan published online.",
      summaryBn: "প্রতিটি ইউনিয়ন বাজেটে আলাদা রক্ষণাবেক্ষণ খাত এবং অনলাইনে পাঁচ বছরের রক্ষণাবেক্ষণ পরিকল্পনা প্রকাশের প্রস্তাব।",
      link: ""
    },
    {
      type: "Speech",
      date: "2026-03-05",
      title: "Safe water in the char villages",
      titleBn: "চর গ্রামে নিরাপদ পানি",
      summary: "Presented arsenic-testing data from 1,140 wells and called for a national register of contaminated shallow wells.",
      summaryBn: "১,১৪০টি কূপের আর্সেনিক তথ্য পেশ করেছেন এবং দূষিত অগভীর কূপের জাতীয় রেজিস্টার চেয়েছেন।",
      link: ""
    },
    {
      type: "Question",
      date: "2026-02-12",
      title: "School reconstruction after flooding",
      titleBn: "বন্যার পর বিদ্যালয় পুনর্নির্মাণ",
      summary: "Raised the six schools still waiting for roof repairs and asked for a monsoon-readiness audit before the next session.",
      summaryBn: "ছাদ মেরামতের অপেক্ষায় থাকা ছয়টি বিদ্যালয়ের বিষয় তুলেছেন এবং পরবর্তী সেশনের আগে বর্ষা প্রস্তুতি নিরীক্ষা চেয়েছেন।",
      link: ""
    },
    {
      type: "Speech",
      date: "2025-09-18",
      title: "Cooperatives and women's income",
      titleBn: "সমবায় ও নারীর আয়",
      summary: "Shared the nine-cooperative model, the ৳1.2 crore in sales and the case for a permanent order desk in every upazila.",
      summaryBn: "নয় সমবায়ের মডেল, ১.২ কোটি টাকার বিক্রি এবং প্রতিটি উপজেলায় স্থায়ী অর্ডার ডেস্কের যুক্তি তুলে ধরেছেন।",
      link: ""
    },
    {
      type: "Committee",
      date: "2025-06-24",
      title: "Estimates Committee — local government budget",
      titleBn: "অনুমান কমিটি—স্থানীয় সরকার বাজেট",
      summary: "Questioned delayed releases for union-level water projects and asked for a district-wise spending dashboard.",
      summaryBn: "ইউনিয়ন পর্যায়ের পানি প্রকল্পে বিলম্বিত বরাদ্দ নিয়ে প্রশ্ন করেছেন এবং জেলাভিত্তিক ব্যয় ড্যাশবোর্ড চেয়েছেন।",
      link: ""
    },
    {
      type: "Question",
      date: "2025-11-20",
      title: "Solar irrigation subsidies",
      titleBn: "সোলার সেচ ভর্তুকি",
      summary: "Asked whether the 38% cost reduction in Nabagram could be replicated through a national inverter replacement fund.",
      summaryBn: "নবগ্রামে ৩৮% খরচ কমানোর মডেল জাতীয় ইনভার্টার প্রতিস্থাপন তহবিলের মাধ্যমে সম্প্রসারণ করা যায় কি না জানতে চেয়েছেন।",
      link: ""
    },
    {
      type: "Bill",
      date: "2025-08-14",
      title: "Safe Water Rights Bill — consultation",
      titleBn: "নিরাপদ পানি অধিকার বিল—পরামর্শ",
      summary: "Contributed to the consultation on household water testing and the right to a safe alternative within 500 metres.",
      summaryBn: "বাড়ির পানির পরীক্ষা এবং ৫০০ মিটারের মধ্যে নিরাপদ বিকল্প পাওয়ার অধিকার নিয়ে পরামর্শে অংশ নিয়েছেন।",
      link: ""
    },
    {
      type: "Speech",
      date: "2024-11-07",
      title: "Youth employment beyond Dhaka",
      titleBn: "ঢাকার বাইরে তরুণদের কর্মসংস্থান",
      summary: "Argued for trade training in union parishads and a rural internship allowance for health and agriculture graduates.",
      summaryBn: "ইউনিয়ন পরিষদে কারিগরি প্রশিক্ষণ এবং স্বাস্থ্য ও কৃষি স্নাতকদের জন্য গ্রামীণ ইন্টার্নশিপ ভাতার প্রস্তাব।",
      link: ""
    }
  ],

  news: [
    {
      id: "nabagram-goalpara-road-progress",
      date: "2026-11-08",
      category: "Development",
      title: "Nabagram–Goalpara road crosses 68% completion",
      titleBn: "নবগ্রাম–গোয়ালপাড়া সড়কে ৬৮% অগ্রগতি",
      cover: ASSETS.roadAerial,
      source: "Office media desk",
      sourceBn: "কার্যালয়ের মিডিয়া ডেস্ক",
      excerpt: "Twelve kilometres of the all-weather road are now open, with the final stretch scheduled for handover in December 2026.",
      excerptBn: "সারা বছর চলাচলযোগ্য সড়কের বারো কিলোমিটার এখন খোলা; শেষ অংশটি ২০২৬ সালের ডিসেম্বরে হস্তান্তরের কথা।",
      body: [
        "The Nabagram–Goalpara road has reached 68% completion, with 12.1km of the 14.2km carriageway now open to traffic. The remaining 2.1km is in the final base layer between the Goalpara bazaar and the Rupsha union boundary.",
        "Work was deliberately phased around the harvest and monsoon seasons. All 11 culverts and 3.8km of roadside drainage were finished before the June rains, and the project engineer reports no waterlogging at the Goalpara market during the last three heavy spells.",
        "\"The test is not how the road looks in January, it is whether a farmer can take a van of vegetables to the market in July,\" the MP said during a site visit on Thursday. The contract includes a two-year maintenance window, after which the three-union committee will take over.",
        "The office will publish the final cost breakdown and the maintenance schedule on this page when the road is handed over. Residents can report a defect at any time through the Citizen Desk, quoting the project reference."
      ],
      bodyBn: [
        "নবগ্রাম–গোয়ালপাড়া সড়কের ৬৮% কাজ সম্পন্ন; ১৪.২ কিমি রাস্তার মধ্যে ১২.১ কিমি এখন যান চলাচলের জন্য খোলা। বাকি ২.১ কিমি গোয়ালপাড়া বাজার ও রূপসা ইউনিয়নের সীমানার মধ্যে শেষ ভিত্তি স্তরে আছে।",
        "ফসল ও বর্ষার সময় বিবেচনা করে কাজ ভাগ করে করা হয়েছে। জুনের বৃষ্টির আগে ১১টি কালভার্ট ও ৩.৮ কিমি পাশের ড্রেন শেষ হয়েছে; প্রকল্প প্রকৌশলী জানিয়েছেন, গত তিনবার ভারী বৃষ্টিতেও গোয়ালপাড়া বাজারে পানি জমেনি।",
        "\"পরীক্ষা হলো জানুয়ারিতে রাস্তা কেমন দেখায় তা নয়, জুলাইয়ে একজন কৃষক সবজির ভ্যান নিয়ে বাজারে যেতে পারেন কি না,\" বৃহস্পতিবার সাইট পরিদর্শনে সংসদ সদস্য বলেন। চুক্তিতে দুই বছরের রক্ষণাবেক্ষণ সময় আছে; এরপর তিন ইউনিয়নের কমিটি দায়িত্ব নেবে।",
        "সড়ক হস্তান্তরের সময় চূড়ান্ত ব্যয়ের বিবরণ ও রক্ষণাবেক্ষণ সময়সূচি এই পৃষ্ঠায় প্রকাশ করা হবে। নাগরিক ডেস্কে প্রকল্পের রেফারেন্স দিয়ে যেকোনো সময় ত্রুটি জানানো যাবে।"
      ]
    },
    {
      id: "citizen-desk-12480-cases",
      date: "2026-10-29",
      category: "Citizen desk",
      title: "Citizen Desk resolves 12,480 cases in three years",
      titleBn: "তিন বছরে নাগরিক ডেস্কের ১২,৪৮০ মামলা নিষ্পত্তি",
      cover: ASSETS.meeting,
      source: "Office media desk",
      sourceBn: "কার্যালয়ের মিডিয়া ডেস্ক",
      excerpt: "A public summary shows the average first response at 2.4 days and a follow-up rate of 91%.",
      excerptBn: "প্রকাশ্য সারসংক্ষেপ অনুযায়ী গড় প্রথম উত্তর ২.৪ দিনে এবং ফলো-আপের হার ৯১%।",
      body: [
        "The constituency office has published its third annual Citizen Desk summary. Since January 2024 the desk has logged 13,046 complaints, suggestions and appointment requests, of which 12,480 have been closed and 566 remain under follow-up.",
        "Roads and drainage accounted for 31% of complaints, followed by water (22%), electricity (17%), health (12%), education (9%) and law and order (5%). The remaining 4% were suggestions or requests outside the office's remit and were forwarded to the relevant department with the citizen's consent.",
        "The average first response was 2.4 working days. The office says it is still short of its 72-hour standard during the two weeks around budget sessions, when staff are in Dhaka, and has added a second phone line for those periods.",
        "Every submission receives a reference ID and is stored in the office register. The monthly summary is published on the notice board and read out at the union coordination meeting."
      ],
      bodyBn: [
        "নির্বাচনী কার্যালয় তৃতীয় বার্ষিক নাগরিক ডেস্ক সারসংক্ষেপ প্রকাশ করেছে। জানুয়ারি ২০২৪ থেকে ডেস্কে ১৩,০৪৬টি অভিযোগ, পরামর্শ ও সাক্ষাতের আবেদন জমা হয়েছে; এর মধ্যে ১২,৪৮০টি বন্ধ হয়েছে এবং ৫৬৬টি ফলো-আপে আছে।",
        "অভিযোগের ৩১% সড়ক ও ড্রেন, ২২% পানি, ১৭% বিদ্যুৎ, ১২% স্বাস্থ্য, ৯% শিক্ষা এবং ৫% আইনশৃঙ্খলা সংক্রান্ত। বাকি ৪% পরামর্শ বা কার্যালয়ের এখতিয়ারের বাইরের অনুরোধ, যা নাগরিকের সম্মতিতে সংশ্লিষ্ট দপ্তরে পাঠানো হয়েছে।",
        "গড় প্রথম উত্তর ২.৪ কর্মদিবস। কার্যালয় জানিয়েছে, বাজেট অধিবেশনের আশপাশে দুই সপ্তাহ কর্মীরা ঢাকায় থাকায় ৭২ ঘণ্টার মানদণ্ডে পৌঁছানো যায় না; ওই সময়ের জন্য দ্বিতীয় ফোন লাইন যোগ করা হয়েছে।",
        "প্রতিটি আবেদন একটি রেফারেন্স আইডি পায় এবং কার্যালয়ের রেজিস্টারে সংরক্ষিত থাকে। মাসিক সারসংক্ষেপ নোটিশ বোর্ডে প্রকাশ করা হয় এবং ইউনিয়ন সমন্বয় সভায় পড়ে শোনানো হয়।"
      ]
    },
    {
      id: "school-reading-corners",
      date: "2026-10-14",
      category: "Development",
      title: "Reading corners double book lending across 38 schools",
      titleBn: "৩৮ বিদ্যালয়ে পড়ার কর্নার, বই ধার দ্বিগুণ",
      cover: ASSETS.schoolClass,
      source: "Office media desk",
      sourceBn: "কার্যালয়ের মিডিয়া ডেস্ক",
      excerpt: "Monthly lending rose from 1,900 to 3,850 books after libraries, water points and digital boards were completed.",
      excerptBn: "গ্রন্থাগার, পানির পয়েন্ট ও ডিজিটাল বোর্ড সম্পন্ন হওয়ার পর মাসিক বই ধার ১,৯০০ থেকে ৩,৮৫০-এ উন্নীত।",
      body: [
        "Three years after the school learning upgrade began, the 38 government schools in Nabagram-2 are lending more than twice as many books. Head teachers reported 3,850 loans in September, compared with 1,900 in the same month of 2023.",
        "The programme added a reading corner to every school, repaired 46 classrooms, installed 38 filtered water points and equipped 120 classrooms with digital boards. Books were selected with head teachers, with a deliberate mix of Bangla literature, science and exam preparation.",
        "The office is now training 38 teacher-librarians and plans a small repair fund for shelves and fans. No school reported a closure for roof repairs during the last monsoon, compared with six in 2023."
      ],
      bodyBn: [
        "বিদ্যালয় শিক্ষা উন্নয়ন শুরু হওয়ার তিন বছর পর নবগ্রাম-২-এর ৩৮টি সরকারি বিদ্যালয়ে বই ধার দ্বিগুণেরও বেশি হয়েছে। প্রধান শিক্ষকদের তথ্য অনুযায়ী সেপ্টেম্বরে ৩,৮৫০টি বই ধার হয়েছে, ২০২৩ সালের একই মাসে ছিল ১,৯০০টি।",
        "কর্মসূচিতে প্রতিটি বিদ্যালয়ে পড়ার কর্নার যোগ, ৪৬টি শ্রেণিকক্ষ মেরামত, ৩৮টি ফিল্টার করা পানির পয়েন্ট এবং ১২০টি শ্রেণিকক্ষে ডিজিটাল বোর্ড স্থাপন করা হয়েছে। প্রধান শিক্ষকদের সঙ্গে বই বাছাই করা হয়েছে—বাংলা সাহিত্য, বিজ্ঞান ও পরীক্ষার প্রস্তুতির মিশ্রণ।",
        "কার্যালয় এখন ৩৮ জন শিক্ষক-গ্রন্থাগারিককে প্রশিক্ষণ দিচ্ছে এবং তাক ও ফ্যান মেরামতের জন্য ছোট তহবিল গড়ছে। গত বর্ষায় ছাদ মেরামতের কারণে কোনো বিদ্যালয় বন্ধ হয়নি; ২০২৩ সালে ছয়টি বন্ধ হয়েছিল।"
      ]
    },
    {
      id: "budget-debate-char-water",
      date: "2026-06-12",
      category: "Parliament",
      title: "MP raises char-area water crisis in budget debate",
      titleBn: "বাজেট আলোচনায় চর এলাকার পানিসংকট তুলে ধরলেন এমপি",
      cover: ASSETS.farmer,
      source: "Parliament reporter",
      sourceBn: "সংসদ প্রতিবেদক",
      excerpt: "The speech asked for a national register of contaminated shallow wells and a five-year maintenance line for rural roads.",
      excerptBn: "ভাষণে দূষিত অগভীর কূপের জাতীয় রেজিস্টার ও গ্রামীণ সড়কে পাঁচ বছরের রক্ষণাবেক্ষণ খাত চাওয়া হয়েছে।",
      body: [
        "Speaking in the budget debate on Thursday, the MP presented arsenic-testing data from 1,140 wells in Nabagram-2 and called for a national register of contaminated shallow wells. Thirty-one percent of tested wells in Chandpur and Rupsha were above the national arsenic limit.",
        "The speech linked water and roads as one climate-resilience argument: a raised road is useless if the village beside it has no safe water during a flood. It asked for a dedicated five-year maintenance line in every union budget, rather than one-off repair grants.",
        "The office has published the full text of the speech and the well-testing dataset summary on this site. A written follow-up question on staffing at the new Sadar health centre is scheduled for the next session."
      ],
      bodyBn: [
        "বৃহস্পতিবার বাজেট আলোচনায় সংসদ সদস্য নবগ্রাম-২-এর ১,১৪০টি কূপের আর্সেনিক পরীক্ষার তথ্য পেশ করেন এবং দূষিত অগভীর কূপের জাতীয় রেজিস্টার চেয়েছেন। চাঁদপুর ও রূপসায় পরীক্ষিত কূপের ৩১% জাতীয় আর্সেনিক সীমার ওপরে ছিল।",
        "ভাষণে পানি ও সড়ককে এক জলবায়ু সহনশীলতার যুক্তিতে যুক্ত করা হয়েছে: উঁচু রাস্তা অর্থহীন, যদি বন্যার সময় পাশের গ্রামে নিরাপদ পানি না থাকে। এককালীন মেরামত অনুদানের বদলে প্রতিটি ইউনিয়ন বাজেটে পাঁচ বছরের আলাদা রক্ষণাবেক্ষণ খাত চাওয়া হয়েছে।",
        "কার্যালয় ভাষণের পূর্ণ পাঠ ও কূপ পরীক্ষার তথ্যের সারসংক্ষেপ এই সাইটে প্রকাশ করেছে। নতুন সদর স্বাস্থ্যকেন্দ্রে জনবল নিয়ে লিখিত ফলো-আপ প্রশ্ন পরবর্তী অধিবেশনে নির্ধারিত হয়েছে।"
      ]
    },
    {
      id: "women-cooperatives-one-crore",
      date: "2026-09-21",
      category: "Community",
      title: "Nine women's cooperatives cross ৳1.2 crore in sales",
      titleBn: "নয় নারী সমবায়ের বিক্রি ১.২ কোটি টাকা ছাড়াল",
      cover: ASSETS.sewing,
      source: "Office media desk",
      sourceBn: "কার্যালয়ের মিডিয়া ডেস্ক",
      excerpt: "School uniform orders and household linen pushed combined sales past the milestone, with average member income at ৳6,800 a month.",
      excerptBn: "স্কুল ইউনিফর্ম ও ঘরের কাপড়ের অর্ডারে মিলিত বিক্রি মাইলফলক ছাড়িয়েছে; সদস্যদের গড় আয় মাসে ৬,৮০০ টাকা।",
      body: [
        "The nine sewing cooperatives supported by the constituency office have crossed ৳1.2 crore in combined sales this year. Fourteen schools renewed uniform orders for the new session, and three groups now supply linen to two hotels in the district town.",
        "The model is deliberately small: each cooperative has 20–30 women, its own bank account and a wage floor agreed at the start. A shared order desk in Boro Bazar takes bulk orders so no group has to find buyers alone.",
        "Average member income has risen from ৳1,900 to ৳6,800 a month, according to the cooperatives' own records. The office is now helping the groups apply for a shared certification so they can bid for larger institutional orders."
      ],
      bodyBn: [
        "নির্বাচনী কার্যালয়ের সহায়তায় গড়া নয়টি দর্জি সমবায় এ বছর মিলিয়ে ১.২ কোটি টাকার বেশি বিক্রি করেছে। চৌদ্দটি বিদ্যালয় নতুন সেশনের জন্য ইউনিফর্ম অর্ডার নবায়ন করেছে এবং তিনটি দল এখন জেলা শহরের দুটি হোটেলে ঘরের কাপড় সরবরাহ করে।",
        "মডেলটি ইচ্ছাকৃতভাবে ছোট: প্রতিটি সমবায়ে ২০–৩০ জন নারী, নিজস্ব ব্যাংক হিসাব এবং শুরুতে নির্ধারিত ন্যূনতম মজুরি। বড় বাজারে যৌথ অর্ডার ডেস্ক বাল্ক অর্ডার নেয়, ফলে কোনো দলকে একা ক্রেতা খুঁজতে হয় না।",
        "সমবায়ের নিজস্ব হিসাব অনুযায়ী সদস্যদের গড় আয় মাসে ১,৯০০ টাকা থেকে ৬,৮০০ টাকায় উঠেছে। কার্যালয় এখন দলগুলোকে যৌথ সনদের জন্য আবেদনে সহায়তা করছে, যাতে বড় প্রাতিষ্ঠানিক অর্ডারে অংশ নিতে পারে।"
      ]
    },
    {
      id: "flood-shelters-ready",
      date: "2026-05-30",
      category: "Development",
      title: "Four flood shelters ready before the monsoon",
      titleBn: "বর্ষার আগে চারটি বন্যা আশ্রয়কেন্দ্র প্রস্তুত",
      cover: ASSETS.floodShelter,
      source: "Office media desk",
      sourceBn: "কার্যালয়ের মিডিয়া ডেস্ক",
      excerpt: "Bandarbazar, Chandpur, Char Kashem and Rupsha shelters are complete; five more are under construction.",
      excerptBn: "বন্দরবাজার, চাঁদপুর, চর কাশেম ও রূপসা আশ্রয়কেন্দ্র সম্পন্ন; আরও পাঁচটি নির্মাণাধীন।",
      body: [
        "Four of the nine planned flood shelters are complete and stocked before the 2026 monsoon. Each has solar power, two water points, six toilets, a women's room and 72 hours of dry food.",
        "The shelters sit on three-metre plinths beside school compounds, so they can double as classrooms in the dry season. The design was reviewed with women's groups after the 2024 floods, when most families sheltered on embankments without water or toilets.",
        "A joint drill with 300 volunteers rehearsed evacuation routes in May. The remaining five shelters are scheduled for completion before the 2027 monsoon."
      ],
      bodyBn: [
        "২০২৬ বর্ষার আগে নয়টি পরিকল্পিত বন্যা আশ্রয়কেন্দ্রের চারটি সম্পন্ন ও মজুতসহ প্রস্তুত। প্রতিটিতে সোলার বিদ্যুৎ, দুটি পানির পয়েন্ট, ছয়টি টয়লেট, নারীকক্ষ এবং ৭২ ঘণ্টার শুকনো খাবার আছে।",
        "আশ্রয়কেন্দ্রগুলো বিদ্যালয় প্রাঙ্গণের পাশে তিন মিটার উঁচু প্লিন্থে, তাই শুকনো মৌসুমে শ্রেণিকক্ষ হিসেবেও ব্যবহার করা যায়। ২০২৪ বন্যার পর নারী দলগুলোর সঙ্গে নকশা পর্যালোচনা করা হয়; তখন বেশিরভাগ পরিবার পানি ও টয়লেট ছাড়া বাঁধে আশ্রয় নিয়েছিল।",
        "মে মাসে ৩০০ স্বেচ্ছাসেবকের সঙ্গে যৌথ মহড়ায় সরিয়ে নেওয়ার পথ অনুশীলন করা হয়। বাকি পাঁচটি আশ্রয়কেন্দ্র ২০২৭ বর্ষার আগে সম্পন্ন হওয়ার কথা।"
      ]
    },
    {
      id: "youth-games-second-season",
      date: "2026-08-17",
      category: "Community",
      title: "Nabagram Youth Games return for a second season",
      titleBn: "নবগ্রাম যুব গেমস দ্বিতীয় মৌসুমে ফিরল",
      cover: ASSETS.cricket,
      source: "Office media desk",
      sourceBn: "কার্যালয়ের মিডিয়া ডেস্ক",
      excerpt: "Forty-six teams, a girls' football final and 2,400 spectators in Char Kashem.",
      excerptBn: "চর কাশেমে ৪৬টি দল, মেয়েদের ফুটবল ফাইনাল ও ২,৪০০ দর্শক।",
      body: [
        "The second Nabagram Youth Games closed on Saturday with a girls' football final in Char Kashem. Forty-six teams took part across football, cricket and athletics, and the final drew 2,400 spectators.",
        "The games were revived in 2023 after the nine village grounds were levelled and drained. Each ground is managed by a local youth club under a maintenance agreement; the office pays for equipment and transport, not prizes.",
        "The girls' competition expanded from four to eight teams this year. The organisers have asked for a third ground in Newpara and a winter athletics meet; the office says both will be considered in the next union coordination meeting."
      ],
      bodyBn: [
        "দ্বিতীয় নবগ্রাম যুব গেমস শনিবার চর কাশেমে মেয়েদের ফুটবল ফাইনাল দিয়ে শেষ হয়েছে। ফুটবল, ক্রিকেট ও অ্যাথলেটিক্সে ৪৬টি দল অংশ নেয় এবং ফাইনালে ২,৪০০ দর্শক আসেন।",
        "২০২৩ সালে নয়টি গ্রামীণ মাঠ সমান ও নিষ্কাশিত করার পর গেমস পুনরুজ্জীবিত হয়। প্রতিটি মাঠ স্থানীয় যুব ক্লাবের সঙ্গে রক্ষণাবেক্ষণ চুক্তিতে পরিচালিত হয়; কার্যালয় সরঞ্জাম ও যাতায়াতের খরচ দেয়, পুরস্কার নয়।",
        "এ বছর মেয়েদের প্রতিযোগিতা চার দল থেকে আট দলে সম্প্রসারিত হয়েছে। আয়োজকরা নিউপাড়ায় তৃতীয় মাঠ ও শীতকালীন অ্যাথলেটিক্স মিটের আবেদন করেছেন; কার্যালয় বলছে, পরবর্তী ইউনিয়ন সমন্বয় সভায় দুটি বিবেচনা করা হবে।"
      ]
    },
    {
      id: "year-end-press-briefing",
      date: "2025-12-28",
      category: "Press",
      title: "Year-end briefing: what the office delivered in 2025",
      titleBn: "বছর শেষের ব্রিফিং: ২০২৫ সালে কার্যালয় কী করেছে",
      cover: ASSETS.columns,
      source: "Office media desk",
      sourceBn: "কার্যালয়ের মিডিয়া ডেস্ক",
      excerpt: "A short public account of roads, schools, water, health and the Citizen Desk, with the numbers behind each claim.",
      excerptBn: "সড়ক, বিদ্যালয়, পানি, স্বাস্থ্য ও নাগরিক ডেস্কের সংক্ষিপ্ত প্রকাশ্য হিসাব—প্রতিটি দাবির পেছনের সংখ্যাসহ।",
      body: [
        "At the year-end press briefing the office published a one-page account of 2025: 42km of roads repaired, 38 schools fully upgraded, 22 safe-water wells commissioned, 5,900 more citizens registered at the desk and 4,310 cases closed.",
        "The briefing also listed what did not go to plan: the Char Kashem bridge is still awaiting a budget allocation, the dialysis unit has no equipment tender, and two digital labs were delayed by flood damage to union buildings.",
        "The full briefing note, including the monthly case data, is available at the citizen desk and will be published in Bangla and English on this site. The next public briefing is scheduled for June 2026."
      ],
      bodyBn: [
        "বছর শেষের প্রেস ব্রিফিংয়ে কার্যালয় ২০২৫ সালের এক পাতার হিসাব প্রকাশ করেছে: ৪২ কিমি সড়ক মেরামত, ৩৮টি বিদ্যালয় সম্পূর্ণ উন্নীত, ২২টি নিরাপদ পানির কূপ চালু, ডেস্কে আরও ৫,৯০০ নাগরিক নিবন্ধিত এবং ৪,৩১০টি মামলা নিষ্পত্তি।",
        "ব্রিফিংয়ে পরিকল্পনার বাইরে যাওয়া বিষয়গুলোও বলা হয়েছে: চর কাশেম সেতু এখনও বাজেট বরাদ্দের অপেক্ষায়, ডায়ালাইসিস ইউনিটের যন্ত্রপাতির দরপত্র হয়নি এবং ইউনিয়ন ভবনে বন্যার ক্ষতিতে দুটি ডিজিটাল ল্যাব বিলম্বিত হয়েছে।",
        "মাসিক মামলার তথ্যসহ পূর্ণ ব্রিফিং নোট নাগরিক ডেস্কে পাওয়া যাবে এবং বাংলা ও ইংরেজিতে এই সাইটে প্রকাশ করা হবে। পরবর্তী প্রকাশ্য ব্রিফিং জুন ২০২৬-এ নির্ধারিত।"
      ]
    }
  ],

  events: [
    {
      id: "citizen-open-house-nov",
      title: "Citizen Desk open house",
      titleBn: "নাগরিক ডেস্ক খোলা সভা",
      date: "2026-11-19",
      time: "10:00",
      duration: "2 hours",
      venue: "Citizen Desk, Nabagram Sadar",
      venueBn: "নাগরিক ডেস্ক, নবগ্রাম সদর",
      description: "Walk in without an appointment. Bring documents for complaints, suggestions or certificate follow-ups. Staff will issue reference numbers on the spot.",
      descriptionBn: "অ্যাপয়েন্টমেন্ট ছাড়াই আসুন। অভিযোগ, পরামর্শ বা সনদ সংক্রান্ত কাগজপত্র সঙ্গে আনুন। কর্মীরা সঙ্গে সঙ্গে রেফারেন্স নম্বর দেবেন।"
    },
    {
      id: "goalpara-review",
      title: "Union development review — Goalpara",
      titleBn: "ইউনিয়ন উন্নয়ন পর্যালোচনা—গোয়ালপাড়া",
      date: "2026-11-26",
      time: "15:00",
      duration: "2 hours",
      venue: "Goalpara Union Parishad hall",
      venueBn: "গোয়ালপাড়া ইউনিয়ন পরিষদ মিলনায়তন",
      description: "Open review of road, water and school works in Goalpara. Residents can question the engineers and see the monthly spending board.",
      descriptionBn: "গোয়ালপাড়ায় সড়ক, পানি ও বিদ্যালয়ের কাজের খোলা পর্যালোচনা। বাসিন্দারা প্রকৌশলীদের প্রশ্ন করতে পারবেন এবং মাসিক ব্যয় বোর্ড দেখতে পারবেন।"
    },
    {
      id: "cooperative-market-day",
      title: "Women's cooperative market day",
      titleBn: "নারী সমবায় বাজার দিবস",
      date: "2026-12-05",
      time: "09:30",
      duration: "5 hours",
      venue: "Boro Bazar community ground",
      venueBn: "বড় বাজার কমিউনিটি মাঠ",
      description: "Nine cooperatives sell uniforms, linen and handmade goods. A short session on cooperative registration runs at 11am.",
      descriptionBn: "নয়টি সমবায় ইউনিফর্ম, ঘরের কাপড় ও হস্তশিল্প বিক্রি করবে। সকাল ১১টায় সমবায় নিবন্ধন নিয়ে ছোট আলোচনা।"
    },
    {
      id: "youth-employment-clinic",
      title: "Youth employment clinic",
      titleBn: "যুব কর্মসংস্থান ক্লিনিক",
      date: "2026-12-12",
      time: "11:00",
      duration: "3 hours",
      venue: "Nabagram Government College auditorium",
      venueBn: "নবগ্রাম সরকারি কলেজ মিলনায়তন",
      description: "CV reviews, interview practice and information on trade training. Bring a printed CV if you have one; laptops are available.",
      descriptionBn: "সিভি পর্যালোচনা, ইন্টারভিউ অনুশীলন ও কারিগরি প্রশিক্ষণের তথ্য। সিভি থাকলে ছাপানো কপি আনুন; ল্যাপটপ পাওয়া যাবে।"
    },
    {
      id: "public-budget-consultation",
      title: "Public budget consultation",
      titleBn: "প্রকাশ্য বাজেট পরামর্শ",
      date: "2026-12-19",
      time: "10:30",
      duration: "3 hours",
      venue: "Nabagram Sadar community centre",
      venueBn: "নবগ্রাম সদর কমিউনিটি সেন্টার",
      description: "Residents set priorities for the next union development list. Nine unions, nine tables, one public ranking.",
      descriptionBn: "বাসিন্দারা পরবর্তী ইউনিয়ন উন্নয়ন তালিকার অগ্রাধিকার নির্ধারণ করবেন। নয় ইউনিয়ন, নয় টেবিল, একটি প্রকাশ্য র‍্যাঙ্কিং।"
    },
    {
      id: "new-year-citizen-forum",
      title: "New year citizen forum",
      titleBn: "নতুন বছর নাগরিক ফোরাম",
      date: "2027-01-09",
      time: "16:00",
      duration: "2 hours",
      venue: "Char Kashem high school ground",
      venueBn: "চর কাশেম উচ্চ বিদ্যালয় মাঠ",
      description: "An open question-and-answer session on the year ahead: the bridge, the health centre and the water network.",
      descriptionBn: "আগামী বছরের পরিকল্পনা নিয়ে খোলা প্রশ্নোত্তর: সেতু, স্বাস্থ্যকেন্দ্র ও পানি নেটওয়ার্ক।"
    }
  ],

  gallery: [
    { image: ASSETS.roadAerial, caption: "Nabagram–Goalpara road, November 2026", captionBn: "নবগ্রাম–গোয়ালপাড়া সড়ক, নভেম্বর ২০২৬", category: "Development" },
    { image: ASSETS.schoolHappy, caption: "Reading corner opening, Purbo Nabagram", captionBn: "পড়ার কর্নার উদ্বোধন, পূর্ব নবগ্রাম", category: "Development" },
    { image: ASSETS.meeting, caption: "Women's cooperative planning meeting", captionBn: "নারী সমবায় পরিকল্পনা সভা", category: "Community" },
    { image: ASSETS.sewing, caption: "Sewing cooperative, Boro Bazar", captionBn: "দর্জি সমবায়, বড় বাজার", category: "Community" },
    { image: ASSETS.vaccination, caption: "Immunisation day, Sadar health centre", captionBn: "টিকাদান দিবস, সদর স্বাস্থ্যকেন্দ্র", category: "Development" },
    { image: ASSETS.cricket, caption: "Nabagram Youth Games final", captionBn: "নবগ্রাম যুব গেমস ফাইনাল", category: "Events" },
    { image: ASSETS.farmer, caption: "Rice harvest, Char Kashem", captionBn: "ধান কাটা, চর কাশেম", category: "Community" },
    { image: ASSETS.bridge, caption: "Rupsha crossing at dawn", captionBn: "ভোরের রূপসা পারাপার", category: "Development" },
    { image: ASSETS.columns, caption: "Parliament session week", captionBn: "সংসদ অধিবেশন সপ্তাহ", category: "Parliament" },
    { image: ASSETS.floodShelter, caption: "Monsoon shelter preparation, Chandpur", captionBn: "বর্ষা আশ্রয় প্রস্তুতি, চাঁদপুর", category: "Development" },
    { image: ASSETS.rickshaw, caption: "Village road, Paschim Nabagram", captionBn: "গ্রামীণ সড়ক, পশ্চিম নবগ্রাম", category: "Community" },
    { image: ASSETS.pineapple, caption: "Pineapple market, Boro Bazar", captionBn: "আনারসের বাজার, বড় বাজার", category: "Community" }
  ],

  videos: [
    {
      id: "road-film",
      title: "A ride along the Goalpara road",
      titleBn: "গোয়ালপাড়া সড়কে একটি যাত্রা",
      tag: "Field film",
      tagBn: "মাঠের ভিডিও",
      description: "A short dusk ride on the stretch completed in 2026, filmed from the Rupsha turn to the Goalpara bazaar.",
      descriptionBn: "২০২৬ সালে সম্পন্ন অংশে সন্ধ্যার একটি ছোট যাত্রা—রূপসা মোড় থেকে গোয়ালপাড়া বাজার।",
      poster: "https://images.pexels.com/videos/16973206/tea-garden-16973206.jpeg?auto=compress&cs=tinysrgb&w=1200",
      src: "https://videos.pexels.com/video-files/16973206/16973206-hd_1280_720_30fps.mp4",
      credit: "Pexels / Greencycle Bangladesh"
    },
    {
      id: "village-aerial",
      title: "Nabagram from above",
      titleBn: "উপর থেকে নবগ্রাম",
      tag: "Aerial film",
      tagBn: "আকাশচিত্র",
      description: "Drone footage over the char villages, paddy fields and the Rupsha, used at the 2026 budget consultation.",
      descriptionBn: "চর গ্রাম, ধানি জমি ও রূপসার ড্রোন চিত্র—২০২৬ বাজেট পরামর্শে ব্যবহৃত।",
      poster: "https://images.pexels.com/videos/17099545/bangladesh-village-17099545.jpeg?auto=compress&cs=tinysrgb&w=1200",
      src: "https://videos.pexels.com/video-files/17099545/17099545-hd_1280_720_30fps.mp4",
      credit: "Pexels / misu khan"
    }
  ],

  complaintCategories: [
    { id: "road", label: "Road", labelBn: "সড়ক" },
    { id: "electricity", label: "Electricity", labelBn: "বিদ্যুৎ" },
    { id: "water", label: "Water", labelBn: "পানি" },
    { id: "health", label: "Health", labelBn: "স্বাস্থ্য" },
    { id: "education", label: "Education", labelBn: "শিক্ষা" },
    { id: "law", label: "Law & order", labelBn: "আইনশৃঙ্খলা" },
    { id: "other", label: "Other", labelBn: "অন্যান্য" }
  ],

  appointmentPurposes: [
    { id: "grievance", label: "Personal grievance", labelBn: "ব্যক্তিগত অভিযোগ" },
    { id: "development", label: "Development proposal", labelBn: "উন্নয়ন প্রস্তাব" },
    { id: "certificate", label: "Certificate or recommendation", labelBn: "সনদ বা সুপারিশ" },
    { id: "invitation", label: "Event invitation", labelBn: "অনুষ্ঠানের আমন্ত্রণ" },
    { id: "other", label: "Other", labelBn: "অন্যান্য" }
  ],

  faqs: [
    {
      q: "How is a complaint handled after I send it?",
      qBn: "অভিযোগ পাঠানোর পর কীভাবে কাজ হয়?",
      a: "Your message opens in WhatsApp with a reference number. Send it there. The office logs the reference, assigns it to a desk officer and replies on WhatsApp, usually within three working days. You can quote the same number at the office or on the phone.",
      aBn: "আপনার বার্তা রেফারেন্স নম্বরসহ হোয়াটসঅ্যাপে খুলবে। সেখানে পাঠান। কার্যালয় নম্বরটি রেজিস্টারে তুলে একজন ডেস্ক অফিসারকে দেয় এবং সাধারণত তিন কর্মদিবসের মধ্যে হোয়াটসঅ্যাপে উত্তর দেয়। একই নম্বর কার্যালয়ে বা ফোনে ব্যবহার করতে পারবেন।"
    },
    {
      q: "How long does a reply take?",
      qBn: "উত্তর পেতে কত সময় লাগে?",
      a: "Complaints get a first response within three working days, suggestions within seven, and appointment requests within two. Complex cases that need another department can take longer; you will be told the name of the department and the date of the next update.",
      aBn: "অভিযোগে প্রথম উত্তর তিন কর্মদিবসে, পরামর্শে সাত কর্মদিবসে এবং সাক্ষাতের আবেদনে দুই কর্মদিবসে। অন্য দপ্তরের প্রয়োজন হলে বেশি সময় লাগতে পারে; আপনাকে দপ্তরের নাম ও পরবর্তী হালনাগাদের তারিখ জানানো হবে।"
    },
    {
      q: "Do I have to pay anything?",
      qBn: "কোনো টাকা লাগবে কি?",
      a: "No. Complaints, suggestions and appointment requests are free. Nothing is charged on this website and no payment is collected through WhatsApp. If anyone asks for money in the office's name, please report it to the same number.",
      aBn: "না। অভিযোগ, পরামর্শ ও সাক্ষাতের আবেদন বিনামূল্যে। এই ওয়েবসাইটে কোনো টাকা নেওয়া হয় না এবং হোয়াটসঅ্যাপে কোনো পেমেন্ট নেওয়া হয় না। কার্যালয়ের নামে কেউ টাকা চাইলে একই নম্বরে জানান।"
    },
    {
      q: "Can I send photos or documents?",
      qBn: "ছবি বা কাগজপত্র পাঠাতে পারি?",
      a: "Yes. Send the first message from this site, then attach photos, a land document or a previous letter in the same WhatsApp chat. Quote your reference number so the file stays together.",
      aBn: "হ্যাঁ। এই সাইট থেকে প্রথম বার্তা পাঠান, তারপর একই হোয়াটসঅ্যাপ চ্যাটে ছবি, জমির দলিল বা আগের চিঠি সংযুক্ত করুন। ফাইল একসঙ্গে রাখতে রেফারেন্স নম্বরটি উল্লেখ করুন।"
    },
    {
      q: "Is my information private?",
      qBn: "আমার তথ্য কি গোপন থাকবে?",
      a: "The form keeps your name, phone, union and area in this browser only, so it can pre-fill next time. The message itself goes to the office WhatsApp when you press send. The office does not publish your details. Read the privacy section for the full policy.",
      aBn: "ফর্ম আপনার নাম, ফোন, ইউনিয়ন ও এলাকা শুধু এই ব্রাউজারে রাখে, যাতে পরে স্বয়ংক্রিয়ভাবে বসানো যায়। আপনি পাঠান চাপলে বার্তাটি কার্যালয়ের হোয়াটসঅ্যাপে যায়। কার্যালয় আপনার তথ্য প্রকাশ করে না। পূর্ণ নীতির জন্য গোপনীয়তা অংশ পড়ুন।"
    },
    {
      q: "What if I do not use WhatsApp?",
      qBn: "হোয়াটসঅ্যাপ ব্যবহার না করলে কী করব?",
      a: "Call the office during office hours or visit the Citizen Desk in Nabagram Sadar. The same reference system applies. Friday is closed.",
      aBn: "অফিস সময়ে কার্যালয়ে ফোন করুন বা নবগ্রাম সদরের নাগরিক ডেস্কে আসুন। একই রেফারেন্স ব্যবস্থা প্রযোজ্য। শুক্রবার বন্ধ।"
    }
  ],

  howItWorks: [
    {
      title: "Send on WhatsApp",
      titleBn: "হোয়াটসঅ্যাপে পাঠান",
      text: "Pick a tab, fill the form and press send. Nothing leaves this site until you send the WhatsApp message.",
      textBn: "ট্যাব বাছুন, ফর্ম পূরণ করুন এবং পাঠান চাপুন। আপনি হোয়াটসঅ্যাপ বার্তা না পাঠালে এই সাইট থেকে কিছু যায় না।",
      icon: "message-circle"
    },
    {
      title: "Get a reference",
      titleBn: "রেফারেন্স পান",
      text: "Every message starts with a reference ID such as CD-261114-K7Q2. The office logs it and assigns an officer.",
      textBn: "প্রতিটি বার্তা CD-261114-K7Q2-এর মতো রেফারেন্স আইডি দিয়ে শুরু হয়। কার্যালয় এটি রেজিস্টারে তুলে একজন অফিসারকে দেয়।",
      icon: "hash"
    },
    {
      title: "Follow up",
      titleBn: "ফলো-আপ করুন",
      text: "Reply in the same chat with your reference, or call the office. You will receive the next update date.",
      textBn: "একই চ্যাটে রেফারেন্স লিখে উত্তর দিন, অথবা কার্যালয়ে ফোন করুন। পরবর্তী হালনাগাদের তারিখ জানানো হবে।",
      icon: "phone-call"
    }
  ]
};

window.PROFILE = PROFILE;
window.ASSETS = ASSETS;
