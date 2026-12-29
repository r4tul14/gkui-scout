// ============================================================
//  v7 — BUILT-IN PORTAL CONTENT
//  Learning-hub categories, Scout Knowledge chapters, FAQ,
//  Glossary, Quiz and verified timeline milestones.
//  • Every fact here comes from the researched lessons
//    (js/lessons-seed.js, js/skills-seed.js, js/info-seed.js — each
//    has its own sources) or from a cited news source.
//  • FAQ / Glossary / Timeline can be edited from the Admin Panel
//    (built-in entries are copied to the database on request; an
//    edited entry with the same id overrides the built-in one).
//  • Unit-specific answers use live tokens such as {members} so they
//    always show the data the admin has entered — nothing invented.
// ============================================================

// ---------- Learning Hub categories ----------
export const LEARN_CATS = [
  { id: 'fundamentals', icon: '⚜️', bn: 'স্কাউটিংয়ের মৌলিক বিষয়', en: 'Scout Fundamentals', sub_bn: 'স্কাউটিং কী, প্রতিজ্ঞা, আইন, প্রতীক ও পোশাক', sub_en: 'What Scouting is, Promise, Law, symbol and uniform' },
  { id: 'skills', icon: '🪢', bn: 'স্কাউট দক্ষতা', en: 'Scout Skills', sub_bn: 'ক্যাম্পিং, প্রাথমিক চিকিৎসা, গিঁট, মানচিত্র, দুর্যোগ প্রস্তুতি', sub_en: 'Camping, first aid, knots, maps, disaster preparedness' },
  { id: 'progress', icon: '🏅', bn: 'অগ্রগতি ও ব্যাজ', en: 'Scout Progress & Badges', sub_bn: 'ব্যাজের ধাপ ও সর্বোচ্চ অ্যাওয়ার্ড', sub_en: 'Badge stages and the highest awards' },
  { id: 'leadership', icon: '⭐', bn: 'নেতৃত্ব ও দলগত কাজ', en: 'Leadership & Teamwork', sub_bn: 'উপদল পদ্ধতি, নেতার গুণাবলি, দলগত কাজ', sub_en: 'Patrol system, qualities of a leader, teamwork' },
  { id: 'community', icon: '🤝', bn: 'সমাজসেবা', en: 'Community Service', sub_bn: 'সমাজসেবা, পরিবেশ রক্ষা ও বৃক্ষরোপণ', sub_en: 'Service, environment and tree planting' },
  { id: 'knowledge', icon: '🧠', bn: 'স্কাউট জ্ঞান ও কুইজ', en: 'Scout Knowledge & Quizzes', sub_bn: 'ইতিহাস, প্রতিষ্ঠাতা, বিশ্ব স্কাউটিং ও কুইজ', sub_en: 'History, the founder, world Scouting and quizzes' },
  { id: 'resources', icon: '📚', bn: 'শেখার উপকরণ', en: 'Learning Resources', sub_bn: 'অফিসিয়াল ওয়েবসাইট, শব্দকোষ, প্রশ্নোত্তর ও ডাউনলোড', sub_en: 'Official websites, glossary, FAQ and downloads' }
];
// default category for the built-in lessons & skill pages (admin can override with the lesson's “cat” field)
export const DEFAULT_CAT = {
  l01: 'fundamentals', l06: 'fundamentals', l07: 'fundamentals', l08: 'fundamentals', l10: 'fundamentals',
  l02: 'knowledge', l03: 'knowledge', l04: 'knowledge', l05: 'knowledge',
  l09: 'progress',
  s01: 'skills', s02: 'skills', s03: 'skills', s04: 'skills', s06: 'skills',
  s05: 'community', s07: 'community',
  s08: 'leadership', 'stat-patrols': 'leadership'
};

// ---------- Learning resources (official / reliable links) ----------
export const RESOURCES = [
  { icon: '🇧🇩', bn: 'বাংলাদেশ স্কাউটস (অফিসিয়াল)', en: 'Bangladesh Scouts (official)', url: 'https://scouts.gov.bd/', d_bn: 'জাতীয় সদর দপ্তরের ওয়েবসাইট — নোটিশ, অ্যাওয়ার্ডের ফলাফল ও নীতিমালা', d_en: 'National headquarters — notices, award results and policies' },
  { icon: '🗂️', bn: 'স্কাউটস সার্ভিস ও ই-ডিরেক্টরি', en: 'Scouts service & e-directory', url: 'https://service.scouts.gov.bd/', d_bn: 'অনলাইন সদস্য নিবন্ধন ও অঞ্চল/জেলা ডিরেক্টরি', d_en: 'Online member registration and region/district directory' },
  { icon: '🏛️', bn: 'বাংলাদেশ স্কাউটস, ঢাকা অঞ্চল', en: 'Bangladesh Scouts, Dhaka Region', url: 'https://scoutsdhakaregion.com/', d_bn: 'গোপালগঞ্জ জেলা এই অঞ্চলের অন্তর্ভুক্ত — ফরম ও ডাউনলোড', d_en: 'Gopalganj district belongs to this region — forms & downloads' },
  { icon: '🌐', bn: 'বিশ্ব স্কাউট সংস্থা (WOSM)', en: 'World Organization of the Scout Movement', url: 'https://www.scout.org/', d_bn: 'বিশ্ব স্কাউটিংয়ের অফিসিয়াল ওয়েবসাইট', d_en: 'Official website of world Scouting' },
  { icon: '📖', bn: 'Scouting for Boys (মূল বই)', en: 'Scouting for Boys (original book)', url: 'https://www.gutenberg.org/ebooks/65993', d_bn: 'ব্যাডেন-পাওয়েলের লেখা মূল বই — বিনামূল্যে পড়ুন', d_en: "Baden-Powell's original book — free to read" }
];

