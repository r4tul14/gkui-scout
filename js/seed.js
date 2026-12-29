// ============================================================
//  INITIAL DATA (provided by the school)
//  Unknown information is intentionally left blank ("").
//  After Firebase setup, the admin uploads this once from the
//  Admin Panel; after that everything is edited from the panel.
// ============================================================

import { LESSONS } from './lessons-seed.js';

export const SEED = {
  settings: {
    site: {
      name_bn: "GKUI স্কাউট ইউনিট",
      name_en: "GKUI Scout Unit",
      tagline_bn: "ঐক্য ও সেবা",
      tagline_en: "Unity and Service",
      logo: "",
      url: "",            // public website address (for share previews & sitemap), e.g. https://username.github.io/gkui-scout-unit/
      description_bn: "",
      description_en: ""
    },
    school: {
      name_bn: "সরকারি কোটালীপাড়া ইউনিয়ন ইনস্টিটিউশন পাইলট",
      name_en: "Govt. Kotalipara Union Institution Pilot",
      established: "1898",
      eiin: "109544",
      address_bn: "কোটালীপাড়া, গোপালগঞ্জ, বাংলাদেশ",
      address_en: "Kotalipara, Gopalganj, Bangladesh",
      headteacher_bn: "জনাব হিমাংশু কুমার পান্ডে",
      headteacher_en: "",
      about_bn: "",
      about_en: "",
      photo: ""
    },
    unit: {
      org_bn: "সরকারি কোটালীপাড়া ইউনিয়ন ইনস্টিটিউশন পাইলট স্কাউট গ্রুপ",
      org_en: "Govt. Kotalipara Union Institution Pilot Scout Group",
      group_bn: "সরকারি কোটালীপাড়া ইউনিয়ন ইনস্টিটিউশন পাইলট স্কাউট গ্রুপ",
      group_en: "Govt. Kotalipara Union Institution Pilot Scout Group",
      type_bn: "স্কাউট গ্রুপ",
      type_en: "Scout Group",
      established: "",
      regNo: "",
      activeMembers: 32,
      history_bn: "",
      history_en: "",
      committee_bn: "",
      committee_en: "",
      additional_bn: "",
      additional_en: ""
    },
    contact: {
      email: "",
      phone: "",
      facebook: "",
      youtube: "",
      instagram: "",
      whatsapp: "",
      x: "",
      meeting_bn: "",
      meeting_en: ""
    },
    // General Bangladesh Scouts content (not unit-specific) — editable in Admin → Scouting
    scouting: {
      motto_bn: "সদা প্রস্তুত",
      motto_en: "Be Prepared",
      promise_bn: "আমি আমার আত্মমর্যাদার উপর নির্ভর করে প্রতিজ্ঞা করছি যে —\nআল্লাহ ও আমার দেশের প্রতি কর্তব্য পালন করতে,\nসর্বদা অপরকে সাহায্য করতে,\nস্কাউট আইন মেনে চলতে\nআমি আমার যথাসাধ্য চেষ্টা করব।",
      promise_en: "On my honour, I promise that I will do my best —\nto do my duty to Allah (God) and my country,\nto help other people at all times,\nand to obey the Scout Law.",
      law_bn: "স্কাউট আত্মমর্যাদায় বিশ্বাসী\nস্কাউট সকলের বন্ধু\nস্কাউট বিনয়ী ও অনুগত\nস্কাউট জীবের প্রতি সদয়\nস্কাউট সদা প্রফুল্ল\nস্কাউট মিতব্যয়ী\nস্কাউট চিন্তা, কথা ও কাজে নির্মল",
      law_en: "A Scout's honour is to be trusted\nA Scout is a friend to all\nA Scout is courteous and obedient\nA Scout is kind to animals\nA Scout is always cheerful\nA Scout is thrifty\nA Scout is clean in thought, word and deed",
      badges_bn: "সদস্য ব্যাজ\nস্ট্যান্ডার্ড ব্যাজ\nপ্রোগ্রেস ব্যাজ\nসার্ভিস ব্যাজ\nপ্রেসিডেন্ট'স স্কাউট অ্যাওয়ার্ড",
      badges_en: "Membership Badge\nStandard Badge\nProgress Badge\nService Badge\nPresident's Scout Award",
      skills_bn: "🏕️ তাঁবু ও ক্যাম্পিং\n🩹 প্রাথমিক চিকিৎসা\n🪢 গিঁট ও পাইওনিয়ারিং\n🧭 মানচিত্র ও কম্পাস\n🌳 বৃক্ষরোপণ ও পরিবেশ রক্ষা\n🌊 দুর্যোগ প্রস্তুতি\n🤝 সমাজসেবা\n⭐ নেতৃত্ব ও দলগত কাজ",
      skills_en: "🏕️ Tent pitching & camping\n🩹 First aid\n🪢 Knots & pioneering\n🧭 Map & compass\n🌳 Tree planting & environment\n🌊 Disaster preparedness\n🤝 Community service\n⭐ Leadership & teamwork",
      joinOpen: true,
      feedbackOpen: true,
      photoSubmitOpen: true
    },
    // Privacy policy describes how THIS website handles data — editable in Admin → Privacy
    privacy: {
      policy_bn: "এই ওয়েবসাইটে কোনো বিজ্ঞাপন বা ট্র্যাকিং ব্যবহার করা হয় না।\n\n“যোগ দিন” ও “মতামত” ফর্মে আপনি যে তথ্য দেন (নাম, শ্রেণি, মোবাইল নম্বর, বার্তা), তা শুধু স্কাউট ইউনিটের অনুমোদিত অ্যাডমিনরা দেখতে পারেন। এই তথ্য অন্য কারো সাথে শেয়ার করা হয় না।\n\nওয়েবসাইটে সদস্যদের নাম ও ছবি ইউনিটের অনুমতি নিয়ে প্রকাশ করা হয়। কোনো তথ্য বা ছবি সরাতে চাইলে ইউনিট লিডারের সাথে যোগাযোগ করুন।\n\nভাষা ও থিম (লাইট/ডার্ক) পছন্দ মনে রাখতে আপনার ব্রাউজারে ছোট একটি সেটিং সংরক্ষণ করা হয়।",
      policy_en: "This website does not use advertising or tracking.\n\nInformation you submit through the “Join Us” and “Feedback” forms (name, class, mobile number, message) can be seen only by the scout unit's authorised admins. It is not shared with anyone else.\n\nMembers' names and photos are published with the unit's permission. To remove any information or photo, please contact the Unit Leader.\n\nA small setting is stored in your browser to remember your language and theme (light/dark) preference."
    }
  },

  team: [
    { id: "t1", name_bn: "লিটন ভক্ত", name_en: "", role_bn: "ইউনিট লিডার", role_en: "Unit Leader", photo: "", order: 1 },
    { id: "t2", name_bn: "বিবেকানন্দ চক্রবর্তী", name_en: "", role_bn: "সহকারী ইউনিট লিডার", role_en: "Assistant Unit Leader", photo: "", order: 2 }
  ],

  patrols: [
    { id: "p1", name_bn: "দোয়েল উপদল", name_en: "Doel Patrol", icon: "🐦", color: "#0a6b1f", leaderId: "m1", motto_bn: "", motto_en: "", order: 1 },
    { id: "p2", name_bn: "কোয়েল উপদল", name_en: "Koel Patrol", icon: "🐦", color: "#c8102e", leaderId: "m2", motto_bn: "", motto_en: "", order: 2 },
    { id: "p3", name_bn: "ময়না উপদল", name_en: "Moyna Patrol", icon: "🐦", color: "#2e7d32", leaderId: "m3", motto_bn: "", motto_en: "", order: 3 },
    { id: "p4", name_bn: "টিয়া উপদল", name_en: "Tia Patrol", icon: "🦜", color: "#b71c1c", leaderId: "m4", motto_bn: "", motto_en: "", order: 4 }
  ],

  members: [
    { id: "m1", name_bn: "রাতুল অধিকারী", name_en: "", patrolId: "p1", position_bn: "উপদল নেতা", position_en: "Patrol Leader", class: "", photo: "", order: 1 },
    { id: "m2", name_bn: "শুভজ্যোতি অধিকারী", name_en: "", patrolId: "p2", position_bn: "উপদল নেতা", position_en: "Patrol Leader", class: "", photo: "", order: 2 },
    { id: "m3", name_bn: "নাফিস আহমেদ", name_en: "", patrolId: "p3", position_bn: "উপদল নেতা", position_en: "Patrol Leader", class: "", photo: "", order: 3 },
    { id: "m4", name_bn: "রাহুল সরকার", name_en: "", patrolId: "p4", position_bn: "উপদল নেতা", position_en: "Patrol Leader", class: "", photo: "", order: 4 }
  ],

  honors: [],
  downloads: [],
  notices: [],
  activities: [],
  achievements: [],
  gallery: [],
  lessons: LESSONS,
  events: [],    // upcoming events — only genuine events entered by the admin
  faq: [],       // built-in FAQ lives in js/portal-seed.js; admin edits are saved here
  glossary: [],  // built-in glossary lives in js/portal-seed.js
  timeline: [],
  users: [],
  attendance: [],
  info: [] // detail pages: built-in defaults live in js/info-seed.js; admin edits are saved here
};
