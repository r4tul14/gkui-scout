// ============================================================
//  LEARN SCOUTING — default lessons (editable in Admin → Learn Scouting)
//  Facts collected from: Bangladesh Scouts official portal (scouts.gov.bd),
//  Banglapedia, World Organization of the Scout Movement (scout.org),
//  Encyclopaedia Britannica and Wikipedia. Sources are listed per lesson.
//
//  Body format:  "## " heading · "- " bullet · "> " highlight · **bold**
// ============================================================
export const LESSONS = [
  {
    id: 'l01', order: 1, featured: true, icon: '🌍',
    title_bn: 'স্কাউটিং কী?', title_en: 'What is Scouting?',
    summary_bn: 'শিশু-কিশোর ও তরুণদের জন্য একটি স্বেচ্ছাসেবী, অরাজনৈতিক শিক্ষামূলক আন্দোলন।',
    summary_en: 'A voluntary, non-political educational movement for young people.',
    body_bn: `স্কাউটিং হলো শিশু-কিশোর ও তরুণদের জন্য একটি স্বেচ্ছাসেবী, অরাজনৈতিক ও শিক্ষামূলক আন্দোলন। জাতি, ধর্ম, বর্ণ নির্বিশেষে সবার জন্য এটি উন্মুক্ত। প্রতিষ্ঠাতা লর্ড ব্যাডেন-পাওয়েলের নির্ধারিত উদ্দেশ্য, মূলনীতি ও পদ্ধতি অনুসারে এই আন্দোলন পরিচালিত হয়।

## স্কাউটিংয়ের লক্ষ্য
শিশু-কিশোরদের শারীরিক, মানসিক, নৈতিক, বুদ্ধিবৃত্তিক ও সামাজিক গুণাবলির বিকাশ ঘটিয়ে তাদের পরিবার, সমাজ, দেশ তথা বিশ্বের সুনাগরিক হিসেবে গড়ে তোলা।

## স্কাউটরা কী করে?
- হাতে-কলমে কাজ শেখে: তাঁবু খাটানো, গিঁট, প্রাথমিক চিকিৎসা, মানচিত্র ও কম্পাস
- ছোট দলে (উপদলে) কাজ করে নেতৃত্ব ও দলগত কাজ শেখে
- সাপ্তাহিক ক্লাস, ক্যাম্প ও হাইকিংয়ে অংশ নেয়
- সমাজসেবা করে এবং দুর্যোগে মানুষের পাশে দাঁড়ায়
- ব্যাজ অর্জনের মাধ্যমে ধাপে ধাপে এগিয়ে যায়

## বাংলাদেশে স্কাউটিংয়ের তিনটি শাখা
- **কাব স্কাউট:** ৬ থেকে ১০+ বছর বয়সী শিশুরা
- **স্কাউট:** স্কুল ও মাদ্রাসার ১১ থেকে ১৬+ বছর বয়সী কিশোর-কিশোরীরা
- **রোভার স্কাউট:** কলেজ-বিশ্ববিদ্যালয়ের ১৭ থেকে ২৫ বছর বয়সী তরুণ-তরুণীরা

## বড় সমাবেশ
কাবদের জন্য **ক্যাম্পুরি**, স্কাউটদের জন্য **জাম্বুরি** এবং রোভারদের জন্য **মুট** আয়োজন করা হয় — উপজেলা, জেলা, জাতীয় এমনকি আন্তর্জাতিক পর্যায়ে।

> স্কাউটিং মানে শুধু পোশাক পরা নয় — এটি সারাজীবন একজন ভালো মানুষ ও সুনাগরিক হয়ে ওঠার শিক্ষা।`,
    body_en: `Scouting is a voluntary, non-political educational movement for children and young people. It is open to all, without distinction of origin, race or creed, and follows the purpose, principles and method conceived by its founder, Lord Baden-Powell.

## Aim of Scouting
To develop young people physically, mentally, morally, intellectually and socially, so that they become good citizens of their family, society, country and the world.

## What do Scouts do?
- Learn by doing: tent pitching, knots, first aid, map and compass
- Work in small teams (patrols) and learn leadership and teamwork
- Take part in weekly meetings, camps and hikes
- Serve the community and help people during disasters
- Progress step by step by earning badges

## The three sections in Bangladesh
- **Cub Scouts:** children aged 6 to 10+
- **Scouts:** school and madrasa students aged 11 to 16+
- **Rover Scouts:** college and university youth aged 17 to 25

## Big gatherings
**Camporee** for Cubs, **Jamboree** for Scouts and **Moot** for Rovers — held at upazila, district, national and even international level.

> Scouting is not just wearing a uniform — it is a lifelong education in becoming a good person and a good citizen.`,
    sources: 'https://bn.banglapedia.org/index.php?title=বাংলাদেশ_স্কাউটস\nhttps://scouts.portal.gov.bd/site/page/6d702831-08b0-4bc7-8b36-45fe72aa88ac\nhttps://www.scout.org/'
  },

  {
    id: 'l02', order: 2, featured: true, icon: '📜',
    title_bn: 'স্কাউটিংয়ের ইতিহাস', title_en: 'History of Scouting',
    summary_bn: '১৯০৭ সালে ব্রাউনসি দ্বীপের একটি ছোট ক্যাম্প থেকে বিশ্বের সবচেয়ে বড় যুব আন্দোলন।',
    summary_en: 'From a small camp on Brownsea Island in 1907 to the world’s largest youth movement.',
    body_bn: `স্কাউট আন্দোলনের যাত্রা শুরু হয় ১৯০৭ সালে, ইংল্যান্ডে। মাত্র কয়েক বছরের মধ্যে এটি সারা বিশ্বে ছড়িয়ে পড়ে।

## সময়রেখা
- **১৮৯৯:** ব্যাডেন-পাওয়েল সেনাদের জন্য “Aids to Scouting” বই লেখেন। পরে দেখা যায়, শিক্ষক ও যুব সংগঠকরাও ছেলেদের প্রশিক্ষণে বইটি ব্যবহার করছেন।
- **১৯০৭:** ইংল্যান্ডের ব্রাউনসি দ্বীপে বিভিন্ন সামাজিক পটভূমির প্রায় ২০ জন ছেলেকে নিয়ে একটি পরীক্ষামূলক ক্যাম্প হয়। ছেলেদের উপদলে ভাগ করা হয়েছিল। এই ক্যাম্পকেই স্কাউটিংয়ের সূচনা ধরা হয়।
- **১৯০৮:** “Scouting for Boys” বইটি কয়েক কিস্তিতে প্রকাশিত হয়। পাঠকরা নিজেরাই উপদল গড়তে শুরু করে, আর আন্দোলন দ্রুত ছড়িয়ে পড়ে।
- **১৯১০:** মেয়েদের জন্য গার্ল গাইড আন্দোলন শুরু হয়।
- **১৯১৬:** ১১ বছরের কম বয়সী ছেলেদের জন্য উলফ কাব (কাব স্কাউট) শাখা চালু হয়।
- **১৯১৯:** গিলওয়েল পার্কে প্রথম উড ব্যাজ (বয়স্ক নেতাদের প্রশিক্ষণ) কোর্স হয়।
- **১৯২০:** লন্ডনের অলিম্পিয়ায় প্রথম বিশ্ব স্কাউট জাম্বুরিতে ব্যাডেন-পাওয়েলকে “বিশ্ব প্রধান স্কাউট” (Chief Scout of the World) ঘোষণা করা হয়।
- **১৯২২:** ৩২টি দেশে স্কাউটের সংখ্যা ১০ লাখ ছাড়িয়ে যায়।
- **১৯৩৯:** বিশ্বে স্কাউটের সংখ্যা ৩৩ লাখ ছাড়িয়ে যায়।

> আজ প্রায় সব দেশে স্কাউটিং আছে — এটি বিশ্বের সবচেয়ে বড় শিক্ষামূলক যুব আন্দোলন।`,
    body_en: `The Scout Movement began in 1907 in England and spread across the world within a few years.

## Timeline
- **1899:** Baden-Powell wrote “Aids to Scouting”, a manual for soldiers. Teachers and youth workers soon began using it to train boys.
- **1907:** An experimental camp was held on Brownsea Island, England, with about 20 boys from different social backgrounds, organised into patrols. This camp is seen as the beginning of Scouting.
- **1908:** “Scouting for Boys” was published in instalments. Readers formed their own patrols and the movement spread rapidly.
- **1910:** The Girl Guide movement for girls began.
- **1916:** Wolf Cubs (Cub Scouts) started for boys under 11.
- **1919:** The first Wood Badge course (adult leader training) was held at Gilwell Park.
- **1920:** At the first World Scout Jamboree at Olympia, London, Baden-Powell was acclaimed Chief Scout of the World.
- **1922:** More than one million Scouts in 32 countries.
- **1939:** More than 3.3 million Scouts worldwide.

> Today Scouting exists in almost every country — it is the world’s largest educational youth movement.`,
    sources: 'https://www.britannica.com/biography/Robert-Stephenson-Smyth-Baden-Powell-1st-Baron-Baden-Powell\nhttps://en.wikipedia.org/wiki/Robert_Baden-Powell,_1st_Baron_Baden-Powell\nhttps://www.scout.org/'
  },

  {
    id: 'l03', order: 3, featured: true, icon: '🎖️',
    title_bn: 'স্কাউটিংয়ের প্রতিষ্ঠাতা – লর্ড ব্যাডেন-পাওয়েল', title_en: 'Founder of Scouting – Lord Baden-Powell',
    summary_bn: 'একজন সেনা কর্মকর্তা, লেখক ও চিত্রশিল্পী, যিনি বিশ্বজুড়ে স্কাউট আন্দোলনের জন্ম দেন।',
    summary_en: 'An army officer, writer and artist who gave the world the Scout Movement.',
    body_bn: `রবার্ট স্টিফেনসন স্মিথ ব্যাডেন-পাওয়েল — সংক্ষেপে **বি-পি** — বিশ্ব স্কাউট আন্দোলনের প্রতিষ্ঠাতা।

## এক নজরে
- **জন্ম:** ২২ ফেব্রুয়ারি ১৮৫৭, প্যাডিংটন, লন্ডন (ইংল্যান্ড)
- **মৃত্যু:** ৮ জানুয়ারি ১৯৪১, নায়েরি, কেনিয়া (৮৩ বছর বয়সে)
- **পেশা:** ব্রিটিশ সেনাবাহিনীর লেফটেন্যান্ট জেনারেল, লেখক ও চিত্রশিল্পী
- **উপাধি:** ১৯২৯ সালে “ব্যারন ব্যাডেন-পাওয়েল অব গিলওয়েল”

## শৈশব
তাঁর বাবা রেভারেন্ড ব্যাডেন পাওয়েল ছিলেন অক্সফোর্ড বিশ্ববিদ্যালয়ের জ্যামিতির অধ্যাপক। বি-পির বয়স যখন মাত্র তিন বছর, তখন বাবা মারা যান। মা হেনরিয়েটা গ্রেস স্মিথ তাঁকে বড় করেন।

## সেনাজীবন ও মাফেকিং
তিনি ভারত ও আফ্রিকায় সেনাবাহিনীতে দায়িত্ব পালন করেন। দক্ষিণ আফ্রিকার যুদ্ধে (১৮৯৯–১৯০২) **২১৭ দিন ধরে মাফেকিং শহর রক্ষা** করে তিনি ব্রিটেনে জাতীয় বীর হয়ে ওঠেন।

## স্কাউটিংয়ের জন্ম
- ১৯০৭: ব্রাউনসি দ্বীপে পরীক্ষামূলক ক্যাম্প
- ১৯০৮: “Scouting for Boys” প্রকাশ
- ১৯১০: মেয়েদের জন্য গার্ল গাইড আন্দোলনের সহ-প্রতিষ্ঠা
- ১৯১২: ওলেভ সেন্ট ক্লেয়ার সোমসকে বিয়ে করেন
- ১৯২০: “বিশ্ব প্রধান স্কাউট” হিসেবে ঘোষিত

## শেষ জীবন
শেষ জীবনে তিনি কেনিয়ায় চলে যান এবং সেখানেই মারা যান। নায়েরিতে তাঁর কবরের ফলকে স্কাউটদের ট্রেইল সাইন “ঘরে ফিরে গেছি” (একটি বৃত্তের মাঝে বিন্দু) খোদাই করা আছে। তিনি ৩০টির বেশি বই লিখেছেন।

## প্রতিষ্ঠাতা দিবস
বি-পি ও তাঁর স্ত্রী ওলেভের জন্মদিন একই দিনে — **২২ ফেব্রুয়ারি**। স্কাউটরা দিনটি **প্রতিষ্ঠাতা দিবস** (Founder’s Day) হিসেবে পালন করে।

> “এই পৃথিবীকে যেমন পেয়েছ, তার চেয়ে একটু ভালো রেখে যাওয়ার চেষ্টা করো।” — স্কাউটদের উদ্দেশে বি-পির শেষ বার্তা থেকে`,
    body_en: `Robert Stephenson Smyth Baden-Powell — known as **B-P** — was the founder of the world Scout Movement.

## At a glance
- **Born:** 22 February 1857, Paddington, London (England)
- **Died:** 8 January 1941, Nyeri, Kenya (aged 83)
- **Known as:** Lieutenant-General in the British Army, writer and artist
- **Title:** “Baron Baden-Powell of Gilwell” in 1929

## Childhood
His father, Reverend Baden Powell, was a professor of geometry at Oxford University. He died when B-P was only three, and his mother, Henrietta Grace Smyth, raised him.

## Army life and Mafeking
He served with the army in India and Africa. During the South African War (1899–1902) his **217-day defence of Mafeking** made him a national hero in Britain.

## The birth of Scouting
- 1907: experimental camp on Brownsea Island
- 1908: “Scouting for Boys” published
- 1910: co-founded the Girl Guides for girls
- 1912: married Olave St Clair Soames
- 1920: acclaimed Chief Scout of the World

## Later life
In his last years he moved to Kenya, where he died. His grave at Nyeri bears the Scout trail sign for “gone home” (a circle with a dot in the centre). He wrote more than 30 books.

## Founder’s Day
B-P and his wife Olave shared the same birthday — **22 February**. Scouts celebrate it as **Founder’s Day**.

> “Try and leave this world a little better than you found it.” — from B-P’s last message to Scouts`,
    sources: 'https://www.britannica.com/biography/Robert-Stephenson-Smyth-Baden-Powell-1st-Baron-Baden-Powell\nhttps://en.wikipedia.org/wiki/Robert_Baden-Powell,_1st_Baron_Baden-Powell'
  },

  {
    id: 'l04', order: 4, featured: true, icon: '🇧🇩',
    title_bn: 'বাংলাদেশ স্কাউটসের ইতিহাস', title_en: 'History of Bangladesh Scouts',
    summary_bn: '১৯৭২ সালে যাত্রা শুরু, ১৯৭৪ সালে বিশ্ব স্কাউট সংস্থার ১০৫তম সদস্য।',
    summary_en: 'Formed in 1972, the 105th member of the World Scout Organization in 1974.',
    body_bn: `বাংলাদেশ স্কাউটস হলো বাংলাদেশের জাতীয় স্কাউট সংগঠন।

## স্বাধীনতার আগে
ব্রিটিশ আমলে এ অঞ্চলে স্কাউটিং চলত ব্রিটিশ ভারতের স্কাউট সংগঠনের অংশ হিসেবে, আর ১৯৪৭ থেকে ১৯৭১ সাল পর্যন্ত পাকিস্তান বয় স্কাউটস অ্যাসোসিয়েশনের অংশ হিসেবে।

## মুক্তিযুদ্ধে স্কাউট
১৯৭১ সালের এপ্রিলে মুক্তিযুদ্ধের সময় স্কাউটরা স্বেচ্ছাসেবক হিসেবে বাংলাদেশ সেনাবাহিনীর ফিল্ড পোস্ট অফিস থেকে চিঠিপত্র ভারতের নিকটবর্তী ডাকঘরে পৌঁছে দেওয়ার কাজ করে।

## সময়রেখা
- **৮–৯ এপ্রিল ১৯৭২:** প্রথম জাতীয় কাউন্সিল সভা। ৯ এপ্রিল “বাংলাদেশ বয় স্কাউট সমিতি” গঠিত হয়। পিয়ার আলী নাজির প্রথম জাতীয় কমিশনার নির্বাচিত হন।
- **১১ সেপ্টেম্বর ১৯৭২:** রাষ্ট্রপতির আদেশ নং ১১১ দ্বারা সরকার সংগঠনটিকে অনুমোদন দেয়।
- **১ জুন ১৯৭৪:** বিশ্ব স্কাউট সংস্থা (WOSM) বাংলাদেশকে **১০৫তম সদস্য** হিসেবে স্বীকৃতি দেয়।
- **১৮ জুন ১৯৭৮:** পঞ্চম জাতীয় কাউন্সিল সভায় নাম বদলে রাখা হয় **“বাংলাদেশ স্কাউটস”**।
- **১৯৯৪:** মেয়েদের স্কাউটিংয়ে অন্তর্ভুক্ত করার সিদ্ধান্ত হয় (গার্ল-ইন-স্কাউটিং)।

## আজকের বাংলাদেশ স্কাউটস
- **চিফ স্কাউট:** মহামান্য রাষ্ট্রপতি
- **জাতীয় সদর দফতর:** স্কাউট ভবন, কাকরাইল, ঢাকা
- **জাতীয় স্কাউট প্রশিক্ষণ কেন্দ্র:** মৌচাক (গাজীপুর), দেবীগঞ্জ (পঞ্চগড়) ও সিরাজগঞ্জ
- **অঞ্চল:** ১৩টি — ঢাকা, চট্টগ্রাম, রাজশাহী, খুলনা, বরিশাল, সিলেট, কুমিল্লা, দিনাজপুর, ময়মনসিংহ, রোভার, রেলওয়ে, নৌ ও এয়ার
- **সদস্য:** ২০২১ সালের হিসাবে ২২ লাখের বেশি
- **সর্বোচ্চ অ্যাওয়ার্ড:** শাপলা কাব, প্রেসিডেন্ট’স স্কাউট ও প্রেসিডেন্ট’স রোভার স্কাউট অ্যাওয়ার্ড

> বন্যা, ঘূর্ণিঝড়সহ নানা দুর্যোগে উদ্ধার ও ত্রাণ কাজে, এবং কৃষি, স্বাস্থ্য ও সমাজ উন্নয়নে বাংলাদেশের স্কাউটরা কাজ করে আসছে।`,
    body_en: `Bangladesh Scouts is the national Scout organization of Bangladesh.

## Before independence
In the British period, Scouting in this region was part of the Scout organization of British India, and from 1947 to 1971 part of the Pakistan Boy Scouts Association.

## Scouts in the Liberation War
In April 1971, during the Liberation War, Scouts volunteered to carry mail from Bangladesh Army field post offices to the nearest post offices in India.

## Timeline
- **8–9 April 1972:** First National Council meeting. On 9 April the “Bangladesh Boy Scouts Association” was formed. Peare Ali Nazir was elected the first National Commissioner.
- **11 September 1972:** The Government approved the association by President’s Order No. 111.
- **1 June 1974:** The World Organization of the Scout Movement (WOSM) recognised Bangladesh as its **105th member**.
- **18 June 1978:** At the 5th National Council the name was changed to **“Bangladesh Scouts”**.
- **1994:** Girls were included in Scouting (Girl-in-Scouting).

## Bangladesh Scouts today
- **Chief Scout:** the Hon’ble President of Bangladesh
- **National Headquarters:** Scout Bhaban, Kakrail, Dhaka
- **National Scout Training Centres:** Mouchak (Gazipur), Debiganj (Panchagarh) and Sirajganj
- **Regions:** 13 — Dhaka, Chattogram, Rajshahi, Khulna, Barishal, Sylhet, Cumilla, Dinajpur, Mymensingh, Rover, Railway, Sea and Air
- **Members:** more than 2.2 million (2021)
- **Highest awards:** Shapla Cub, President’s Scout and President’s Rover Scout Award

> Scouts in Bangladesh help with rescue and relief during floods, cyclones and other disasters, and work in agriculture, health and community development.`,
    sources: 'https://scouts.portal.gov.bd/site/page/6d702831-08b0-4bc7-8b36-45fe72aa88ac\nhttps://en.wikipedia.org/wiki/Bangladesh_Scouts\nhttps://bn.banglapedia.org/index.php?title=বাংলাদেশ_স্কাউটস\nhttps://scouts.gov.bd/'
  },

  {
    id: 'l05', order: 5, featured: true, icon: '🌐',
    title_bn: 'বিশ্বজুড়ে স্কাউট আন্দোলন', title_en: 'Scout Movement Worldwide',
    summary_bn: '১৭৬টি জাতীয় স্কাউট সংগঠন, ৬ কোটির বেশি স্কাউট ও স্বেচ্ছাসেবক।',
    summary_en: '176 National Scout Organizations and more than 60 million Scouts and volunteers.',
    body_bn: `বিশ্ব স্কাউট আন্দোলন সমন্বয় করে **বিশ্ব স্কাউট সংস্থা** — World Organization of the Scout Movement (WOSM)।

## এক নজরে
- **৬ কোটির বেশি** স্কাউট ও স্বেচ্ছাসেবক
- **১৭৬টি** জাতীয় স্কাউট সংগঠন (বাংলাদেশ স্কাউটস এর একটি)
- **২৭০ কোটি ঘণ্টার বেশি** সমাজসেবা
- **১ কোটি ৬০ লাখের বেশি** সেবা প্রকল্প

## WOSM-এর গঠন
- **বিশ্ব স্কাউট কনফারেন্স:** সর্বোচ্চ সভা, প্রতি তিন বছর পর পর বসে
- **বিশ্ব স্কাউট কমিটি:** নির্বাহী কমিটি
- **বিশ্ব স্কাউট ব্যুরো:** সচিবালয়, প্রধান কার্যালয় মালয়েশিয়ার কুয়ালালামপুরে

## অঞ্চলভিত্তিক কার্যালয়
- আফ্রিকা অঞ্চল — নাইরোবি, কেনিয়া
- আরব অঞ্চল — কায়রো, মিশর
- **এশিয়া-প্যাসিফিক অঞ্চল — ম্যানিলা, ফিলিপাইন** (বাংলাদেশ এই অঞ্চলে)
- ইউরোপ অঞ্চল — ব্রাসেলস, বেলজিয়াম
- ইন্টারআমেরিকা অঞ্চল — পানামা সিটি, পানামা

সদস্যসংখ্যার দিক থেকে এশিয়া-প্যাসিফিক সবচেয়ে বড় স্কাউট অঞ্চল — এখানে ৩ কোটি ৭০ লাখের বেশি তরুণ নিবন্ধিত।

## WOSM-এর লক্ষ্য
স্কাউট প্রতিজ্ঞা ও আইনভিত্তিক মূল্যবোধের মাধ্যমে তরুণদের শিক্ষায় অবদান রাখা, যাতে এমন এক উন্নত বিশ্ব গড়ে ওঠে যেখানে মানুষ ব্যক্তি হিসেবে আত্মপ্রতিষ্ঠিত হয় এবং সমাজে গঠনমূলক ভূমিকা রাখে।

## বিশ্ব স্কাউট জাম্বুরি
সারা বিশ্বের স্কাউটরা এক জায়গায় ক্যাম্প করে। প্রথম বিশ্ব জাম্বুরি হয় ১৯২০ সালে লন্ডনে। এখন সাধারণত প্রতি চার বছর পর পর এটি অনুষ্ঠিত হয়।

> পৃথিবীর যেকোনো দেশে গেলেই একজন স্কাউট আরেকজন স্কাউটকে বন্ধু হিসেবে পায় — এটাই বিশ্ব স্কাউট ভ্রাতৃত্ব।`,
    body_en: `The world Scout Movement is coordinated by the **World Organization of the Scout Movement (WOSM)**.

## At a glance
- **60 million+** Scouts and volunteers
- **176** National Scout Organizations (Bangladesh Scouts is one of them)
- **2.7 billion+** hours of community service
- **16 million+** service projects and actions

## Structure of WOSM
- **World Scout Conference:** the supreme body, meets every three years
- **World Scout Committee:** the executive body
- **World Scout Bureau:** the secretariat, headquartered in Kuala Lumpur, Malaysia

## Regional offices
- Africa Region — Nairobi, Kenya
- Arab Region — Cairo, Egypt
- **Asia-Pacific Region — Manila, Philippines** (Bangladesh is in this region)
- European Region — Brussels, Belgium
- Interamerica Region — Panama City, Panama

Asia-Pacific is the largest Scout region by membership, with more than 37 million young people registered.

## Mission of WOSM
To contribute to the education of young people through a value system based on the Scout Promise and Law, to help build a better world where people are self-fulfilled as individuals and play a constructive role in society.

## World Scout Jamboree
Scouts from all over the world camp together. The first World Jamboree was held in London in 1920; it is now usually held every four years.

> In any country of the world, a Scout finds a friend in another Scout — that is the world brotherhood of Scouting.`,
    sources: 'https://www.scout.org/\nhttps://ukrscout.org/en/world-scouting\nhttps://en.wikipedia.org/wiki/World_Organization_of_the_Scout_Movement'
  },

  {
    id: 'l06', order: 6, featured: true, icon: '🤞',
    title_bn: 'স্কাউট মূলমন্ত্র, প্রতিজ্ঞা ও আইন', title_en: 'Scout Motto, Promise & Law',
    summary_bn: 'সদা প্রস্তুত — প্রতিজ্ঞা ও ৭টি স্কাউট আইনই স্কাউট আন্দোলনের মূলভিত্তি।',
    summary_en: 'Be Prepared — the Promise and the 7 Scout Laws are the foundation of Scouting.',
    body_bn: `স্কাউট প্রতিজ্ঞা ও আইন স্কাউট আন্দোলনের মূলভিত্তি। দীক্ষা গ্রহণের সময় প্রত্যেক স্কাউট প্রতিজ্ঞা পাঠ করে।

## মূলমন্ত্র (মটো)
- **কাব স্কাউট:** যথাসাধ্য চেষ্টা করা
- **স্কাউট:** সদা প্রস্তুত
- **রোভার স্কাউট:** সেবা

তিনটি মিলিয়ে বলা হয়: “সেবার জন্য সদা প্রস্তুত থাকতে যথাসাধ্য চেষ্টা করা।”

## স্কাউট প্রতিজ্ঞা (স্কাউট, রোভার ও বয়স্ক নেতা)
আমি আমার আত্মমর্যাদার উপর নির্ভর করে প্রতিজ্ঞা করছি যে —
- আল্লাহ ও আমার দেশের প্রতি কর্তব্য পালন করতে
- সর্বদা অপরকে সাহায্য করতে
- স্কাউট আইন মেনে চলতে
আমি আমার যথাসাধ্য চেষ্টা করব।

> “আল্লাহ”-এর পরিবর্তে প্রত্যেকে নিজ নিজ ধর্ম অনুযায়ী সৃষ্টিকর্তার নাম বলবে।

## স্কাউট আইন (৭টি)
- ১. স্কাউট আত্মমর্যাদায় বিশ্বাসী
- ২. স্কাউট সকলের বন্ধু
- ৩. স্কাউট বিনয়ী ও অনুগত
- ৪. স্কাউট জীবের প্রতি সদয়
- ৫. স্কাউট সদা প্রফুল্ল
- ৬. স্কাউট মিতব্যয়ী
- ৭. স্কাউট চিন্তা, কথা ও কাজে নির্মল

## কাব স্কাউট প্রতিজ্ঞা
আমি প্রতিজ্ঞা করছি যে — আল্লাহ ও আমার দেশের প্রতি কর্তব্য পালন করতে, প্রতিদিন কারো না কারো উপকার করতে, কাব স্কাউট আইন মেনে চলতে আমি আমার যথাসাধ্য চেষ্টা করব।

## কাব স্কাউট আইন
- ১. বড়দের কথা মেনে চলা
- ২. নিজেদের খেয়ালে কিছু না করা

## স্কাউট সালাম
তিন আঙুল তুলে সালাম দেওয়া হয়। তিনটি আঙুল প্রতিজ্ঞার তিনটি অংশ মনে করিয়ে দেয়, আর বুড়ো আঙুল দিয়ে কনিষ্ঠ আঙুল চেপে রাখার অর্থ — সবলরা দুর্বলকে রক্ষা করবে।`,
    body_en: `The Scout Promise and Law are the foundation of the Scout Movement. Every Scout recites the Promise at investiture.

## Motto
- **Cub Scouts:** Do your best
- **Scouts:** Be Prepared
- **Rover Scouts:** Service

Together: “Do your best to be always prepared for service.”

## Scout Promise (Scouts, Rovers and adult leaders)
On my honour, I promise that —
- I will do my duty to Allah (God) and my country
- I will help other people at all times
- I will obey the Scout Law
I will do my best.

> Instead of “Allah”, each person names the Creator according to their own religion.

## Scout Law (7 laws)
- 1. A Scout’s honour is to be trusted
- 2. A Scout is a friend to all
- 3. A Scout is courteous and obedient
- 4. A Scout is kind to animals (all living beings)
- 5. A Scout is cheerful at all times
- 6. A Scout is thrifty
- 7. A Scout is clean in thought, word and deed

## Cub Scout Promise
I promise that I will do my best — to do my duty to Allah and my country, to help someone every day, and to obey the Cub Scout Law.

## Cub Scout Law
- 1. A Cub obeys elders
- 2. A Cub does not give in to himself (does nothing on a whim)

## The Scout salute
Scouts salute with three fingers raised. The three fingers recall the three parts of the Promise, and the thumb holding down the little finger means the strong protect the weak.`,
    sources: 'https://bn.wikipedia.org/wiki/বাংলাদেশ_স্কাউটস\nhttps://www.teachers.gov.bd/blog/details/684912\nhttp://polytechnic.jessore.gov.bd/site/page/cb365521-b29d-4bf8-9950-8aa3c3a1edab\nhttps://bn.banglapedia.org/index.php?title=বাংলাদেশ_স্কাউটস'
  },

  {
    id: 'l07', order: 7, featured: true, icon: '⚜️',
    title_bn: 'স্কাউট প্রতীক ও লোগোর অর্থ', title_en: 'Scout Symbol & Emblem Explained',
    summary_bn: 'ফ্লর-দ্য-লিস, দুটি তারা আর রিফ নট — প্রতিটি অংশের আছে আলাদা অর্থ।',
    summary_en: 'The fleur-de-lis, two stars and the reef knot — every part has a meaning.',
    body_bn: `স্কাউটিংয়ের প্রতীক হলো **ফ্লর-দ্য-লিস** (Fleur-de-lis), অর্থাৎ লিলি ফুলের মতো একটি নকশা।

## কেন ফ্লর-দ্য-লিস?
মানচিত্র ও কম্পাসে “উত্তর দিক” বোঝাতে এই চিহ্ন ব্যবহার করা হয়। ব্যাডেন-পাওয়েল এটি বেছে নেন কারণ এটি সঠিক দিকে (এবং উপরের দিকে) নির্দেশ করে। একজন স্কাউটও জীবনে কম্পাসের কাঁটার মতো সঠিক পথ দেখাবে। কেউ কেউ একে বর্শার ফলা বললে বি-পি বলেছিলেন — এটি লিলি ফুল, শান্তি ও পবিত্রতার প্রতীক।

## বিশ্ব স্কাউট প্রতীকের প্রতিটি অংশ
- **তিনটি পাপড়ি:** স্কাউট প্রতিজ্ঞার তিনটি অংশ
- **দুটি পাঁচ-কোণা তারা:** সত্য ও জ্ঞান
- **চারপাশের দড়ি:** বিশ্ব স্কাউট ভ্রাতৃত্বের বন্ধন
- **রিফ নট (গিঁট):** ঐক্য ও শক্তি — রিফ নট যত টানা হয় তত শক্ত হয়, খোলে না; তেমনি আন্দোলন যত বড় হয়, ততই ঐক্যবদ্ধ থাকে
- **রং:** গাঢ় বেগুনি পটভূমিতে সাদা — সাদা পবিত্রতার, বেগুনি নেতৃত্ব ও অপরকে সাহায্যের প্রতীক

## আমাদের ইউনিটের লোগো
- উপরে **GKUI SCOUT UNIT** আর নিচে লাল ফিতায় **Govt. Kotalipara Union Institution Scout Group** লেখা
- মাঝে সবুজ **ফ্লর-দ্য-লিস** — স্কাউটিংয়ের মূল প্রতীক
- ফ্লর-দ্য-লিসের কেন্দ্রে লাল বৃত্তে সাদা **বাংলাদেশের মানচিত্র** — দেশের প্রতি কর্তব্য
- ফ্লর-দ্য-লিসের নিচে খোলা **বইয়ের** মতো নকশা — শিক্ষা ও বিদ্যালয়
- সবুজ বলয়ের দুই পাশে দুটি **তারা** — সত্য ও জ্ঞান
- নিচে **রিফ নট** — ঐক্য ও ভ্রাতৃত্ব
- **“Unity and Service”** — আমাদের মূলমন্ত্র: ঐক্য ও সেবা
- জাতীয় পতাকার মতোই **সবুজ ও লাল** রং`,
    body_en: `The symbol of Scouting is the **fleur-de-lis**, a design shaped like a lily flower.

## Why the fleur-de-lis?
It is the sign used on maps and compasses to mark North. Baden-Powell chose it because it points in the right direction (and upwards). A Scout, like a compass needle, should show the right way in life. When critics called it a spearhead, B-P replied that it is a lily — the emblem of peace and purity.

## Parts of the World Scout Emblem
- **Three points:** the three parts of the Scout Promise
- **Two five-pointed stars:** truth and knowledge
- **Encircling rope:** the bond of the world brotherhood of Scouting
- **Reef knot:** unity and strength — the harder you pull a reef knot, the tighter it holds; likewise, as the movement grows, it stays united
- **Colours:** white on royal purple — white for purity, purple for leadership and helping others

## Our unit’s logo
- **GKUI SCOUT UNIT** at the top and **Govt. Kotalipara Union Institution Scout Group** on the red ribbon
- A green **fleur-de-lis** in the centre — the core symbol of Scouting
- A white **map of Bangladesh** in a red circle at its heart — duty to our country
- An open-**book** design beneath the fleur-de-lis — education and our school
- Two **stars** on either side of the green ring — truth and knowledge
- A **reef knot** below — unity and brotherhood
- **“Unity and Service”** — our motto
- **Green and red**, like the national flag`,
    sources: 'https://bsatroop443.com/bsa-basics/\nhttps://t421rockwall.com/scout-emblem/\nhttps://www.scout.org/'
  },

  {
    id: 'l08', order: 8, featured: true, icon: '👕',
    title_bn: 'স্কাউট পোশাক ও এর তাৎপর্য', title_en: 'Scout Uniform & Its Significance',
    summary_bn: 'পোশাক স্কাউটের পরিচয়, সমতা ও একাত্মতার প্রতীক — আর স্কার্ফ এর অবিচ্ছেদ্য অংশ।',
    summary_en: 'The uniform is a sign of identity, equality and unity — and the scarf is essential.',
    body_bn: `প্রতিজ্ঞা নিয়ে স্কাউট আন্দোলনে যোগ দিলে স্কাউট পোশাক পরতে হয়। কাব, স্কাউট, রোভার ও প্রশিক্ষকদের জন্য আলাদা পোশাক রয়েছে।

## পোশাকের তাৎপর্য
- স্কাউট হিসেবে **পরিচয়** বহন করে
- ধনী-গরিব সবাই একই পোশাকে — **সমতা ও একাত্মতার** প্রতীক
- শৃঙ্খলা ও দায়িত্ববোধ শেখায়
- পোশাক পরে কোথাও গেলে অনেক স্কাউট বন্ধু পাওয়া যায়

## স্কাউট পোশাক — ছেলে
- **টুপি:** নেভি ব্লু রঙের পিকযুক্ত টুপি
- **শার্ট:** ছাই (অ্যাশ) রঙের, দুই পকেটওয়ালা (ঢাকনা ও প্লেটসহ) হাফ বা ফুল হাতা
- **প্যান্ট:** গাঢ় নেভি ব্লু রঙের স্ট্রেট কাট ফুল প্যান্ট
- **বেল্ট:** বাংলাদেশ স্কাউটসের মনোগ্রামযুক্ত বাকলসহ কালো চামড়া বা নেভি ব্লু কাপড়ের বেল্ট
- **জুতা ও মোজা:** কালো জুতা, প্যান্টের সাথে মানানসই মোজা

## স্কাউট পোশাক — মেয়ে
- **গার্ল-ইন-স্কাউটিং:** ১৯৯৪ সালের ২৪ মার্চ বাংলাদেশ স্কাউটসে চালু হয়
- **টুপি:** নেভি ব্লু রঙের পিকযুক্ত টুপি
- **কামিজ:** ছাই (অ্যাশ) রঙের লম্বা কামিজ — হাঁটুর প্রায় ৫ সে.মি. (২ ইঞ্চি) নিচ পর্যন্ত
- **ওড়না:** গাঢ় নেভি ব্লু রঙের
- **সালোয়ার/পায়জামা:** গাঢ় নেভি ব্লু
- **বেল্ট:** ছেলেদের মতোই — বাংলাদেশ স্কাউটসের মনোগ্রামযুক্ত বাকলসহ কালো চামড়া বা নেভি ব্লু কাপড়ের বেল্ট
- **জুতা ও মোজা:** কালো জুতা; পায়জামার সাথে মানানসই মোজা

## সবার জন্য
- **স্কার্ফ:** নিজ ইউনিটের জন্য উপজেলা স্কাউটস অনুমোদিত স্কার্ফ
- **উগল (Woggle):** স্কার্ফ গুটানোর রিং/স্লাইড — দেশের বিদ্যালয় ইউনিটগুলোতে সাধারণত রিং-ধরনের উগল ব্যবহার হয়
- **গ্রুপ পরিচিতি ব্যাজ:** সবুজ ডিম্বাকৃতি পটভূমিতে সাদা লেখা, দুই হাতার উপরের অংশে
- **নাম ফলক:** হালকা নীল পটভূমিতে গাঢ় নীল লেখা (রেজিস্ট্রেশন নম্বরসহ), তার উপরে **জাতীয় পতাকার রেপলিকা**
- **দড়ি:** ১ সে.মি. ব্যাসের, ২.৭৫ মিটার লম্বা দড়ি গুছিয়ে বেল্টের হুকে ঝোলানো

## স্কার্ফ কেন গুরুত্বপূর্ণ?
স্কার্ফ সমদ্বিবাহু ত্রিভুজ আকৃতির কাপড় — বাহুর দৈর্ঘ্য সাধারণত ৯৬.৫২ সে.মি. (৩৮ ইঞ্চি)। শুধু পোশাক দেখে কাউকে স্কাউট বলা যায় না, কিন্তু **স্কার্ফ ও সদস্য ব্যাজ** পরা থাকলে তাকে স্কাউট হিসেবে চেনা যায়।
- প্রাথমিক চিকিৎসায় ব্যান্ডেজ হিসেবে ব্যবহার করা যায়
- রং দেখে ইউনিট চেনা যায়
- বিপদে সংকেতের নিশান বা দড়ি হিসেবে কাজে লাগে

> প্রতিষ্ঠানভেদে শার্ট/কামিজের রং সামান্য ভিন্ন হতে পারে (সাধারণত হালকা নীল–ছাই নীলের মধ্যে), টুপিতে নিজ অঞ্চলের প্যাচ থাকে। নৌ স্কাউটদের সাধারণ পোশাক গাঢ় নীল (আনুষ্ঠানিক পোশাক সাদা), এয়ার স্কাউটদের আকাশি রঙের শার্ট।`,
    body_en: `After taking the Promise and joining the movement, a Scout wears the Scout uniform. Cubs, Scouts, Rovers and leaders each have their own uniform.

## Significance of the uniform
- Shows your **identity** as a Scout
- Rich or poor, everyone wears the same — a symbol of **equality and unity**
- Teaches discipline and responsibility
- Wherever you go in uniform, you find Scout friends

## Scout uniform — boys
- **Cap:** navy blue peaked cap
- **Shirt:** ash (grey), two pockets with flaps and pleats, half or full sleeves
- **Trousers:** dark navy blue straight-cut full trousers
- **Belt:** black leather or navy blue cloth belt with the Bangladesh Scouts monogram buckle
- **Shoes & socks:** black shoes, matching socks

## Scout uniform — girls
- **Girl-in-Scouting:** introduced in Bangladesh Scouts on 24 March 1994
- **Cap:** navy blue peaked cap
- **Kameez:** long ash-coloured kameez, reaching about 5 cm (2 inches) below the knee
- **Orna:** dark navy blue
- **Salwar/pyjama:** dark navy blue
- **Belt:** same as boys — black leather or navy blue cloth belt with the Bangladesh Scouts monogram buckle
- **Shoes & socks:** black shoes; socks matching the salwar

## For everyone
- **Scarf:** the unit scarf approved by the Upazila Scouts
- **Woggle:** the ring or slide that holds the folded scarf — school units in Bangladesh usually use a ring-type woggle
- **Group badge:** white text on an oval green background, on the upper part of both sleeves
- **Name plate:** dark blue text (with registration number) on light blue, with a **national flag replica** above it
- **Rope:** 1 cm thick, 2.75 m long, coiled and hung from the belt hook

## Why is the scarf important?
The scarf is an isosceles-triangle piece of cloth, each side usually 96.52 cm (38 inches) long. A uniform alone does not identify a Scout, but someone wearing the **scarf and membership badge** can be recognised as a Scout.
- Can be used as a bandage in first aid
- Its colour identifies the unit
- Can serve as a signal flag or rope in an emergency

> Uniforms can vary slightly between institutions — shirt/kameez colours usually range from light blue to ash-blue, and the cap may carry the region's patch. Sea Scouts wear dark blue (white for formal occasions); Air Scouts wear sky-blue shirts.`,
    sources: 'https://scoutbd.com/book/membership-badge/85/\nhttps://bn.wikipedia.org/wiki/বাংলাদেশ_স্কাউটস\nhttps://en.wikipedia.org/wiki/Bangladesh_Scouts\nhttps://www.teachers.gov.bd/content/details/1696361\nhttps://www.teachers.gov.bd/content/details/1672258'
  },

  {
    id: 'l09', order: 9, featured: true, icon: '🏅',
    title_bn: 'স্কাউট র‍্যাঙ্ক ও অগ্রগতির ধাপ', title_en: 'Scout Ranks & Progression',
    summary_bn: 'সদস্য থেকে প্রেসিডেন্ট’স স্কাউট — ব্যাজের মাধ্যমে ধাপে ধাপে এগিয়ে চলা।',
    summary_en: 'From Membership to President’s Scout — progressing step by step through badges.',
    body_bn: `স্কাউটিংয়ে কাজের স্বীকৃতি দেওয়া হয় **ব্যাজ** দিয়ে। পোশাকের নির্দিষ্ট স্থানে ব্যাজ দেখে বোঝা যায় একজন স্কাউট কোন স্তরে আছে।

## কাব স্কাউট (৬–১০+ বছর)
- সদস্য → তারা → চাঁদ → চাঁদ-তারা → **শাপলা কাব অ্যাওয়ার্ড** (সর্বোচ্চ)

## স্কাউট (১১–১৬+ বছর)
- **১. সদস্য ব্যাজ** — প্রথম ধাপ
- **২. স্ট্যান্ডার্ড ব্যাজ**
- **৩. প্রোগ্রেস ব্যাজ**
- **৪. সার্ভিস ব্যাজ**
- **৫. প্রেসিডেন্ট’স স্কাউট অ্যাওয়ার্ড** — স্কাউটদের সর্বোচ্চ অ্যাওয়ার্ড, প্রদান করেন মহামান্য রাষ্ট্রপতি

> প্রতিটি ধাপ কীভাবে অর্জন করা যায় — “স্কাউট ইউনিট” পাতার [ব্যাজ অর্জনের ধাপ](#unit) অংশে যেকোনো ধাপে ক্লিক করে দেখুন।

## রোভার স্কাউট (১৭–২৫ বছর)
- সদস্য → প্রশিক্ষণ → সেবা → **প্রেসিডেন্ট’স রোভার স্কাউট (পিআরএস) অ্যাওয়ার্ড**

## স্কাউট ব্যাজ কোথায় পরতে হয়
- **সদস্য ব্যাজ:** শার্ট/কামিজের বাম পকেটের মাঝখানে
- **স্ট্যান্ডার্ড ব্যাজ:** বাম হাতার কনুই ও কাঁধের মাঝখানে
- **প্রোগ্রেস ব্যাজ:** স্ট্যান্ডার্ড ব্যাজ সরিয়ে একই জায়গায়
- **সার্ভিস ব্যাজ:** প্রোগ্রেস ব্যাজ সরিয়ে একই জায়গায়
- **প্রেসিডেন্ট’স স্কাউট অ্যাওয়ার্ড:** সার্ভিস ব্যাজের উপরে

## অন্যান্য অ্যাওয়ার্ড
- সমাজ উন্নয়ন অ্যাওয়ার্ড
- বিভিন্ন বিষয়ে পারদর্শিতা ব্যাজ

## বয়স্ক নেতাদের প্রশিক্ষণ
ইউনিট লিডাররাও ধাপে ধাপে প্রশিক্ষণ নেন: ওরিয়েন্টেশন কোর্স → বেসিক কোর্স → অ্যাডভান্সড কোর্স → স্কিল কোর্স → **উড ব্যাজ**। এরপর প্রশিক্ষক হিসেবে এএলটি ও এলটি হওয়া যায়।

> ব্যাজ চূড়ান্ত লক্ষ্য নয় — এটি শেখার পথে উৎসাহ দেওয়ার প্রথম ধাপ।`,
    body_en: `In Scouting, achievement is recognised with **badges**. The badges worn on the uniform show which stage a Scout has reached.

## Cub Scouts (6–10+)
- Membership → Tara (Star) → Chand (Moon) → Chand-Tara (Moon-Star) → **Shapla Cub Award** (highest)

## Scouts (11–16+)
- **1. Membership Badge** — the first step
- **2. Standard Badge**
- **3. Progress Badge**
- **4. Service Badge**
- **5. President’s Scout Award** — the highest award for Scouts, presented by the Hon’ble President

> How each badge is earned — click any step in the [Badge Journey](#unit) section of the Scout Unit page.

## Rover Scouts (17–25)
- Membership → Training → Service → **President’s Rover Scout (PRS) Award**

## Where to wear Scout badges
- **Membership Badge:** centre of the left pocket
- **Standard Badge:** left sleeve, between elbow and shoulder
- **Progress Badge:** replaces the Standard Badge in the same place
- **Service Badge:** replaces the Progress Badge in the same place
- **President’s Scout Award:** above the Service Badge

## Other awards
- Community Development Award
- Proficiency badges in various subjects

## Adult leader training
Unit leaders also train step by step: Orientation Course → Basic Course → Advanced Course → Skill Course → **Wood Badge**. After that they can become trainers (ALT and LT).

> A badge is not the final goal — it is the first step that encourages a Scout to keep learning.`,
    sources: 'https://scouts.gov.bd/\nhttps://scoutbd.com/membership-badge/স্কাউট-ব্যাজ/\nhttps://scouts.portal.gov.bd/site/page/6d702831-08b0-4bc7-8b36-45fe72aa88ac'
  },

  {
    id: 'l10', order: 10, featured: true, icon: '💚',
    title_bn: 'স্কাউটিংয়ের মূল্যবোধ ও মূলনীতি', title_en: 'Scouting Values & Principles',
    summary_bn: 'স্রষ্টা, অপর ও নিজের প্রতি কর্তব্য — আর ৮ উপাদানের স্কাউট পদ্ধতি।',
    summary_en: 'Duty to God, to others and to self — and the 8-element Scout Method.',
    body_bn: `## স্কাউটিংয়ের তিনটি মূলনীতি
- **১. স্রষ্টার প্রতি কর্তব্য:** আধ্যাত্মিক মূল্যবোধ ও নিজ ধর্মের প্রতি আনুগত্য
- **২. অপরের প্রতি কর্তব্য:** পরিবার, সমাজ, দেশ, বিশ্ব ও প্রকৃতির প্রতি দায়িত্ব
- **৩. নিজের প্রতি কর্তব্য:** নিজের সম্ভাবনাকে যথাসাধ্য বিকশিত করা

স্কাউটিং সব ধর্মের মানুষের জন্য উন্মুক্ত — জাতি, ধর্ম, বর্ণ নির্বিশেষে যে কেউ স্কাউট হতে পারে।

## স্কাউট পদ্ধতির ৮টি উপাদান
বিশ্ব স্কাউট সংস্থা স্কাউট পদ্ধতিকে আটটি উপাদানে ব্যাখ্যা করে:
- **প্রতিজ্ঞা ও আইন** — মূল্যবোধের প্রতি স্বেচ্ছায় অঙ্গীকার
- **হাতে-কলমে শেখা** — বাস্তব কাজ ও তা নিয়ে ভাবনার মাধ্যমে শেখা
- **দলগত পদ্ধতি** — উপদলে কাজ করে নেতৃত্ব ও দায়িত্ব শেখা
- **প্রতীকী কাঠামো** — গল্প, প্রতীক ও থিমের মাধ্যমে শেখা
- **ব্যক্তিগত অগ্রগতি** — নিজের গতিতে ধাপে ধাপে এগোনো
- **প্রকৃতি** — প্রকৃতির মাঝে শেখা
- **বয়স্কদের সহায়তা** — লিডাররা পথ দেখান, তরুণরাই নেতৃত্ব দেয়
- **সমাজে সম্পৃক্ততা** — সমাজের জন্য কাজ (২০১৭ সালে যুক্ত হয়)

## স্কাউট আইনে যে মূল্যবোধ
- সততা ও আত্মমর্যাদা
- সবার প্রতি বন্ধুত্ব
- বিনয় ও শৃঙ্খলা
- সব জীবের প্রতি দয়া
- সব অবস্থায় প্রফুল্লতা
- মিতব্যয়িতা
- চিন্তা, কথা ও কাজে পবিত্রতা

## প্রতিদিন একটি ভালো কাজ
কাব স্কাউটরা প্রতিজ্ঞা করে “প্রতিদিন কারো না কারো উপকার করতে”। কাজটা ছোট হলেও সমস্যা নেই — আসল বিষয় হলো সবসময় খেয়াল রাখা, কাউকে সাহায্য করা যায় কিনা।

> স্কাউটিং নিষেধ দিয়ে নয়, ভালো কাজের সুযোগ দিয়ে চরিত্র গড়ে — “করো না” নয়, “করো”।`,
    body_en: `## The three principles of Scouting
- **1. Duty to God:** spiritual values and loyalty to one’s religion
- **2. Duty to others:** responsibility to family, community, country, the world and nature
- **3. Duty to self:** developing one’s own potential to the best of one’s ability

Scouting is open to people of all religions — anyone can be a Scout, regardless of origin, race or creed.

## The 8 elements of the Scout Method
WOSM describes the Scout Method in eight elements:
- **Promise and Law** — a voluntary commitment to shared values
- **Learning by doing** — learning through real experiences and reflection
- **Team system** — learning leadership and responsibility in patrols
- **Symbolic framework** — learning through stories, symbols and themes
- **Personal progression** — progressing step by step at one’s own pace
- **Nature** — learning in the outdoors
- **Adult support** — leaders guide, young people lead
- **Community involvement** — working for the community (added in 2017)

## Values in the Scout Law
- Honesty and self-respect
- Friendship to all
- Courtesy and discipline
- Kindness to all living beings
- Cheerfulness in all situations
- Thrift
- Purity in thought, word and deed

## A good turn every day
Cub Scouts promise “to help someone every day”. The deed may be small — what matters is always being alert to whether you can help someone.

> Scouting builds character not with prohibitions but with chances to do good — not “Don’t”, but “Do”.`,
    sources: 'https://gps.scout.org/handbook/section-methods-looking-further/\nhttps://en.wikipedia.org/wiki/Scout_method\nhttps://bn.wikipedia.org/wiki/বাংলাদেশ_স্কাউটস'
  }
];