// ---------- Scout Knowledge & History (chapters) ----------
// type 'lesson' → opens a lesson; 'motto' and 'gkui' are composed pages
export const KNOWLEDGE = [
  { id: 'what', type: 'lesson', ref: 'l01', icon: '🌍', bn: 'স্কাউটিং কী?', en: 'What is Scouting?' },
  { id: 'world', type: 'lesson', ref: 'l02', more: ['l03', 'l05'], icon: '📜', bn: 'বিশ্ব স্কাউটিংয়ের ইতিহাস', en: 'History of World Scouting' },
  { id: 'bangladesh', type: 'lesson', ref: 'l04', icon: '🇧🇩', bn: 'বাংলাদেশ স্কাউটসের ইতিহাস ও পরিচিতি', en: 'Bangladesh Scouts — History & Introduction' },
  { id: 'promise', type: 'lesson', ref: 'l06', icon: '🤞', bn: 'স্কাউট প্রতিজ্ঞা ও আইন', en: 'Scout Promise & Law' },
  { id: 'motto', type: 'motto', ref: 'l06', icon: '⚜️', bn: 'স্কাউট মূলমন্ত্র', en: 'Scout Motto' },
  { id: 'values', type: 'lesson', ref: 'l10', icon: '💚', bn: 'স্কাউট আন্দোলনের মূলনীতি ও মূল্যবোধ', en: 'Principles & Values of the Movement' },
  { id: 'gkui', type: 'gkui', icon: '🏫', bn: 'আমাদের স্কাউট ইউনিটের ইতিহাস ও পরিচিতি', en: 'History & Introduction of GKUI Scout Unit' }
];

// ---------- Timeline: verified milestones (admin can add more) ----------
export const MILESTONES = [
  {
    id: 'tl-rally-2026', date: '2026-07-30', year: '2026', type: 'milestone', icon: '🏕️',
    title_bn: 'বিদ্যালয় মাঠে ১০ম উপজেলা স্কাউটস সমাবেশ', title_en: '10th Upazila Scouts Rally on our school ground',
    desc_bn: 'বাংলাদেশ স্কাউটস কোটালীপাড়া উপজেলা শাখার উদ্যোগে সরকারি কোটালীপাড়া ইউনিয়ন ইনস্টিটিউশন মাঠে ১০ম উপজেলা স্কাউটস সমাবেশ অনুষ্ঠিত হয়। বৃহস্পতিবার (৩০ জুলাই ২০২৬) রাতে গোপালগঞ্জের জেলা প্রশাসক ও জেলা স্কাউটসের সভাপতি সমাবেশের উদ্বোধন করেন। তিন দিন তাঁবুবাস, প্রশিক্ষণ ও প্রতিযোগিতার পর শনিবার (১ আগস্ট) রাতে সমাপনী অনুষ্ঠান হয়। বিদ্যালয়ের প্রধান শিক্ষক হিমাংশু কুমার পান্ডে অনুষ্ঠানে বক্তব্য রাখেন।',
    desc_en: 'Organised by Bangladesh Scouts, Kotalipara Upazila, the 10th Upazila Scouts Rally was held on the ground of Govt. Kotalipara Union Institution. It was opened on Thursday night (30 July 2026) by the Deputy Commissioner of Gopalganj, who is also president of the District Scouts. After three days of tent living, training and competitions, it closed on Saturday night (1 August). Headteacher Himangshu Kumar Pandey spoke at the event.',
    sources: 'https://thenewse.com/%E0%A6%95%E0%A7%8B%E0%A6%9F%E0%A6%BE%E0%A6%B2%E0%A7%80%E0%A6%AA%E0%A6%BE%E0%A6%A1%E0%A6%BC%E0%A6%BE%E0%A6%AF%E0%A6%BC-%E0%A7%A7%E0%A7%A6%E0%A6%AE-%E0%A6%89%E0%A6%AA%E0%A6%9C%E0%A7%87%E0%A6%B2%E0%A6%BE/'
  }
];

