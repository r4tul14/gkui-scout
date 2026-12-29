// ============================================================
//  DETAIL PAGES ("বিস্তারিত তথ্য") — opened when a homepage item is clicked.
//  Built-in defaults; the admin can edit/override any of them (same id) in
//  Admin → বিস্তারিত তথ্য / Details. Live data (names, counts) is added by the site.
//  Body format: "## " heading · "- " bullet · "> " highlight · **bold**
// ============================================================
import { SKILLS } from './skills-seed.js';

const B = [
  // ---------------- homepage statistics ----------------
  {
    id: 'stat-members', group: 'unit', order: 1, icon: '🧑‍🤝‍🧑', link: '#members',
    title_bn: 'সক্রিয় সদস্য', title_en: 'Active Members',
    summary_bn: 'আমাদের স্কাউট দলের নিয়মিত সদস্যরা — কারা স্কাউট হতে পারে আর একটি দল কত বড় হয়।',
    summary_en: 'The regular members of our Scout unit — who can be a Scout and how big a unit is.',
    body_bn: `যে স্কাউটরা নিয়মিত সাপ্তাহিক মিটিং, প্রশিক্ষণ ও কার্যক্রমে অংশ নেয়, তারাই দলের সক্রিয় সদস্য।

## কারা স্কাউট শাখার সদস্য হতে পারে
বাংলাদেশ স্কাউটসের তিনটি শাখা আছে — কাব স্কাউট (৬ থেকে ১০+ বছর), স্কাউট (১১ থেকে ১৬+ বছর) এবং রোভার স্কাউট (১৭ থেকে ২৫ বছর)। বিদ্যালয়ের স্কাউট দলে সাধারণত স্কুলের ১১ থেকে ১৬+ বছর বয়সী শিক্ষার্থীরা স্কাউট শাখার সদস্য হয়।

## একটি স্কাউট দল কত বড় হয়
- সর্বনিম্ন **১৬ জন** এবং সর্বোচ্চ **৩২ জন** স্কাউট নিয়ে একটি স্কাউট দল (ইউনিট) গঠিত হয়
- দলটি ২ থেকে ৪টি উপদলে ভাগ থাকে, প্রতিটি উপদলে সাধারণত ৮ জন
- আমাদের দলে ৩২ জন সক্রিয় সদস্য ও ৪টি উপদল — অর্থাৎ পূর্ণাঙ্গ আকারের একটি স্কাউট দল

## সদস্য হওয়ার পর
নতুন সদস্য প্রথমে **সদস্য ব্যাজ**-এর পাঠ শেষ করে স্কাউট প্রতিজ্ঞা গ্রহণ করে। এরপর স্ট্যান্ডার্ড, প্রোগ্রেস ও সার্ভিস ব্যাজ পেরিয়ে সর্বোচ্চ **প্রেসিডেন্ট’স স্কাউট অ্যাওয়ার্ড** অর্জনের সুযোগ থাকে।`,
    body_en: `Scouts who regularly take part in weekly meetings, training and activities are the active members of the unit.

## Who can join the Scout section
Bangladesh Scouts has three sections — Cub Scouts (6 to 10+ years), Scouts (11 to 16+ years) and Rover Scouts (17 to 25 years). In a school Scout unit, students aged about 11 to 16+ join the Scout section.

## How big is a Scout unit
- A Scout unit (troop) has at least **16** and at most **32** Scouts
- It is divided into 2 to 4 patrols, usually 8 Scouts each
- Our unit has 32 active members in 4 patrols — a full-size Scout troop

## After joining
A new member first completes the **Membership Badge** and takes the Scout Promise. Then come the Standard, Progress and Service badges, leading to the highest award, the **President's Scout Award**.`,
    sources: 'https://scoutbd.com/%E0%A6%87%E0%A6%89%E0%A6%A8%E0%A6%BF%E0%A6%9F-%E0%A6%97%E0%A7%8D%E0%A6%B0%E0%A7%81%E0%A6%AA-%E0%A6%89%E0%A6%AA%E0%A6%9C%E0%A7%87%E0%A6%B2%E0%A6%BE-%E0%A6%9C%E0%A7%87%E0%A6%B2%E0%A6%BE/\nhttps://scouts.portal.gov.bd/'
  },
  {
    id: 'stat-patrols', group: 'unit', order: 2, icon: '🚩', link: '#patrols',
    title_bn: 'উপদল (প্যাট্রোল)', title_en: 'Patrols',
    summary_bn: 'দোয়েল, কোয়েল, ময়না ও টিয়া — পাখির নামে আমাদের চারটি উপদল।',
    summary_en: 'Doel, Koel, Moyna and Tia — our four patrols named after birds.',
    body_bn: `উপদল হলো সাধারণত ৮ জন স্কাউটের একটি ছোট দল, যার নেতৃত্বে থাকে একজন উপদল নেতা। স্কাউটিংয়ের সব কাজ — ক্যাম্প, খেলা, প্রতিযোগিতা, সেবা — উপদলভিত্তিকভাবে হয়।

## পাখির নামে কেন
স্কাউটিংয়ের প্রতিষ্ঠাতা ব্যাডেন-পাওয়েল "স্কাউটিং ফর বয়েজ" বইয়ে লিখেছেন:
- প্রতিটি উপদলের নাম হবে একটি প্রাণী বা পাখির নামে — সম্ভব হলে নিজের এলাকার প্রাণী
- প্রত্যেক স্কাউট নিজের উপদলের প্রাণীর ডাক নকল করতে শিখবে; রাতে বা লুকিয়ে থাকার সময় এই ডাকেই সংকেত দেওয়া হবে
- অন্য উপদলের ডাক ব্যবহার করা যাবে না
- উপদল নেতা বাঁশি বাজিয়ে তারপর উপদলের ডাক দিয়ে সদস্যদের ডাকবেন
- স্কাউটরা নিজের উপদলের প্রাণীর মাথা এঁকে স্বাক্ষর বা চিহ্ন হিসেবে ব্যবহার করত

আমাদের চারটি উপদলই বাংলাদেশের পরিচিত পাখির নামে — **দোয়েল** (জাতীয় পাখি), **কোয়েল**, **ময়না** ও **টিয়া**। প্রতিটি উপদলের কার্ডে ক্লিক করলে সেই পাখি সম্পর্কে বিস্তারিত দেখতে পাবেন।`,
    body_en: `A patrol is a small team of usually 8 Scouts led by a Patrol Leader. Everything in Scouting — camps, games, competitions, service — is done in patrols.

## Why bird names
In "Scouting for Boys", Baden-Powell, the founder of Scouting, wrote:
- Each patrol is named after an animal or bird — ideally one found in your own district
- Every Scout learns to imitate the call of the patrol animal, used as a signal at night or when hiding
- No Scout may use the call of another patrol
- The Patrol Leader calls the patrol with a whistle followed by the patrol call
- Scouts drew the head of their patrol animal as a signature or sign

All four of our patrols are named after well-known birds of Bangladesh — **Doel** (the national bird), **Koel**, **Moyna** and **Tia**. Click any patrol card to read about its bird.`,
    sources: 'https://www.gutenberg.org/files/65993/65993-h/65993-h.htm\nhttps://scoutbd.com/general-knowledge/729/'
  },
  {
    id: 'stat-leaders', group: 'unit', order: 3, icon: '👥', link: '#team',
    title_bn: 'স্কাউট লিডার', title_en: 'Scout Leaders',
    summary_bn: 'ইউনিট লিডার ও সহকারী ইউনিট লিডারের দায়িত্ব এবং তাঁদের প্রশিক্ষণ।',
    summary_en: 'The roles of the Unit Leader and Assistant Unit Leader, and how they are trained.',
    body_bn: `স্কাউটিং হলো তরুণদের আন্দোলন, যেখানে প্রাপ্তবয়স্ক লিডাররা পাশে থেকে সহায়তা করেন। এটিই স্কাউট পদ্ধতির একটি উপাদান — **বয়স্কদের সহযোগিতা**।

## ইউনিট লিডারের দায়িত্ব
- সাপ্তাহিক মিটিং, প্রশিক্ষণ ও ক্যাম্পের পরিকল্পনা ও পরিচালনা
- স্কাউটদের ব্যাজ ও অগ্রগতির কাজ তদারকি
- উপদল নেতা পরিষদকে পরামর্শ দেওয়া
- স্কাউটদের নিরাপত্তা নিশ্চিত করা এবং অভিভাবক ও বিদ্যালয়ের সাথে যোগাযোগ রাখা

## সহকারী ইউনিট লিডার
ইউনিট লিডারকে সব কাজে সহায়তা করেন এবং তাঁর অনুপস্থিতিতে দল পরিচালনা করেন।

## লিডারদের প্রশিক্ষণ
বাংলাদেশ স্কাউটসে বয়স্ক নেতারা ধাপে ধাপে প্রশিক্ষণ নেন:
- ওরিয়েন্টেশন কোর্স → বেসিক কোর্স → অ্যাডভান্সড কোর্স → স্কিল কোর্স → **উড ব্যাজ**
- এরপর প্রশিক্ষক হিসেবে এএলটি (সহকারী লিডার ট্রেইনার) ও এলটি (লিডার ট্রেইনার) হওয়া যায়`,
    body_en: `Scouting is a movement of young people, supported by adult leaders. This is one element of the Scout Method — **adult support**.

## The Unit Leader's role
- Plans and runs weekly meetings, training and camps
- Guides Scouts' badge work and progress
- Advises the Patrol Leaders' Council
- Keeps Scouts safe and stays in touch with parents and the school

## Assistant Unit Leader
Helps the Unit Leader in everything and leads the unit in their absence.

## Leader training
In Bangladesh Scouts, adult leaders train step by step:
- Orientation Course → Basic Course → Advanced Course → Skill Course → **Wood Badge**
- After that they can become trainers: ALT (Assistant Leader Trainer) and LT (Leader Trainer)`,
    sources: 'https://scouts.portal.gov.bd/\nhttps://gps.scout.org/handbook/section-methods-looking-further/'
  },
  {
    id: 'school', group: 'school', order: 4, icon: '🏫', link: '#school',
    title_bn: 'আমাদের বিদ্যালয়', title_en: 'Our School',
    summary_bn: 'সরকারি কোটালীপাড়া ইউনিয়ন ইনস্টিটিউশন পাইলট — ১৮৯৮ সালে প্রতিষ্ঠিত।',
    summary_en: 'Govt. Kotalipara Union Institution Pilot — established in 1898.',
    body_bn: `আমাদের স্কাউট দলটি এই বিদ্যালয়ের শিক্ষার্থীদের নিয়ে গঠিত। বিদ্যালয়ের মূল তথ্য ওপরের বক্সে দেওয়া আছে।

## ইআইআইএন (EIIN) কী
EIIN মানে Educational Institution Identification Number — শিক্ষাপ্রতিষ্ঠানের পরিচিতি নম্বর। বাংলাদেশের প্রতিটি শিক্ষাপ্রতিষ্ঠানকে **বাংলাদেশ শিক্ষাতথ্য ও পরিসংখ্যান ব্যুরো (ব্যানবেইস)** এই নম্বর দেয়। শিক্ষা বোর্ডের নিবন্ধন, পরীক্ষা ও সরকারি তথ্যে এই নম্বর ব্যবহৃত হয়।

## অবস্থান
বিদ্যালয়টি গোপালগঞ্জ জেলার কোটালীপাড়া উপজেলায় অবস্থিত। গোপালগঞ্জ জেলা ঢাকা বিভাগের অন্তর্ভুক্ত।

> বিদ্যালয়ের ইতিহাস ও অন্যান্য তথ্য অ্যাডমিন প্যানেল থেকে যোগ করা যাবে।`,
    body_en: `Our Scout unit is made up of students of this school. The key facts are shown in the box above.

## What is EIIN
EIIN stands for Educational Institution Identification Number. Every educational institution in Bangladesh is given this number by the **Bangladesh Bureau of Educational Information and Statistics (BANBEIS)**. It is used for education board registration, examinations and government records.

## Location
The school is in Kotalipara Upazila of Gopalganj District. Gopalganj District is part of Dhaka Division.

> The school's history and other details can be added from the Admin Panel.`,
    sources: 'https://banbeis.gov.bd/\nhttps://gopalganj.gov.bd/\nhttps://kotalipara.gopalganj.gov.bd/'
  },
  {
    id: 'unit', group: 'unit', order: 5, icon: '⚜️', link: '#unit',
    title_bn: 'আমাদের স্কাউট দল', title_en: 'Our Scout Unit',
    summary_bn: 'স্কাউট গ্রুপ কী, কীভাবে চলে এবং বাংলাদেশ স্কাউটসের কাঠামোতে এর অবস্থান।',
    summary_en: 'What a Scout Group is, how it runs, and where it sits in Bangladesh Scouts.',
    body_bn: `বিদ্যালয়ভিত্তিক স্কাউট গ্রুপ হলো বাংলাদেশ স্কাউটসের সবচেয়ে মৌলিক সাংগঠনিক একক। প্রতিষ্ঠানের প্রধান সাধারণত গ্রুপ পরিচালনায় নেতৃত্ব দেন এবং প্রশিক্ষিত ইউনিট লিডাররা স্কাউটদের পরিচালনা করেন।

## বাংলাদেশ স্কাউটসের কাঠামো
- **স্কাউট গ্রুপ / ইউনিট** — বিদ্যালয় বা প্রতিষ্ঠান পর্যায়
- **উপজেলা স্কাউটস** — যেমন কোটালীপাড়া উপজেলা
- **জেলা স্কাউটস** — যেমন গোপালগঞ্জ জেলা
- **আঞ্চলিক স্কাউটস** — দেশে মোট ১৩টি অঞ্চল
- **জাতীয় সদর দফতর** — ঢাকা
- বিশ্ব পর্যায়ে বাংলাদেশ স্কাউটস **বিশ্ব স্কাউট সংস্থা (WOSM)**-এর সদস্য

## একটি স্কাউট দলের সাপ্তাহিক জীবন
- নিয়মিত সাপ্তাহিক মিটিং — প্যারেড, খেলা ও দক্ষতা প্রশিক্ষণ
- ব্যাজ অর্জনের পাঠ
- হাইকিং, ক্যাম্প, সমাবেশ ও সমাজসেবা`,
    body_en: `A school-based Scout Group is the most basic organisational unit of Bangladesh Scouts. The head of the institution usually leads the group, and trained Unit Leaders run the Scouts.

## Structure of Bangladesh Scouts
- **Scout Group / Unit** — school or institution level
- **Upazila Scouts** — e.g. Kotalipara Upazila
- **District Scouts** — e.g. Gopalganj District
- **Regional Scouts** — 13 regions in the country
- **National Headquarters** — Dhaka
- Internationally, Bangladesh Scouts is a member of the **World Organization of the Scout Movement (WOSM)**

## Weekly life of a Scout unit
- Regular weekly meetings — parade, games and skills training
- Badge work
- Hikes, camps, gatherings and community service`,
    sources: 'https://service.scouts.gov.bd/organogram\nhttps://www.scout.org/'
  },
  {
    id: 'spotlight', group: 'unit', order: 6, icon: '👑', link: '#members',
    title_bn: 'স্কাউট অব দ্য মান্থ ও বিশেষ স্কাউট', title_en: 'Scout of the Month & Featured Scouts',
    summary_bn: 'ভালো কাজ, নিয়মানুবর্তিতা ও সেবার জন্য দলের স্কাউটদের স্বীকৃতি।',
    summary_en: 'Recognising Scouts for good deeds, discipline and service.',
    body_bn: `এই অংশে আমাদের দলের সেই স্কাউটদের তুলে ধরা হয়, যাঁরা কোনো মাসে বিশেষ ভালো কাজ, নিয়মানুবর্তিতা, দক্ষতা বা সেবার পরিচয় দিয়েছেন।

## কীভাবে নির্বাচন হয়
নির্বাচন করেন ইউনিট লিডার; প্রতিটি স্বীকৃতির কারণ নামের নিচে লেখা থাকে। অ্যাডমিন প্যানেলের "সম্মাননা" অংশ থেকে এটি হালনাগাদ করা হয়।

## স্বীকৃতি কেন গুরুত্বপূর্ণ
স্কাউট পদ্ধতিতে **ব্যক্তিগত অগ্রগতি** একটি মূল উপাদান। ভালো কাজের স্বীকৃতি স্কাউটদের উৎসাহ দেয় এবং অন্যদের জন্য উদাহরণ তৈরি করে।`,
    body_en: `This section highlights Scouts of our unit who showed outstanding good deeds, discipline, skill or service in a month.

## How they are chosen
The Unit Leader chooses; the reason for each recognition is written under the name. It is updated from the "Honors" section of the Admin Panel.

## Why recognition matters
**Personal progression** is a core element of the Scout Method. Recognising good work encourages Scouts and sets an example for others.`,
    sources: 'https://gps.scout.org/handbook/section-methods-looking-further/'
  },

  // ---------------- patrol birds ----------------
  {
    id: 'bird-doel', group: 'bird', order: 11, icon: '🐦', match: 'দোয়েল|doel|doyel|magpie',
    title_bn: 'দোয়েল — বাংলাদেশের জাতীয় পাখি', title_en: 'Doel — National Bird of Bangladesh',
    summary_bn: 'সাদা-কালো ছোট গায়ক পাখি, উঁচু করে রাখা লেজ আর মিষ্টি শিসের জন্য পরিচিত।',
    summary_en: 'A small black-and-white songbird known for its cocked tail and sweet song.',
    body_bn: `## পরিচিতি
- **বাংলা নাম:** দোয়েল
- **ইংরেজি নাম:** Oriental Magpie-Robin
- **বৈজ্ঞানিক নাম:** *Copsychus saularis*
- **মর্যাদা:** বাংলাদেশের জাতীয় পাখি
- **সংরক্ষণ অবস্থা (IUCN):** ন্যূনতম বিপদগ্রস্ত (Least Concern)

## দেখতে কেমন
- লম্বায় লেজসহ প্রায় ১৯ সেন্টিমিটার; লেজ প্রায়ই খাড়া করে উঁচিয়ে রাখে
- পুরুষ পাখির পিঠ, মাথা ও গলা চকচকে কালো, ডানায় সাদা দাগ আর পেট সাদা
- স্ত্রী পাখির কালো অংশগুলো ধূসর রঙের

## খাবার ও স্বভাব
- প্রধান খাবার পোকামাকড় — তাই কৃষকের বন্ধু
- গ্রাম, শহর, বাগান সবখানে মানুষের কাছাকাছি থাকে
- মিষ্টি ও বৈচিত্র্যময় শিস দেয়, বিশেষ করে প্রজনন মৌসুমে ভোরে

## প্রজনন
- মার্চ থেকে জুলাই পর্যন্ত প্রজনন মৌসুম
- গাছের কোটর বা দেয়ালের ফোকরে বাসা বানায়
- ৪–৫টি হালকা নীলচে-সবুজ ডিম পাড়ে

## সংস্কৃতিতে দোয়েল
বাংলাদেশের টাকার নোটে দোয়েলের ছবি দেখা যায়, আর ঢাকার বিখ্যাত **দোয়েল চত্বর** এই পাখির নামে।

> উপদলের শিক্ষা: দোয়েল ছোট হলেও প্রাণবন্ত ও সাহসী — নিজের এলাকা রক্ষায় সে সদা সজাগ।`,
    body_en: `## Profile
- **Bangla name:** Doel
- **English name:** Oriental Magpie-Robin
- **Scientific name:** *Copsychus saularis*
- **Status:** National bird of Bangladesh
- **IUCN status:** Least Concern

## Appearance
- About 19 cm long including the tail, which it often holds cocked upright
- The male is glossy black on the back, head and throat, with white wing patches and a white belly
- In the female the black parts are grey

## Food and habits
- Feeds mainly on insects — a friend of farmers
- Lives close to people in villages, towns and gardens
- Has a sweet, varied song, especially at dawn in the breeding season

## Breeding
- Breeds from March to July
- Nests in tree holes or wall cavities
- Lays 4–5 pale blue-green eggs

## In culture
The Doel appears on Bangladeshi banknotes, and Dhaka's famous **Doyel Chattar** is named after it.

> Patrol lesson: the Doel is small but lively and brave — always alert to guard its territory.`,
    sources: 'https://en.wikipedia.org/wiki/Oriental_magpie-robin\nhttps://bn.wikipedia.org/wiki/%E0%A6%A6%E0%A7%8B%E0%A6%AF%E0%A6%BC%E0%A7%87%E0%A6%B2'
  },
  {
    id: 'bird-koel', group: 'bird', order: 12, icon: '🐦', match: 'কোয়েল|কোকিল|koel|cuckoo',
    title_bn: 'কোয়েল (কোকিল)', title_en: 'Koel (Asian Koel)',
    summary_bn: 'বসন্তের "কুউ-উ" ডাকের পাখি — যে কাকের বাসায় ডিম পাড়ে।',
    summary_en: 'The bird of the spring "koo-ooo" call — which lays its eggs in crows\' nests.',
    body_bn: `## পরিচিতি
- **বাংলা নাম:** কোয়েল, কোকিল
- **ইংরেজি নাম:** Asian Koel
- **বৈজ্ঞানিক নাম:** *Eudynamys scolopaceus*
- **পরিবার:** কোকিল (Cuculidae)
- **সংরক্ষণ অবস্থা (IUCN):** ন্যূনতম বিপদগ্রস্ত (Least Concern)

## দেখতে কেমন
- লম্বায় প্রায় ৩৯–৪৬ সেন্টিমিটার, লম্বা লেজ
- পুরুষ পাখি চকচকে নীলচে-কালো, চোখ লাল এবং ঠোঁট ফ্যাকাশে সবুজাভ
- স্ত্রী পাখি বাদামি, গায়ে সাদা ফোঁটা ও ডোরা

## ডাক
- পুরুষ পাখির পরিচিত ডাক "কুউ-উ", যা বারবার ক্রমশ উঁচু সুরে ওঠে — বসন্ত ও গ্রীষ্মে বেশি শোনা যায়
- স্ত্রী পাখি তীক্ষ্ণ "কিক-কিক-কিক" শব্দ করে

## অদ্ভুত স্বভাব — অন্যের বাসায় ডিম
কোয়েল নিজে বাসা বানায় না। সে **পাতিকাক** বা **দাঁড়কাকের** বাসায় ডিম পাড়ে, আর কাকই সেই ছানা বড় করে। একে বলে "ব্রুড প্যারাসাইটিজম"। প্রজনন মৌসুম মোটামুটি এপ্রিল থেকে আগস্ট।

## খাবার
বট-পাকুড়সহ নানা ফল প্রধান খাবার; পোকামাকড় ও শুঁয়োপোকাও খায়।

> উপদলের শিক্ষা: কোকিলের ডাক বহুদূর পৌঁছায় — উপদলের সংকেতও হতে হবে স্পষ্ট ও সবার চেনা।`,
    body_en: `## Profile
- **Bangla name:** Koel, Kokil
- **English name:** Asian Koel
- **Scientific name:** *Eudynamys scolopaceus*
- **Family:** Cuckoos (Cuculidae)
- **IUCN status:** Least Concern

## Appearance
- About 39–46 cm long, with a long tail
- The male is glossy bluish-black with red eyes and a pale greenish bill
- The female is brown with white spots and bars

## Call
- The male's famous "koo-ooo" call repeats and rises in pitch — heard most in spring and summer
- The female makes a sharp "kik-kik-kik"

## Odd habit — eggs in others' nests
The Koel builds no nest. It lays its eggs in the nests of **house crows** or **jungle crows**, and the crows raise the chicks. This is called brood parasitism. The breeding season is roughly April to August.

## Food
Mainly fruits such as figs; also insects and caterpillars.

> Patrol lesson: the Koel's call carries far — a patrol signal must be just as clear and known to all.`,
    sources: 'https://en.wikipedia.org/wiki/Asian_koel\nhttps://www.muktobihango.net/2014/04/asian-koel.html'
  },
  {
    id: 'bird-moyna', group: 'bird', order: 13, icon: '🐦', match: 'ময়না|moyna|myna|maina',
    title_bn: 'ময়না (পাহাড়ি ময়না)', title_en: 'Moyna (Common Hill Myna)',
    summary_bn: 'চকচকে কালো পাখি, মাথায় হলুদ চামড়ার ঝালর — মানুষের কথা নকলে অসাধারণ।',
    summary_en: 'A glossy black bird with yellow wattles — a superb mimic of human speech.',
    body_bn: `## পরিচিতি
- **বাংলা নাম:** ময়না, পাহাড়ি ময়না
- **ইংরেজি নাম:** Common Hill Myna
- **বৈজ্ঞানিক নাম:** *Gracula religiosa*
- **পরিবার:** শালিক (Sturnidae)
- **সংরক্ষণ অবস্থা (IUCN):** ন্যূনতম বিপদগ্রস্ত; তবে খাঁচার পাখি হিসেবে অতিরিক্ত ধরার কারণে এটি আন্তর্জাতিক বাণিজ্য নিয়ন্ত্রণ চুক্তি **CITES-এর পরিশিষ্ট II**-এ তালিকাভুক্ত

## দেখতে কেমন
- লম্বায় প্রায় ২৫–২৯ সেন্টিমিটার
- সারা শরীর চকচকে কালো, তাতে বেগুনি-সবুজ আভা
- মাথার পেছনে ও চোখের নিচে উজ্জ্বল হলুদ চামড়ার ঝালর
- ঠোঁট কমলা-হলুদ, পা হলুদ; ওড়ার সময় ডানায় সাদা দাগ দেখা যায়

## কথা বলার দক্ষতা
খাঁচায় পোষা ময়না মানুষের কথা অবিকল নকল করতে পারে — পাখিদের মধ্যে এ ক্ষেত্রে সে অন্যতম সেরা। মজার ব্যাপার, বনে থাকা অবস্থায় ময়না সাধারণত অন্য পাখির ডাক নকল করে না।

## বাসস্থান ও খাবার
- বনের উঁচু গাছের মাথায় থাকে, গাছের কোটরে বাসা বানায়, ২–৩টি ডিম পাড়ে
- ফল, ফুলের মধু ও পোকামাকড় খায়

> উপদলের শিক্ষা: ময়না মনোযোগ দিয়ে শোনে আর নিখুঁতভাবে শেখে — ভালো স্কাউটও তাই করে। বুনো পাখি খাঁচায় নয়, প্রকৃতিতেই সুন্দর।`,
    body_en: `## Profile
- **Bangla name:** Moyna, Pahari Moyna
- **English name:** Common Hill Myna
- **Scientific name:** *Gracula religiosa*
- **Family:** Starlings (Sturnidae)
- **IUCN status:** Least Concern; but because it is heavily trapped for the cage-bird trade, it is listed in **CITES Appendix II**

## Appearance
- About 25–29 cm long
- Glossy black all over with a purple-green sheen
- Bright yellow fleshy wattles on the nape and below the eyes
- Orange-yellow bill, yellow legs; white wing patches show in flight

## Talking ability
A captive Hill Myna can copy human speech with remarkable accuracy — one of the best talking birds. Interestingly, in the wild it does not usually mimic other birds.

## Habitat and food
- Lives in the forest canopy, nests in tree holes and lays 2–3 eggs
- Eats fruit, nectar and insects

> Patrol lesson: the Myna listens carefully and learns exactly — so does a good Scout. Wild birds belong in nature, not in cages.`,
    sources: 'https://en.wikipedia.org/wiki/Common_hill_myna\nhttps://cites.org/eng/app/appendices.php'
  },
  {
    id: 'bird-tia', group: 'bird', order: 14, icon: '🦜', match: 'টিয়া|tia|tiya|parakeet|parrot',
    title_bn: 'টিয়া (সবুজ টিয়া)', title_en: 'Tia (Rose-ringed Parakeet)',
    summary_bn: 'উজ্জ্বল সবুজ, লাল ঠোঁট আর লম্বা লেজের টিয়া — দলে দলে ওড়ে।',
    summary_en: 'Bright green with a red bill and a long tail — flies in noisy flocks.',
    body_bn: `## পরিচিতি
- **বাংলা নাম:** টিয়া, সবুজ টিয়া, মদনা টিয়া
- **ইংরেজি নাম:** Rose-ringed Parakeet
- **বৈজ্ঞানিক নাম:** *Psittacula krameri*
- **পরিবার:** টিয়া-তোতা (Psittaculidae)
- **সংরক্ষণ অবস্থা (IUCN):** ন্যূনতম বিপদগ্রস্ত (Least Concern)

## দেখতে কেমন
- লম্বা সরু লেজসহ প্রায় ৪০ সেন্টিমিটার
- সারা শরীর উজ্জ্বল সবুজ, ঠোঁট লাল ও বাঁকানো
- পুরুষ পাখির গলায় কালো দাগ আর ঘাড়ে গোলাপি-কালো আংটির মতো রেখা; স্ত্রী পাখির এই আংটি থাকে না

## স্বভাব ও খাবার
- দলবদ্ধ পাখি — ঝাঁক বেঁধে তীক্ষ্ণ ডাক দিতে দিতে ওড়ে
- বীজ, শস্যদানা, ফল, ফুলের কুঁড়ি ও মধু খায়
- গাছের কোটরে বাসা বানায়
- এশিয়া ও আফ্রিকার স্থানীয় পাখি; বাংলাদেশে এর একটি উপপ্রজাতি (*borealis*) দেখা যায়

> উপদলের শিক্ষা: টিয়া ঝাঁক বেঁধে চলে, কেউ পিছিয়ে পড়ে না — এটাই উপদলের দলগত শক্তি।`,
    body_en: `## Profile
- **Bangla name:** Tia, Sobuj Tia
- **English name:** Rose-ringed Parakeet
- **Scientific name:** *Psittacula krameri*
- **Family:** Old World parrots (Psittaculidae)
- **IUCN status:** Least Concern

## Appearance
- About 40 cm long including its long, slender tail
- Bright green all over, with a red hooked bill
- The male has a black chin stripe and a pink-and-black neck ring; the female has no ring

## Habits and food
- A social bird — flies in flocks with loud, shrill calls
- Eats seeds, grain, fruit, flower buds and nectar
- Nests in tree holes
- Native to Asia and Africa; the subspecies *borealis* occurs in Bangladesh

> Patrol lesson: parakeets fly together and no one is left behind — that is the team spirit of a patrol.`,
    sources: 'https://en.wikipedia.org/wiki/Rose-ringed_parakeet\nhttps://indianbirds.thedynamicnature.com/'
  },
  // ---------------- badge journey ----------------
  {
    id: 'badge-membership', group: 'badge', order: 1, icon: '🎗️',
    title_bn: 'সদস্য ব্যাজ', title_en: 'Membership Badge',
    summary_bn: 'প্রথম ধাপ — অর্জনের পর প্রতিজ্ঞা নিয়ে আনুষ্ঠানিকভাবে স্কাউট হিসেবে নিবন্ধিত হওয়া যায়।',
    summary_en: 'The first step — after earning it, a recruit takes the Promise and is registered as a Scout.',
    body_bn: `স্কাউট শাখায় যোগ দেওয়ার প্রথম ধাপ সদস্য ব্যাজ। এটি অর্জন করলে একজন নবাগত প্রতিজ্ঞা নেওয়ার যোগ্য হয়।

## কত সময়ে অর্জন করা যায়
- নবাগত সদস্য: সাধারণত **৩ মাসে**
- নবাগতদের জন্য ন্যূনতম **৮টি ট্রুপ মিটিংয়ে** অংশগ্রহণ আবশ্যক
- চাঁদ-তারা অর্জনকারী কাব: **১ মাসে**, ন্যূনতম **৪টি ট্রুপ মিটিংয়ে** অংশগ্রহণ করতে হয়

## যা যা শিখতে হয়
- **স্কাউট প্রতিজ্ঞা, আইন ও মূলমন্ত্র** — অর্থ বুঝে মুখস্থ
- **স্কাউট স্যালুট/সিগন্যাল** ও বাম হাতে হ্যান্ডশেক
- স্কাউট পতাকা ও জাতীয় পতাকা পরিচিতি, জাতীয় সংগীত
- **৩টি স্কাউট গান**
- পোশাকের সঠিক ব্যবহার — স্কার্ফ, নাম ফলক, বেল্ট, দড়ি
- উপদল ও ট্রুপ মিটিংয়ের নিয়ম

> সদস্য ব্যাজ অর্জনের পর ইনভেস্টিচার (প্রতিজ্ঞা গ্রহণের অনুষ্ঠান)-এ প্রতিজ্ঞা নিয়ে স্কার্ফ ও সদস্য ব্যাজ পরে আনুষ্ঠানিক স্কাউট হিসেবে নিবন্ধিত হওয়া যায়।`,
    body_en: `The first step of the Scout section is the Membership Badge. Earning it makes a recruit eligible to take the Scout Promise.

## How long does it take
- New member: usually **3 months**
- New members must attend at least **8 troop meetings**
- A Cub who has earned the Chand-Tara award: **1 month**, attending at least **4 troop meetings**

## What you learn
- The **Scout Promise, Law and Motto** — understood and memorised
- The **Scout salute/sign** and the left-hand handshake
- The Scout flag and national flag; the national anthem
- **3 Scout songs**
- Correct use of the uniform — scarf, name plate, belt, lanyard
- The rules of the patrol and troop meeting

> After earning the Membership Badge, the recruit takes the Promise at an investiture ceremony and is registered as a Scout with the scarf and membership badge.`,
    sources: 'https://scoutbd.com/membership-badge/%E0%A6%B8%E0%A7%8D%E0%A6%95%E0%A6%BE%E0%A6%89%E0%A6%9F-%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A6%A4%E0%A6%BF%E0%A6%9C%E0%A7%8D%E0%A6%9E%E0%A6%BE/\nhttps://www.teachers.gov.bd/blog/details/697719\nhttps://www.teachers.gov.bd/blog/details/829225'
  },

  {
    id: 'badge-standard', group: 'badge', order: 2, icon: '📘',
    title_bn: 'স্ট্যান্ডার্ড ব্যাজ', title_en: 'Standard Badge',
    summary_bn: 'দ্বিতীয় ধাপ — সদস্য ব্যাজের পর সাধারণত ৬–৯ মাসে অর্জন করা যায়।',
    summary_en: 'The second step — usually earned 6–9 months after the Membership Badge.',
    body_bn: `স্ট্যান্ডার্ড ব্যাজ হলো অগ্রগতির দ্বিতীয় ধাপ। সদস্য ব্যাজ অর্জনের পর সাধারণত **৬–৯ মাসে** এটি অর্জন করা যায়।

## মূল শর্ত
- **১২–১৫টি ট্রুপ মিটিংয়ে** অংশগ্রহণ
- **৪টি পারদর্শিতা ব্যাজ** — চেতনা গ্রুপ থেকে আবশ্যিকভাবে ১টি, অন্যান্য গ্রুপ থেকে ৩টি
- **৪টি স্কাউট গান** জানা
- **প্রতিমাসে ১০ টাকা** সঞ্চয়ের অভ্যাস

> পারদর্শিতা ব্যাজ বাছাইয়ের সময় চেতনা গ্রুপ থেকে ১টি ব্যাজ আবশ্যিক — বাকিগুলো নিজের পছন্দমতো বেছে নেওয়া যায়। প্রতিটি ব্যাজের সিলেবাস জানতে ইউনিট লিডারের সাথে কথা বলুন।`,
    body_en: `The Standard Badge is the second step of progression — usually earned **6–9 months** after the Membership Badge.

## Main requirements
- Attendance at **12–15 troop meetings**
- **4 proficiency badges** — at least 1 from the required group, the other 3 from groups of your choice
- Knowing **4 Scout songs**
- A habit of saving **Tk 10 per month**

> When choosing proficiency badges, one badge from the required group is compulsory — the rest may be chosen freely. Ask your Unit Leader for the syllabus of each badge.`,
    sources: 'https://www.teachers.gov.bd/blog/details/829225\nhttps://www.teachers.gov.bd/blog/details/697719'
  },

  {
    id: 'badge-progress', group: 'badge', order: 3, icon: '📗',
    title_bn: 'প্রোগ্রেস ব্যাজ', title_en: 'Progress Badge',
    summary_bn: 'তৃতীয় ধাপ — আগের ধাপের পর সাধারণত ৬–৯ মাসে অর্জন।',
    summary_en: 'The third step — usually earned 6–9 months after the previous one.',
    body_bn: `প্রোগ্রেস ব্যাজ অগ্রগতির তৃতীয় ধাপ। স্ট্যান্ডার্ড ব্যাজের পর সাধারণত **৬–৯ মাসে** অর্জন করা যায়।

## মূল শর্ত
- **১২–১৫টি ট্রুপ মিটিংয়ে** অংশগ্রহণ
- **নতুন ৪টি পারদর্শিতা ব্যাজ** — প্রত্যেক স্তরে চেতনা গ্রুপ থেকে আবশ্যিকভাবে ১টি করে ব্যাজ অর্জন করতে হয়
- **৩টি স্কাউট গান**
- **প্রতিমাসে ১৫ টাকা** সঞ্চয়

> প্রতিটি স্তরে চেতনা গ্রুপ থেকে অন্তত ১টি নতুন ব্যাজ নিতে হয় — এভাবেই স্কাউট ধাপে ধাপে এগিয়ে যায়।`,
    body_en: `The Progress Badge is the third step — usually earned **6–9 months** after the Standard Badge.

## Main requirements
- Attendance at **12–15 troop meetings**
- **4 new proficiency badges** — each stage requires at least one new badge from the compulsory group
- **3 Scout songs**
- A habit of saving **Tk 15 per month**

> Every stage requires at least one new badge from the compulsory group — that is how a Scout moves forward step by step.`,
    sources: 'https://www.teachers.gov.bd/blog/details/829225\nhttps://www.teachers.gov.bd/blog/details/645785'
  },

  {
    id: 'badge-service', group: 'badge', order: 4, icon: '🤝',
    title_bn: 'সার্ভিস ব্যাজ', title_en: 'Service Badge',
    summary_bn: 'চতুর্থ ধাপ — সেবামূলক কার্যক্রমের স্তর; এর পরেই প্রেসিডেন্ট’স স্কাউট।',
    summary_en: 'The fourth step — the level of service; the last before the President\u2019s Scout Award.',
    body_bn: `সার্ভিস ব্যাজ অগ্রগতির চতুর্থ ধাপ। প্রোগ্রেস ব্যাজের পর সাধারণত **৬–৯ মাসে** অর্জন করা যায়। এই ধাপে স্কাউট বিদ্যালয় ও সমাজে সেবামূলক কার্যক্রমে বেশি গুরুত্ব দেয়।

## মূল শর্ত
- **১২–১৫টি ট্রুপ মিটিংয়ে** অংশগ্রহণ
- **নতুন পারদর্শিতা ব্যাজ** অর্জন — প্রেসিডেন্ট’স স্কাউট অ্যাওয়ার্ডের জন্য সর্বমোট **১৬টি** পারদর্শিতা ব্যাজ লাগে
- **২টি স্কাউট গান**
- **প্রতিমাসে ২০ টাকা** সঞ্চয়

> সার্ভিস ধাপ সম্পন্ন করা স্কাউট প্রেসিডেন্ট’স স্কাউট অ্যাওয়ার্ডের প্রার্থী হতে পারে।`,
    body_en: `The Service Badge is the fourth step — usually earned **6–9 months** after the Progress Badge. At this level a Scout gives more weight to service projects in school and the community.

## Main requirements
- Attendance at **12–15 troop meetings**
- Earning **new proficiency badges** — the President\u2019s Scout Award needs **16** proficiency badges in total
- **2 Scout songs**
- A habit of saving **Tk 20 per month**

> A Scout who completes the Service stage becomes eligible to be a candidate for the President\u2019s Scout Award.`,
    sources: 'https://www.teachers.gov.bd/blog/details/829225\nhttps://www.teachers.gov.bd/blog/details/697719'
  },

  {
    id: 'badge-ps', group: 'badge', order: 5, icon: '🏅',
    title_bn: 'প্রেসিডেন্ট’স স্কাউট অ্যাওয়ার্ড', title_en: 'President\u2019s Scout Award',
    summary_bn: 'স্কাউট শাখার সর্বোচ্চ সম্মান — প্রদান করেন মহামান্য রাষ্ট্রপতি।',
    summary_en: 'The highest honour of the Scout section — awarded by the President of Bangladesh.',
    body_bn: `প্রেসিডেন্ট’স স্কাউট অ্যাওয়ার্ড হলো বাংলাদেশ স্কাউটসের স্কাউট শাখার **সর্বোচ্চ অ্যাওয়ার্ড**। এটি প্রদান করেন বাংলাদেশের মহামান্য রাষ্ট্রপতি — বাংলাদেশ স্কাউটসের প্রধান স্কাউট।

## অর্জনের শর্ত
- সর্বমোট **১৬টি পারদর্শিতা ব্যাজ**
- **১টি ডে ক্যাম্প** ও **১টি তিন দিনের ক্যাম্প**-এ অংশগ্রহণ
- **উপজেলা, জেলা সমাবেশ বা জাম্বুরীতে** অংশগ্রহণ
- **২টি স্কাউট গান**
- সদস্য থেকে সার্ভিস ব্যাজ পর্যন্ত সব ধাপ সম্পন্ন করা (আগের ধাপের পর সাধারণত ৪–৬ মাস)

## বাছাই প্রক্রিয়া
প্রার্থীকে ধাপে ধাপে বাছাই করা হয় — **উপজেলা → জেলা → অঞ্চল → জাতীয়** পর্যায়ে যাচাইয়ের পর চূড়ান্ত তালিকা অনুযায়ী রাষ্ট্রপতি পদক প্রদান করেন। ১৯৭৬ সাল থেকে প্রেসিডেন্ট’স স্কাউটদের তালিকা প্রকাশিত হচ্ছে।

> আমাদের ইউনিটে এই অ্যাওয়ার্ড অর্জনকারীদের তালিকা পাওয়ার পর “অর্জন” পাতায় যোগ করা হবে।`,
    body_en: `The President\u2019s Scout Award is the **highest award** of the Scout section of Bangladesh Scouts. It is presented by the President of Bangladesh — the Chief Scout of the country.

## Requirements
- **16 proficiency badges** in total
- Participation in **1 day camp** and **1 camp of three days**
- Participation in an **upazila or district rally or a jamboree**
- **2 Scout songs**
- Completing every stage from Membership to the Service Badge (usually 4–6 months after the previous step)

## Selection
Candidates are selected step by step — verified at the **upazila → district → region → national** levels, and the President presents the awards from the final national list. The list of President’s Scouts has been published since 1976.

> Once we have the list of awardees from our unit, it will be added to the Achievements page.`,
    sources: 'https://scouts.gov.bd/\nhttps://www.teachers.gov.bd/blog/details/829225\nhttps://www.teachers.gov.bd/blog/details/697719'
  }
];

export const INFO = [...B, ...SKILLS];