// ---------- FAQ (tokens: {group} {school} {members} {patrolCount} {patrolNames} {patrolLeaders} {unitLeader} {asstLeader} {headteacher}) ----------
export const FAQ_CATS = [
  { id: 'scouting', icon: '⚜️', bn: 'স্কাউটিং', en: 'Scouting' },
  { id: 'unit', icon: '🏫', bn: 'আমাদের ইউনিট', en: 'Our Unit' },
  { id: 'patrols', icon: '🚩', bn: 'উপদল', en: 'Patrols' },
  { id: 'learning', icon: '📘', bn: 'শেখা', en: 'Learning' },
  { id: 'activities', icon: '🏕️', bn: 'কার্যক্রম', en: 'Activities' },
  { id: 'contact', icon: '📞', bn: 'যোগাযোগ ও অংশগ্রহণ', en: 'Contact & Joining' }
];
export const FAQ = [
  { id: 'fq01', cat: 'scouting', order: 1,
    q_bn: 'স্কাউটিং কী?', q_en: 'What is Scouting?',
    a_bn: 'স্কাউটিং হলো শিশু-কিশোর ও তরুণদের জন্য একটি স্বেচ্ছাসেবী, অরাজনৈতিক ও শিক্ষামূলক আন্দোলন। জাতি, ধর্ম, বর্ণ নির্বিশেষে সবার জন্য এটি উন্মুক্ত। লক্ষ্য — শারীরিক, মানসিক, নৈতিক, বুদ্ধিবৃত্তিক ও সামাজিক বিকাশের মাধ্যমে সুনাগরিক গড়ে তোলা। [বিস্তারিত পড়ুন](#learn?t=l01)',
    a_en: 'Scouting is a voluntary, non-political educational movement for children and young people, open to all without distinction of origin, race or creed. Its aim is to develop young people physically, mentally, morally, intellectually and socially so that they become good citizens. [Read more](#learn?t=l01)' },
  { id: 'fq02', cat: 'scouting', order: 2,
    q_bn: 'কোন বয়সে স্কাউট হওয়া যায়?', q_en: 'At what age can someone become a Scout?',
    a_bn: 'বাংলাদেশে তিনটি শাখা আছে:\n- **কাব স্কাউট:** ৬ থেকে ১০+ বছর\n- **স্কাউট:** স্কুল ও মাদ্রাসার ১১ থেকে ১৬+ বছর\n- **রোভার স্কাউট:** ১৭ থেকে ২৫ বছর\nআমাদের বিদ্যালয়ের ইউনিটটি **স্কাউট** শাখার।',
    a_en: 'Bangladesh Scouts has three sections:\n- **Cub Scouts:** 6 to 10+ years\n- **Scouts:** school and madrasa students aged 11 to 16+\n- **Rover Scouts:** 17 to 25 years\nOur school unit belongs to the **Scout** section.' },
  { id: 'fq03', cat: 'scouting', order: 3,
    q_bn: 'স্কাউটদের মূলমন্ত্র কী?', q_en: 'What is the Scout motto?',
    a_bn: 'স্কাউট শাখার মূলমন্ত্র **“সদা প্রস্তুত”**। কাবদের মূলমন্ত্র “যথাসাধ্য চেষ্টা করা” আর রোভারদের “সেবা”। [মূলমন্ত্র সম্পর্কে পড়ুন](#knowledge?c=motto)',
    a_en: 'The Scout motto is **“Be Prepared”**. Cub Scouts say “Do your best” and Rover Scouts “Service”. [Read about the motto](#knowledge?c=motto)' },
  { id: 'fq04', cat: 'unit', order: 4,
    q_bn: 'GKUI স্কাউট ইউনিট কী?', q_en: 'What is GKUI Scout Unit?',
    a_bn: '**{group}** — {school}-এর স্কাউট গ্রুপ, কোটালীপাড়া, গোপালগঞ্জ। এটি বাংলাদেশ স্কাউটসের কোটালীপাড়া উপজেলা, গোপালগঞ্জ জেলা ও ঢাকা অঞ্চলের অধীনে পরিচালিত হয়। [ইউনিট পরিচিতি](#unit)',
    a_en: '**{group}** is the Scout Group of {school}, Kotalipara, Gopalganj. It works under Bangladesh Scouts — Kotalipara Upazila, Gopalganj District and Dhaka Region. [About the unit](#unit)' },
  { id: 'fq05', cat: 'unit', order: 5,
    q_bn: 'ইউনিটটি কারা পরিচালনা করেন?', q_en: 'Who leads the unit?',
    a_bn: '- **ইউনিট লিডার:** {unitLeader}\n- **সহকারী ইউনিট লিডার:** {asstLeader}\n- **প্রধান শিক্ষক:** {headteacher}\n[আমাদের টিম দেখুন](#team)',
    a_en: '- **Unit Leader:** {unitLeader}\n- **Assistant Unit Leader:** {asstLeader}\n- **Headteacher:** {headteacher}\n[See our team](#team)' },
  { id: 'fq06', cat: 'unit', order: 6,
    q_bn: 'ইউনিটে কতজন সদস্য আছে?', q_en: 'How many members does the unit have?',
    a_bn: 'বর্তমানে **{members} জন** সক্রিয় স্কাউট **{patrolCount}টি** উপদলে কাজ করছে। একটি স্কাউট দলে সাধারণত ১৬ থেকে ৩২ জন সদস্য থাকে। [সদস্যবৃন্দ](#members)',
    a_en: 'At present **{members}** active Scouts work in **{patrolCount}** patrols. A Scout troop usually has 16 to 32 members. [Members](#members)' },
  { id: 'fq07', cat: 'patrols', order: 7,
    q_bn: 'উপদল (প্যাট্রোল) কী?', q_en: 'What is a patrol?',
    a_bn: 'উপদল হলো সাধারণত ৮ জন স্কাউটের একটি ছোট দল, যার নেতৃত্বে থাকে একজন উপদল নেতা (পিএল) এবং তাকে সাহায্য করে সহকারী উপদল নেতা (এপিএল)। ক্যাম্প, খেলা, প্রতিযোগিতা ও সেবা — সব কাজ উপদলভিত্তিক হয়। [উপদল পদ্ধতি](#info?k=stat-patrols)',
    a_en: 'A patrol is a small team of usually 8 Scouts, led by a Patrol Leader (PL) and helped by an Assistant Patrol Leader (APL). Camps, games, competitions and service are all done in patrols. [The patrol system](#info?k=stat-patrols)' },
  { id: 'fq08', cat: 'patrols', order: 8,
    q_bn: 'আমাদের উপদলগুলোর নাম পাখির নামে কেন?', q_en: 'Why are our patrols named after birds?',
    a_bn: '“Scouting for Boys” বইয়ে ব্যাডেন-পাওয়েল লিখেছেন — প্রতিটি উপদলের নাম হবে কোনো প্রাণী বা পাখির নামে, সম্ভব হলে নিজের এলাকার। আমাদের উপদলগুলো হলো: {patrolNames}। [উপদলসমূহ](#patrols)',
    a_en: 'In “Scouting for Boys”, Baden-Powell wrote that each patrol is named after an animal or bird — ideally one found in your own district. Our patrols are: {patrolNames}. [Patrols](#patrols)' },
  { id: 'fq09', cat: 'patrols', order: 9,
    q_bn: 'উপদল নেতা কারা?', q_en: 'Who are the Patrol Leaders?',
    a_bn: '{patrolLeaders}',
    a_en: '{patrolLeaders}' },
  { id: 'fq10', cat: 'learning', order: 10,
    q_bn: 'এই ওয়েবসাইটে কীভাবে স্কাউটিং শিখব?', q_en: 'How can I learn Scouting on this website?',
    a_bn: '“স্কাউটিং শিখুন” লার্নিং হাবে বিষয়ভিত্তিক পাঠ, স্কাউট দক্ষতা, শব্দকোষ ও কুইজ আছে। ক্যাটাগরি বা সার্চ দিয়ে পাঠ খুঁজুন, পড়া শেষ হলে অগ্রগতি দেখাবে। [লার্নিং হাব](#learn) · [কুইজ](#quiz)',
    a_en: 'The “Learn Scouting” hub has lessons by category, Scout skills, a glossary and a quiz. Find lessons by category or search; your progress is shown as you read. [Learning hub](#learn) · [Quiz](#quiz)' },
  { id: 'fq11', cat: 'learning', order: 11,
    q_bn: 'আমার পড়ার অগ্রগতি কোথায় সংরক্ষিত হয়?', q_en: 'Where is my reading progress stored?',
    a_bn: 'শুধু আপনার নিজের ব্রাউজারে (ডিভাইসে)। এর জন্য কোনো নাম, লগইন বা ব্যক্তিগত তথ্য লাগে না এবং কোথাও পাঠানো হয় না। ব্রাউজারের ডাটা মুছলে অগ্রগতিও মুছে যাবে।',
    a_en: 'Only in your own browser (on your device). No name, login or personal data is needed and nothing is sent anywhere. Clearing browser data also clears your progress.' },
  { id: 'fq12', cat: 'learning', order: 12,
    q_bn: 'স্কাউট ব্যাজের ধাপগুলো কী কী?', q_en: 'What are the Scout badge stages?',
    a_bn: 'সদস্য ব্যাজ → স্ট্যান্ডার্ড ব্যাজ → প্রোগ্রেস ব্যাজ → সার্ভিস ব্যাজ → **প্রেসিডেন্ট’স স্কাউট অ্যাওয়ার্ড** (স্কাউটদের সর্বোচ্চ অ্যাওয়ার্ড)। [অগ্রগতির ধাপ](#learn?t=l09)',
    a_en: 'Membership → Standard → Progress → Service Badge → **President’s Scout Award** (the highest award for Scouts). [Progression](#learn?t=l09)' },
  { id: 'fq13', cat: 'activities', order: 13,
    q_bn: 'ইউনিটের কার্যক্রম ও আসন্ন ইভেন্ট কোথায় দেখব?', q_en: 'Where can I see activities and upcoming events?',
    a_bn: '[কার্যক্রম](#activities) পাতায় সব কার্যক্রম, [আসন্ন ইভেন্ট](#events) পাতায় সামনের অনুষ্ঠান এবং [টাইমলাইন](#timeline) পাতায় বছরভিত্তিক ইতিহাস দেখা যাবে। সব তথ্য অ্যাডমিন যাচাই করে যুক্ত করেন।',
    a_en: 'See all activities on the [Activities](#activities) page, coming programmes on [Upcoming Events](#events) and the year-by-year history on the [Timeline](#timeline). All entries are added by the admin.' },
  { id: 'fq14', cat: 'activities', order: 14,
    q_bn: 'আমি কি গ্যালারিতে ছবি পাঠাতে পারি?', q_en: 'Can I send photos for the gallery?',
    a_bn: 'হ্যাঁ। [ছবি পাঠান](#photo) পাতা থেকে বর্ণনাসহ ছবি পাঠান। ছবিটি প্রথমে অ্যাডমিনের কাছে যায়; অনুমোদন পেলে তবেই গ্যালারিতে সবার জন্য প্রকাশিত হয়।',
    a_en: 'Yes. Send a photo with a description from the [Send a photo](#photo) page. It goes to the admin first and is published in the gallery only after approval.' },
  { id: 'fq15', cat: 'contact', order: 15,
    q_bn: 'কীভাবে ইউনিটে যোগ দেব?', q_en: 'How can I join the unit?',
    a_bn: 'ওয়েবসাইটের [যোগ দিন](#join) ফর্ম পূরণ করুন অথবা বিদ্যালয়ে ইউনিট লিডারের সাথে যোগাযোগ করুন। আবেদনের তথ্য শুধু অনুমোদিত অ্যাডমিনরা দেখতে পান।',
    a_en: 'Fill in the [Join Us](#join) form on this website or contact the Unit Leader at school. Application details are visible only to authorised admins.' },
  { id: 'fq16', cat: 'contact', order: 16,
    q_bn: 'ইউনিটের সাথে কীভাবে যোগাযোগ করব?', q_en: 'How do I contact the unit?',
    a_bn: '[যোগাযোগ](#contact) পাতায় ঠিকানা ও যোগাযোগের মাধ্যম দেওয়া আছে। পরামর্শ বা মতামত জানাতে [মতামত](#feedback) ফর্ম ব্যবহার করুন।',
    a_en: 'Address and contact details are on the [Contact](#contact) page. For suggestions use the [Feedback](#feedback) form.' }
];

// ---------- Glossary ----------
export const GLOSS_CATS = [
  { id: 'terms', icon: '⚜️', bn: 'স্কাউট পরিভাষা', en: 'Scout terminology' },
  { id: 'abbr', icon: '🔤', bn: 'সংক্ষিপ্ত রূপ', en: 'Abbreviations' },
  { id: 'skills', icon: '🪢', bn: 'দক্ষতা-সংক্রান্ত', en: 'Skills terminology' },
  { id: 'leadership', icon: '⭐', bn: 'নেতৃত্ব-সংক্রান্ত', en: 'Leadership terminology' }
];
const g = (id, cat, term_bn, term_en, def_bn, def_en, ref = '', abbr = '') => ({ id, cat, term_bn, term_en, abbr, def_bn, def_en, ref });
export const GLOSSARY = [
  // scout terminology
  g('g01', 'terms', 'স্কাউটিং', 'Scouting', 'শিশু-কিশোর ও তরুণদের জন্য স্বেচ্ছাসেবী, অরাজনৈতিক ও শিক্ষামূলক আন্দোলন।', 'A voluntary, non-political educational movement for young people.', 'l01'),
  g('g02', 'terms', 'কাব স্কাউট', 'Cub Scout', '৬ থেকে ১০+ বছর বয়সী শিশুদের শাখা। মূলমন্ত্র: “যথাসাধ্য চেষ্টা করা”।', 'The section for children aged 6 to 10+. Motto: “Do your best”.', 'l01'),
  g('g03', 'terms', 'স্কাউট', 'Scout', 'স্কুল ও মাদ্রাসার ১১ থেকে ১৬+ বছর বয়সী শিক্ষার্থীদের শাখা। মূলমন্ত্র: “সদা প্রস্তুত”।', 'The section for school and madrasa students aged 11 to 16+. Motto: “Be Prepared”.', 'l01'),
  g('g04', 'terms', 'রোভার স্কাউট', 'Rover Scout', '১৭ থেকে ২৫ বছর বয়সী তরুণদের শাখা। মূলমন্ত্র: “সেবা”।', 'The section for young people aged 17 to 25. Motto: “Service”.', 'l01'),
  g('g05', 'terms', 'ক্যাম্পুরি', 'Camporee', 'কাব স্কাউটদের বড় সমাবেশ।', 'A large gathering of Cub Scouts.', 'l01'),
  g('g06', 'terms', 'জাম্বুরি', 'Jamboree', 'স্কাউটদের বড় সমাবেশ — উপজেলা, জেলা, জাতীয় ও আন্তর্জাতিক পর্যায়ে হয়। প্রথম বিশ্ব জাম্বুরি ১৯২০ সালে লন্ডনে।', 'A large gathering of Scouts at upazila, district, national or world level. The first World Jamboree was in London in 1920.', 'l05'),
  g('g07', 'terms', 'মুট', 'Moot', 'রোভার স্কাউটদের বড় সমাবেশ।', 'A large gathering of Rover Scouts.', 'l01'),
  g('g08', 'terms', 'দীক্ষা', 'Investiture', 'যে অনুষ্ঠানে একজন নতুন সদস্য স্কাউট প্রতিজ্ঞা পাঠ করে আনুষ্ঠানিকভাবে স্কাউট হয়।', 'The ceremony at which a new member recites the Scout Promise and formally becomes a Scout.', 'l06'),
  g('g09', 'terms', 'স্কাউট প্রতিজ্ঞা', 'Scout Promise', 'আল্লাহ (সৃষ্টিকর্তা) ও দেশের প্রতি কর্তব্য, সর্বদা অপরকে সাহায্য এবং স্কাউট আইন মেনে চলার অঙ্গীকার।', 'A commitment to duty to God and country, to help others at all times and to obey the Scout Law.', 'l06'),
  g('g10', 'terms', 'স্কাউট আইন', 'Scout Law', 'স্কাউটদের মেনে চলার ৭টি আইন — আত্মমর্যাদা, বন্ধুত্ব, বিনয়, জীবে দয়া, প্রফুল্লতা, মিতব্যয়িতা ও নির্মলতা।', 'The 7 laws Scouts live by — honour, friendship, courtesy, kindness to animals, cheerfulness, thrift and cleanliness.', 'l06'),
  g('g11', 'terms', 'মূলমন্ত্র', 'Motto', 'প্রতিটি শাখার পথনির্দেশক বাণী: কাব — যথাসাধ্য চেষ্টা করা, স্কাউট — সদা প্রস্তুত, রোভার — সেবা।', 'The guiding words of each section: Cubs — Do your best, Scouts — Be Prepared, Rovers — Service.', 'l06'),
  g('g12', 'terms', 'স্কাউট সালাম', 'Scout salute', 'তিন আঙুল তুলে সালাম; তিন আঙুল প্রতিজ্ঞার তিন অংশ, আর বুড়ো আঙুলে কনিষ্ঠ আঙুল চেপে রাখা মানে সবল দুর্বলকে রক্ষা করবে।', 'A three-finger salute: the fingers recall the three parts of the Promise; the thumb over the little finger means the strong protect the weak.', 'l06'),
  g('g13', 'terms', 'ফ্লর-দ্য-লিস', 'Fleur-de-lis', 'লিলি ফুলের মতো নকশা — স্কাউটিংয়ের প্রতীক। মানচিত্র ও কম্পাসে উত্তর দিক বোঝায়।', 'The lily-shaped symbol of Scouting; it marks North on maps and compasses.', 'l07'),
  g('g14', 'terms', 'স্কার্ফ', 'Scarf (necker)', 'সমদ্বিবাহু ত্রিভুজ আকৃতির কাপড়; স্কার্ফ ও সদস্য ব্যাজ দেখে একজন স্কাউটকে চেনা যায়। প্রাথমিক চিকিৎসায় ব্যান্ডেজ হিসেবেও কাজে লাগে।', 'An isosceles-triangle cloth; the scarf and membership badge identify a Scout. It can also serve as a first-aid bandage.', 'l08'),
  g('g15', 'terms', 'প্রতিষ্ঠাতা দিবস', "Founder's Day", '২২ ফেব্রুয়ারি — ব্যাডেন-পাওয়েল ও তাঁর স্ত্রী ওলেভের জন্মদিন।', '22 February — the shared birthday of Baden-Powell and his wife Olave.', 'l03'),
  g('g16', 'terms', 'ব্রাউনসি দ্বীপ', 'Brownsea Island', 'ইংল্যান্ডের যে দ্বীপে ১৯০৭ সালে প্রায় ২০ জন বালককে নিয়ে পরীক্ষামূলক ক্যাম্প হয় — স্কাউটিংয়ের সূচনা।', 'The island in England where an experimental camp with about 20 boys was held in 1907 — the start of Scouting.', 'l02'),
  g('g17', 'terms', 'স্কাউটিং ফর বয়েজ', 'Scouting for Boys', '১৯০৮ সালে প্রকাশিত ব্যাডেন-পাওয়েলের বই, যা পড়ে সারা বিশ্বে স্কাউট আন্দোলন ছড়িয়ে পড়ে।', 'Baden-Powell’s 1908 book that spread the Scout Movement worldwide.', 'l02'),
  g('g18', 'terms', 'চিফ স্কাউট', 'Chief Scout', 'বাংলাদেশ স্কাউটসের প্রধান — মহামান্য রাষ্ট্রপতি।', 'The head of Bangladesh Scouts — the Hon’ble President of Bangladesh.', 'l04'),
  g('g19', 'terms', 'মৌচাক', 'Mouchak', 'গাজীপুরে অবস্থিত জাতীয় স্কাউট প্রশিক্ষণ কেন্দ্র।', 'The National Scout Training Centre in Gazipur.', 'l04'),
  g('g20', 'terms', 'সদস্য ব্যাজ', 'Membership Badge', 'স্কাউট অগ্রগতির প্রথম ধাপ; বাম পকেটের মাঝখানে পরা হয়।', 'The first step of Scout progression, worn in the centre of the left pocket.', 'l09'),
  g('g21', 'terms', 'প্রেসিডেন্ট’স স্কাউট অ্যাওয়ার্ড', "President's Scout Award", 'স্কাউট শাখার সর্বোচ্চ অ্যাওয়ার্ড, প্রদান করেন মহামান্য রাষ্ট্রপতি।', 'The highest award of the Scout section, presented by the Hon’ble President.', 'l09'),
  g('g22', 'terms', 'শাপলা কাব অ্যাওয়ার্ড', 'Shapla Cub Award', 'কাব স্কাউটদের সর্বোচ্চ অ্যাওয়ার্ড।', 'The highest award for Cub Scouts.', 'l09'),
  g('g23', 'terms', 'পারদর্শিতা ব্যাজ', 'Proficiency badge', 'বিভিন্ন নির্দিষ্ট বিষয়ে দক্ষতা অর্জনের স্বীকৃতি হিসেবে দেওয়া ব্যাজ।', 'A badge awarded for skill in a particular subject.', 'l09'),
  g('g24', 'terms', 'নৌ ও এয়ার স্কাউট', 'Sea & Air Scouts', 'বিশেষায়িত স্কাউটিং; নৌ স্কাউটের শার্ট গাঢ় নীল, এয়ার স্কাউটের আকাশি নীল।', 'Specialised Scouting; Sea Scouts wear dark blue shirts, Air Scouts sky-blue.', 'l08'),
  g('g25', 'terms', 'প্রতিদিন একটি ভালো কাজ', 'Good turn', 'প্রতিদিন কারো না কারো উপকার করা — কাজটি ছোট হলেও।', 'Helping someone every day, however small the deed.', 'l10'),
  // abbreviations
  g('g30', 'abbr', 'বি-পি', 'B-P', 'স্কাউটিংয়ের প্রতিষ্ঠাতা লর্ড রবার্ট ব্যাডেন-পাওয়েল (১৮৫৭–১৯৪১)।', 'Lord Robert Baden-Powell (1857–1941), founder of Scouting.', 'l03', 'B-P'),
  g('g31', 'abbr', 'ওয়াজম', 'WOSM', 'World Organization of the Scout Movement — বিশ্ব স্কাউট সংস্থা; বাংলাদেশ ১৯৭৪ সালে এর ১০৫তম সদস্য হয়।', 'World Organization of the Scout Movement; Bangladesh became its 105th member in 1974.', 'l05', 'WOSM'),
  g('g32', 'abbr', 'এনএসও', 'NSO', 'National Scout Organization — জাতীয় স্কাউট সংস্থা; বাংলাদেশে “বাংলাদেশ স্কাউটস”।', 'National Scout Organization — in Bangladesh, “Bangladesh Scouts”.', 'l05', 'NSO'),
  g('g33', 'abbr', 'পিএল', 'PL', 'Patrol Leader — উপদল নেতা; উপদল পরিচালনা করে ও সদস্যদের দেখাশোনা করে।', 'Patrol Leader — runs the patrol and looks after its members.', 's08', 'PL'),
  g('g34', 'abbr', 'এপিএল', 'APL', 'Assistant Patrol Leader — সহকারী উপদল নেতা; উপদল সভার সম্পাদক।', 'Assistant Patrol Leader — helps the PL and is secretary of the patrol council.', 's08', 'APL'),
  g('g35', 'abbr', 'এসপিএল', 'SPL', 'Senior Patrol Leader — উপদল নেতাদের মধ্যে সবচেয়ে অভিজ্ঞ; পিএল কাউন্সিলের সভাপতি।', 'Senior Patrol Leader — the most experienced PL; chairs the Patrol Leaders’ Council.', 's08', 'SPL'),
  g('g36', 'abbr', 'পিএস', 'PS', "President's Scout — প্রেসিডেন্ট’স স্কাউট অ্যাওয়ার্ড প্রাপ্ত স্কাউট।", "President's Scout — a Scout who has received the President's Scout Award.", 'l09', 'PS'),
  g('g37', 'abbr', 'পিআরএস', 'PRS', "President's Rover Scout — রোভারদের সর্বোচ্চ অ্যাওয়ার্ড।", "President's Rover Scout — the highest Rover award.", 'l09', 'PRS'),
  g('g38', 'abbr', 'এএলটি / এলটি', 'ALT / LT', 'Assistant Leader Trainer / Leader Trainer — উড ব্যাজ অর্জনের পর প্রশিক্ষক হওয়ার ধাপ।', 'Assistant Leader Trainer / Leader Trainer — trainer grades after the Wood Badge.', 'l09', 'ALT/LT'),
  g('g39', 'abbr', 'সিপিপি', 'CPP', 'Cyclone Preparedness Programme — উপকূলে ঘূর্ণিঝড় সতর্কসংকেতে পতাকা ওড়ানো স্বেচ্ছাসেবক কর্মসূচি।', 'Cyclone Preparedness Programme — volunteers who raise warning flags on the coast.', 's06', 'CPP'),
  // skills
  g('g50', 'skills', 'রিফ নট', 'Reef (square) knot', 'সমান পুরুত্বের দুটি দড়ি জোড়া দেওয়া ও ব্যান্ডেজ বাঁধার গিঁট; বিশ্ব স্কাউট প্রতীকেও আছে।', 'Joins two ropes of equal thickness and ties bandages; it also appears in the World Scout Emblem.', 's03'),
  g('g51', 'skills', 'শিট বেন্ড', 'Sheet bend', 'ভিন্ন পুরুত্বের দুটি দড়ি জোড়া দেওয়ার গিঁট।', 'Joins two ropes of different thickness.', 's03'),
  g('g52', 'skills', 'বোলাইন', 'Bowline', 'এমন ফাঁস যা পিছলায় না বা শক্ত হয়ে আটকায় না — উদ্ধারকাজে ব্যবহৃত।', 'A loop that does not slip or tighten — used in rescue.', 's03'),
  g('g53', 'skills', 'ক্লোভ হিচ', 'Clove hitch', 'খুঁটিতে দড়ি আটকানোর গিঁট; বেশিরভাগ ল্যাশিং এটি দিয়ে শুরু হয়।', 'Fixes a rope to a pole; most lashings start with it.', 's03'),
  g('g54', 'skills', 'ল্যাশিং', 'Lashing', 'দড়ি দিয়ে খুঁটি জোড়া দেওয়ার কৌশল — স্কয়ার, ডায়াগোনাল ও শিয়ার ল্যাশিং।', 'Joining poles with rope — square, diagonal and shear lashings.', 's03'),
  g('g55', 'skills', 'পাইওনিয়ারিং', 'Pioneering', 'দড়ি ও খুঁটি দিয়ে ক্যাম্প গেট, পতাকাদণ্ড, র‍্যাক ইত্যাদি তৈরি করা।', 'Building camp gates, flagpoles, racks, etc. with rope and poles.', 's03'),
  g('g56', 'skills', 'বিয়ারিং', 'Bearing', 'কম্পাসে ০° থেকে ৩৬০° পর্যন্ত মাপা দিক।', 'A direction measured on a compass from 0° to 360°.', 's04'),
  g('g57', 'skills', 'কন্টুর লাইন', 'Contour line', 'মানচিত্রে সমান উচ্চতার স্থানগুলো যুক্ত করা রেখা; কাছাকাছি রেখা মানে খাড়া ঢাল।', 'A map line joining places of equal height; close lines mean a steep slope.', 's04'),
  g('g58', 'skills', 'লিভ নো ট্রেস', 'Leave No Trace', 'প্রকৃতিতে নিজের চিহ্ন না রেখে ক্যাম্প করার ৭টি নীতি।', 'Seven principles for camping without leaving a trace in nature.', 's01'),
  g('g59', 'skills', 'প্রাথমিক চিকিৎসা', 'First aid', 'ডাক্তার বা হাসপাতালে পৌঁছানোর আগে আহত বা হঠাৎ অসুস্থ ব্যক্তিকে দেওয়া তাৎক্ষণিক সাহায্য।', 'Immediate help given to an injured or suddenly ill person before medical care.', 's02'),
  g('g60', 'skills', 'ড্রপ, কভার, হোল্ড অন', 'Drop, Cover, Hold On', 'ভূমিকম্পের সময় করণীয় — মেঝেতে বসুন, শক্ত টেবিলের নিচে আশ্রয় নিন, ধরে থাকুন।', 'What to do in an earthquake — drop down, take cover under a sturdy table and hold on.', 's06'),
  // leadership
  g('g70', 'leadership', 'উপদল', 'Patrol', 'সাধারণত ৮ জন স্কাউটের ছোট দল — স্কাউটিংয়ের মূল কর্মএকক।', 'A small team of usually 8 Scouts — the basic working unit of Scouting.', 's08'),
  g('g71', 'leadership', 'স্কাউট দল / ইউনিট', 'Troop / Unit', '২ থেকে ৪টি উপদল নিয়ে গঠিত দল — কমপক্ষে ১৬ ও সর্বোচ্চ ৩২ জন সদস্য।', 'A troop of 2 to 4 patrols — at least 16 and at most 32 members.', 's08'),
  g('g72', 'leadership', 'উপদল পদ্ধতি', 'Patrol system', 'ছোট দলে দায়িত্ব ভাগ করে নেতৃত্ব শেখার পদ্ধতি — বি-পির মতে স্কাউট প্রশিক্ষণের অপরিহার্য বৈশিষ্ট্য।', 'Learning leadership by sharing responsibility in small teams — according to B-P, the essential feature of Scout training.', 's08'),
  g('g73', 'leadership', 'উপদল সভা', 'Patrol Council', 'উপদলের সব সদস্যের সভা; সভাপতি পিএল, সম্পাদক এপিএল।', 'A meeting of all patrol members; chaired by the PL with the APL as secretary.', 's08'),
  g('g74', 'leadership', 'পিএল কাউন্সিল', "Patrol Leaders' Council", 'সব উপদল নেতার পরিকল্পনা সভা; সভাপতি সিনিয়র পিএল।', 'The planning meeting of all Patrol Leaders, chaired by the Senior PL.', 's08'),
  g('g75', 'leadership', 'ইউনিট লিডার', 'Unit Leader', 'প্রশিক্ষিত বয়স্ক নেতা যিনি স্কাউট ইউনিট পরিচালনা করেন।', 'The trained adult leader who runs a Scout unit.', 'unit'),
  g('g76', 'leadership', 'উড ব্যাজ', 'Wood Badge', 'বয়স্ক নেতাদের উচ্চতর প্রশিক্ষণ; প্রথম কোর্স ১৯১৯ সালে গিলওয়েল পার্কে।', 'Advanced adult leader training; the first course was held at Gilwell Park in 1919.', 'l02'),
  g('g77', 'leadership', 'স্কাউট পদ্ধতি', 'Scout Method', 'WOSM বর্ণিত ৮টি উপাদান — প্রতিজ্ঞা ও আইন, হাতে-কলমে শেখা, দল পদ্ধতি, প্রতীকী কাঠামো, ব্যক্তিগত অগ্রগতি, প্রকৃতি, বয়স্কদের সহায়তা ও সমাজ সম্পৃক্ততা।', 'The 8 elements described by WOSM — Promise & Law, learning by doing, team system, symbolic framework, personal progression, nature, adult support and community involvement.', 'l10'),
  g('g78', 'leadership', 'হাতে-কলমে শেখা', 'Learning by doing', 'বাস্তব অভিজ্ঞতা ও তার পর্যালোচনার মাধ্যমে শেখা — স্কাউট পদ্ধতির একটি উপাদান।', 'Learning through real experiences and reflection — an element of the Scout Method.', 'l10')
];

// ---------- Quiz (all answers are in the linked lessons) ----------
const q = (id, ref, q_bn, q_en, opts_bn, opts_en, a, x_bn, x_en) => ({ id, ref, q_bn, q_en, opts_bn, opts_en, a, x_bn, x_en });
export const QUIZ = [
  q('q01', 'l02', 'স্কাউট আন্দোলন কোন সালে শুরু হয়?', 'In which year did the Scout Movement begin?', ['১৮৯৯', '১৯০৭', '১৯২০', '১৯৭২'], ['1899', '1907', '1920', '1972'], 1, '১৯০৭ সালে ইংল্যান্ডের ব্রাউনসি দ্বীপে পরীক্ষামূলক ক্যাম্পের মাধ্যমে।', 'With the experimental camp on Brownsea Island, England, in 1907.'),
  q('q02', 'l03', 'স্কাউটিংয়ের প্রতিষ্ঠাতা কে?', 'Who founded Scouting?', ['লর্ড ব্যাডেন-পাওয়েল', 'ওলেভ সেন্ট ক্লেয়ার', 'পিয়ার আলী নাজির', 'জন থার্মান'], ['Lord Baden-Powell', 'Olave St Clair', 'Peare Ali Nazir', 'John Thurman'], 0, 'রবার্ট স্টিফেনসন স্মিথ ব্যাডেন-পাওয়েল — “বি-পি”।', 'Robert Stephenson Smyth Baden-Powell — “B-P”.'),
  q('q03', 'l03', 'প্রতিষ্ঠাতা দিবস কবে পালিত হয়?', "When is Founder's Day celebrated?", ['৮ জানুয়ারি', '২২ ফেব্রুয়ারি', '৯ এপ্রিল', '১ জুন'], ['8 January', '22 February', '9 April', '1 June'], 1, 'বি-পি ও ওলেভের জন্মদিন ২২ ফেব্রুয়ারি।', 'B-P and Olave shared the birthday 22 February.'),
  q('q04', 'l06', 'স্কাউট শাখার মূলমন্ত্র কী?', 'What is the motto of the Scout section?', ['সেবা', 'যথাসাধ্য চেষ্টা করা', 'সদা প্রস্তুত', 'ঐক্য ও শৃঙ্খলা'], ['Service', 'Do your best', 'Be Prepared', 'Unity and discipline'], 2, 'কাব — যথাসাধ্য চেষ্টা করা, স্কাউট — সদা প্রস্তুত, রোভার — সেবা।', 'Cubs — Do your best, Scouts — Be Prepared, Rovers — Service.'),
  q('q05', 'l06', 'স্কাউট আইন কয়টি?', 'How many Scout Laws are there?', ['৫টি', '৭টি', '৯টি', '১০টি'], ['5', '7', '9', '10'], 1, 'বাংলাদেশ স্কাউটসের স্কাউট আইন ৭টি।', 'Bangladesh Scouts has 7 Scout Laws.'),
  q('q06', 'l06', 'স্কাউট সালামে বুড়ো আঙুল দিয়ে কনিষ্ঠ আঙুল চেপে রাখার অর্থ কী?', 'In the Scout salute, what does the thumb over the little finger mean?', ['সবল দুর্বলকে রক্ষা করবে', 'তিনটি প্রতিজ্ঞা', 'বিশ্ব ভ্রাতৃত্ব', 'উত্তর দিক'], ['The strong protect the weak', 'The three promises', 'World brotherhood', 'North'], 0, 'তিন আঙুল প্রতিজ্ঞার তিন অংশ; বুড়ো আঙুল — সবল দুর্বলকে রক্ষা করবে।', 'Three fingers recall the Promise; the thumb means the strong protect the weak.'),
  q('q07', 'l04', '“বাংলাদেশ বয় স্কাউটস সমিতি” কবে গঠিত হয়?', 'When was the “Bangladesh Boy Scouts Association” formed?', ['১৬ ডিসেম্বর ১৯৭১', '৯ এপ্রিল ১৯৭২', '১ জুন ১৯৭৪', '১৮ জুন ১৯৭৮'], ['16 December 1971', '9 April 1972', '1 June 1974', '18 June 1978'], 1, 'প্রথম জাতীয় কাউন্সিল সভায়, ৯ এপ্রিল ১৯৭২।', 'At the first National Council meeting, 9 April 1972.'),
  q('q08', 'l04', 'বিশ্ব স্কাউট সংস্থা (WOSM) বাংলাদেশকে কততম সদস্য হিসেবে স্বীকৃতি দেয়?', 'Bangladesh was recognised by WOSM as its member number…', ['৫০তম', '১০০তম', '১০৫তম', '১৭৬তম'], ['50th', '100th', '105th', '176th'], 2, '১ জুন ১৯৭৪ সালে ১০৫তম সদস্য।', 'The 105th member, on 1 June 1974.'),
  q('q09', 'l04', 'বাংলাদেশ স্কাউটসের চিফ স্কাউট কে?', 'Who is the Chief Scout of Bangladesh Scouts?', ['প্রধানমন্ত্রী', 'শিক্ষামন্ত্রী', 'মহামান্য রাষ্ট্রপতি', 'জাতীয় কমিশনার'], ['The Prime Minister', 'The Education Minister', 'The Hon’ble President', 'The National Commissioner'], 2, 'মহামান্য রাষ্ট্রপতি বাংলাদেশ স্কাউটসের চিফ স্কাউট।', 'The Hon’ble President is the Chief Scout.'),
  q('q10', 'l09', 'স্কাউট শাখার সর্বোচ্চ অ্যাওয়ার্ড কোনটি?', 'What is the highest award of the Scout section?', ['শাপলা কাব অ্যাওয়ার্ড', 'সার্ভিস ব্যাজ', 'প্রেসিডেন্ট’স স্কাউট অ্যাওয়ার্ড', 'উড ব্যাজ'], ['Shapla Cub Award', 'Service Badge', "President's Scout Award", 'Wood Badge'], 2, 'প্রেসিডেন্ট’স স্কাউট অ্যাওয়ার্ড প্রদান করেন মহামান্য রাষ্ট্রপতি।', "The President's Scout Award is presented by the Hon’ble President."),
  q('q11', 'l07', 'ফ্লর-দ্য-লিসের তিনটি পাপড়ি কী নির্দেশ করে?', 'What do the three points of the fleur-de-lis stand for?', ['তিনটি শাখা', 'প্রতিজ্ঞার তিনটি অংশ', 'তিনটি রং', 'তিনজন প্রতিষ্ঠাতা'], ['The three sections', 'The three parts of the Promise', 'Three colours', 'Three founders'], 1, 'তিনটি পাপড়ি স্কাউট প্রতিজ্ঞার তিনটি অংশ।', 'The three points are the three parts of the Scout Promise.'),
  q('q12', 's03', 'সমান পুরুত্বের দুটি দড়ি জোড়া দিতে কোন গিঁট?', 'Which knot joins two ropes of equal thickness?', ['বোলাইন', 'রিফ নট', 'টিম্বার হিচ', 'শিপশ্যাংক'], ['Bowline', 'Reef knot', 'Timber hitch', 'Sheepshank'], 1, 'রিফ (স্কয়ার) নট — ব্যান্ডেজ বাঁধতেও ব্যবহৃত।', 'The reef (square) knot — also used for bandages.'),
  q('q13', 's02', 'বাংলাদেশে জাতীয় জরুরি সেবার নম্বর কত?', 'What is the national emergency number in Bangladesh?', ['৯৯৯', '১০৯০', '৩৩৩', '১০৯'], ['999', '1090', '333', '109'], 0, '৯৯৯ — পুলিশ, ফায়ার সার্ভিস ও অ্যাম্বুলেন্স, বিনামূল্যে।', '999 — police, fire service and ambulance, free of charge.'),
  q('q14', 's02', 'পুড়ে গেলে কমপক্ষে কতক্ষণ ঠান্ডা চলমান পানিতে রাখতে হয়?', 'How long should a burn be cooled under running water at least?', ['২ মিনিট', '৫ মিনিট', '২০ মিনিট', '১ ঘণ্টা'], ['2 minutes', '5 minutes', '20 minutes', '1 hour'], 2, 'কমপক্ষে ২০ মিনিট — বরফ নয়।', 'At least 20 minutes — not ice.'),
  q('q15', 's08', 'একটি উপদলে সাধারণত কতজন স্কাউট থাকে?', 'How many Scouts does a patrol usually have?', ['৪ জন', '৮ জন', '১৬ জন', '৩২ জন'], ['4', '8', '16', '32'], 1, 'সাধারণত ৮ জন; ২–৪টি উপদল মিলে একটি দল।', 'Usually 8; 2–4 patrols make a troop.'),
  q('q16', 'l05', 'বিশ্ব স্কাউট ব্যুরোর সদর দপ্তর কোথায়?', 'Where is the World Scout Bureau headquartered?', ['লন্ডন', 'জেনেভা', 'কুয়ালালামপুর', 'ম্যানিলা'], ['London', 'Geneva', 'Kuala Lumpur', 'Manila'], 2, 'কুয়ালালামপুর, মালয়েশিয়া। এশিয়া-প্যাসিফিক অঞ্চলের অফিস ম্যানিলায়।', 'Kuala Lumpur, Malaysia. The Asia-Pacific regional office is in Manila.'),
  q('q17', 's06', 'ঘূর্ণিঝড়ের “মহাবিপদ সংকেত” কোন নম্বরগুলো?', 'Which signal numbers mean “great danger” for cyclones?', ['১–৪', '৫–৭', '৮–১০', '১১'], ['1–4', '5–7', '8–10', '11'], 2, 'সমুদ্রবন্দরে ৮–১০ নম্বর মহাবিপদ সংকেত।', 'For maritime ports, signals 8–10 mean great danger.'),
  q('q18', 's04', 'কম্পাসে পূর্ব দিক কত ডিগ্রি?', 'On a compass, East is how many degrees?', ['০°', '৯০°', '১৮০°', '২৭০°'], ['0°', '90°', '180°', '270°'], 1, 'উত্তর ০°, পূর্ব ৯০°, দক্ষিণ ১৮০°, পশ্চিম ২৭০°।', 'North 0°, East 90°, South 180°, West 270°.')
];
