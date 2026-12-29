// ============================================================
//  SCOUTING SKILLS — default detail pages (editable: Admin → Learn Scouting)
//  Shown in "স্কাউটিংয়ে যা শেখা হয়" and in Learn Scouting → Skills.
//  Sources are listed per topic. Body format: "## " heading · "- " bullet · "> " highlight · **bold**
// ============================================================
export const SKILLS = [
  {
    id: 's01', group: 'skills', order: 101, featured: true, icon: '🏕️',
    title_bn: 'তাঁবু ও ক্যাম্পিং', title_en: 'Tent Pitching & Camping',
    summary_bn: 'প্রকৃতির মাঝে দলবদ্ধ জীবন — জায়গা বাছাই, তাঁবু খাটানো আর পরিচ্ছন্ন ক্যাম্প।',
    summary_en: 'Living together in nature — choosing a site, pitching tents and keeping a clean camp.',
    body_bn: `ক্যাম্পিং স্কাউটিংয়ের প্রাণ। এখানে স্কাউট পদ্ধতির তিনটি উপাদান একসাথে কাজ করে — **হাতে-কলমে শেখা**, **প্রকৃতির মাঝে শেখা** আর **উপদলভিত্তিক দলগত জীবন**। ক্যাম্পে স্কাউটরা নিজেরা রান্না করে, তাঁবু সামলায়, দায়িত্ব ভাগ করে নেয় এবং স্বাবলম্বী হতে শেখে।

## ক্যাম্পের জায়গা বাছাই
- উঁচু ও সমতল জায়গা বেছে নিন, যেখানে বৃষ্টির পানি জমে না
- নিরাপদ পানির উৎস কাছে থাকা ভালো, তবে নদী-খালের একদম পাশে নয়
- বড় গাছের মরা ডালের নিচে তাঁবু ফেলবেন না
- জমির মালিক বা কর্তৃপক্ষের অনুমতি নিন

## তাঁবু খাটানোর ধাপ
- জায়গা থেকে ইট-পাথর, কাঁটা ও ডালপালা সরিয়ে পরিষ্কার করুন
- নিচে গ্রাউন্ডশিট বিছিয়ে তার ওপর তাঁবু ছড়িয়ে দিন — দরজা বাতাসের উল্টো দিকে রাখুন
- খুঁটি দাঁড় করিয়ে কোনার দড়িগুলো আগে বাঁধুন, তারপর বাকিগুলো
- পেগ মাটিতে হেলিয়ে (প্রায় ৪৫° কোণে) গাঁথুন এবং সব দড়ি সমান টানে রাখুন
- বৃষ্টি হলে দড়ি ঢিলা করে দিন — ভেজা দড়ি সংকুচিত হয়ে টান বাড়ায়

## ক্যাম্পের সরঞ্জাম
- তাঁবু, গ্রাউন্ডশিট, ঘুমানোর চাদর বা ব্যাগ
- টর্চ, পানির বোতল, থালা-বাটি-গ্লাস
- প্রাথমিক চিকিৎসার বাক্স, দড়ি, ছুরি (দায়িত্বের সাথে ব্যবহার)
- ইউনিফর্ম, অতিরিক্ত পোশাক, রেইনকোট, প্রয়োজনীয় ওষুধ

## পরিচ্ছন্ন ও নিরাপদ ক্যাম্প
- রান্নার জায়গা তাঁবু থেকে দূরে রাখুন, আগুনের পাশে পানি বা বালু রাখুন
- পানি ফুটিয়ে বা বিশুদ্ধ করে পান করুন
- ময়লা নির্দিষ্ট জায়গায় ফেলুন, ক্যাম্প ছাড়ার আগে আগুন পুরোপুরি নিভিয়ে দিন

## "লিভ নো ট্রেস" — চিহ্ন না রাখার ৭ নীতি
- আগে থেকে পরিকল্পনা ও প্রস্তুতি নিন
- শক্ত ও টেকসই জায়গায় হাঁটুন ও ক্যাম্প করুন
- বর্জ্য সঠিকভাবে ফেলুন
- যা পেয়েছেন তা যেখানে ছিল সেখানেই রেখে দিন
- ক্যাম্পফায়ারের ক্ষতি যতটা সম্ভব কমান
- বন্যপ্রাণীকে সম্মান করুন
- অন্য দর্শনার্থীদের প্রতি বিবেচনাশীল হোন

> ক্যাম্প ছাড়ার সময় জায়গাটি যেমন পেয়েছিলেন, তার চেয়েও পরিষ্কার রেখে আসুন।`,
    body_en: `Camping is the heart of Scouting. Three elements of the Scout Method work together here — **learning by doing**, **learning in nature** and **living as a patrol**. In camp, Scouts cook for themselves, look after their tents, share duties and learn to be self-reliant.

## Choosing a campsite
- Pick high, level ground where rainwater does not collect
- A safe water source nearby is good — but not right on a river or canal bank
- Never pitch under dead branches of big trees
- Get permission from the landowner or authority

## Pitching a tent
- Clear the ground of stones, thorns and twigs
- Lay the groundsheet, spread the tent on it — door away from the wind
- Raise the poles, tie the corner guy lines first, then the rest
- Drive pegs at an angle (about 45°) and keep all lines evenly tight
- Loosen lines when it rains — wet rope shrinks and tightens

## Camp kit
- Tent, groundsheet, sleeping sheet or bag
- Torch, water bottle, plate, bowl and mug
- First-aid kit, rope, knife (used responsibly)
- Uniform, spare clothes, raincoat, personal medicines

## A clean and safe camp
- Keep the kitchen away from tents; keep water or sand next to any fire
- Boil or purify drinking water
- Put rubbish in the right place; put the fire out completely before leaving

## "Leave No Trace" — 7 principles
- Plan ahead and prepare
- Travel and camp on durable surfaces
- Dispose of waste properly
- Leave what you find
- Minimise campfire impacts
- Respect wildlife
- Be considerate of other visitors

> When you leave camp, leave the place cleaner than you found it.`,
    sources: 'https://lnt.org/why/7-principles/\nhttps://www.gutenberg.org/files/65993/65993-h/65993-h.htm\nhttps://www.scout.org/'
  },

  {
    id: 's02', group: 'skills', order: 102, featured: true, icon: '🩹',
    title_bn: 'প্রাথমিক চিকিৎসা', title_en: 'First Aid',
    summary_bn: 'ডাক্তার আসার আগে জীবন বাঁচানোর প্রথম সহায়তা — রক্তপাত, পোড়া, হাড় ভাঙা, সাপে কাটা।',
    summary_en: 'Life-saving help before medical care arrives — bleeding, burns, fractures, snakebite.',
    body_bn: `আহত বা হঠাৎ অসুস্থ মানুষকে ডাক্তার বা হাসপাতালে পৌঁছানোর আগে যে তাৎক্ষণিক সাহায্য দেওয়া হয়, তাকেই প্রাথমিক চিকিৎসা বলে। "সদা প্রস্তুত" স্কাউটের জন্য এটি সবচেয়ে জরুরি দক্ষতাগুলোর একটি।

## প্রাথমিক চিকিৎসার তিন লক্ষ্য
- জীবন রক্ষা করা
- অবস্থা আরও খারাপ হওয়া ঠেকানো
- দ্রুত সুস্থ হতে সাহায্য করা

## শুরুতেই যা করবেন
- **নিজের নিরাপত্তা আগে:** বিদ্যুৎ, আগুন, গাড়ি বা পানির বিপদ আছে কি না দেখুন
- রোগী সাড়া দিচ্ছে কি না দেখুন, শ্বাস নিচ্ছে কি না দেখুন
- জরুরি প্রয়োজনে **৯৯৯** নম্বরে ফোন করুন (বিনা খরচে পুলিশ, ফায়ার সার্ভিস ও অ্যাম্বুলেন্স)
- শ্বাস না থাকলে প্রশিক্ষিত কেউ সিপিআর শুরু করবেন

## রক্তপাত
- পরিষ্কার কাপড় বা গজ দিয়ে ক্ষতস্থানে সরাসরি চেপে ধরুন
- সম্ভব হলে আহত অংশটি উঁচু করে রাখুন, তারপর ব্যান্ডেজ বাঁধুন

## পুড়ে গেলে
- পোড়া জায়গা অন্তত **২০ মিনিট** ঠান্ডা প্রবাহমান পানিতে রাখুন — বরফ নয়
- আংটি, চুড়ি বা ঘড়ি খুলে ফেলুন (চামড়ায় লেগে থাকা কাপড় টেনে তুলবেন না)
- টুথপেস্ট, ডিম, মাখন বা তেল লাগাবেন না; পরিষ্কার কাপড় বা প্লাস্টিক দিয়ে আলগা করে ঢেকে দিন

## হাড় ভাঙা বা মচকানো
- আহত অংশ নাড়াবেন না; স্প্লিন্ট বা স্লিং দিয়ে স্থির রাখুন
- স্কাউট স্কার্ফ দিয়েই চমৎকার স্লিং বানানো যায়

## সাপে কাটলে (বাংলাদেশ সরকারের গাইডলাইন অনুযায়ী)
- রোগীকে আশ্বস্ত করুন — বেশির ভাগ সাপই বিষধর নয়
- কাটা অঙ্গ নাড়াবেন না: পায়ে কাটলে "বসে থাকুন, হাঁটবেন না"; স্প্লিন্ট দিয়ে স্থির করুন
- আংটি, চুড়ি, তাবিজ, সুতা খুলে ফেলুন
- যত দ্রুত সম্ভব হাসপাতালে নিন — বিষের চিকিৎসা (অ্যান্টিভেনম) শুধু হাসপাতালেই হয়

> সাপে কাটলে শক্ত বাঁধন দেবেন না, কাটবেন না, মুখ দিয়ে চুষবেন না, ওঝার কাছে সময় নষ্ট করবেন না।

## প্রাথমিক চিকিৎসার বাক্সে যা থাকবে
- জীবাণুমুক্ত গজ, ব্যান্ডেজ, তুলা, সার্জিক্যাল টেপ
- অ্যান্টিসেপটিক, কাঁচি, ত্রিকোণ ব্যান্ডেজ, গ্লাভস
- খাবার স্যালাইন, জরুরি নম্বরের তালিকা

> প্রাথমিক চিকিৎসা বই পড়ে নয়, প্রশিক্ষিত প্রশিক্ষকের কাছে হাতে-কলমে শিখুন।`,
    body_en: `First aid is the immediate help given to an injured or suddenly ill person before they reach a doctor or hospital. For a Scout who is "always prepared", it is one of the most important skills.

## Three aims of first aid
- Preserve life
- Prevent the condition from getting worse
- Promote recovery

## First steps
- **Your own safety first:** check for electricity, fire, traffic or water dangers
- Check whether the person responds and is breathing
- In an emergency call **999** (free police, fire service and ambulance in Bangladesh)
- If they are not breathing, a trained person should start CPR

## Bleeding
- Press directly on the wound with a clean cloth or gauze
- Raise the injured part if possible, then bandage

## Burns
- Cool the burn under cool running water for at least **20 minutes** — not ice
- Remove rings, bangles or watches (do not pull off cloth stuck to skin)
- Do not apply toothpaste, egg, butter or oil; cover loosely with a clean cloth or cling film

## Fractures and sprains
- Do not move the injured part; support it with a splint or sling
- A Scout scarf makes an excellent sling

## Snakebite (Bangladesh Government guideline)
- Reassure the person — most snakes are not venomous
- Keep the bitten limb still: for a leg bite, "sit down, do not walk"; splint it
- Remove rings, bangles, amulets and threads
- Get to hospital as fast as possible — antivenom is given only in hospital

> In snakebite: no tight tourniquet, no cutting, no sucking, and no time wasted with traditional healers.

## A first-aid kit
- Sterile gauze, bandages, cotton, surgical tape
- Antiseptic, scissors, triangular bandage, gloves
- Oral rehydration salts (ORS), list of emergency numbers

> Learn first aid hands-on from a trained instructor, not only from a book.`,
    sources: 'https://file-dhaka.portal.gov.bd/uploads/c1124d76-9c11-4f4a-98ba-020b19f169d5//650/f1c/13a/650f1c13a1da5160906155.pdf\nhttps://www.redcross.org.uk/first-aid\nhttps://www.globalfirstaidcentre.org/'
  },

  {
    id: 's03', group: 'skills', order: 103, featured: true, icon: '🪢',
    title_bn: 'গিঁট ও পাইওনিয়ারিং', title_en: 'Knots & Pioneering',
    summary_bn: 'রিফ নট থেকে বোলাইন, আর বাঁশ-দড়ি দিয়ে গেট, টাওয়ার ও সেতু বানানোর কৌশল।',
    summary_en: 'From the reef knot to the bowline — and building gates, towers and bridges with poles and rope.',
    body_bn: `দড়ি স্কাউটের সবচেয়ে কাজের সঙ্গী। সঠিক গিঁট জানলে তাঁবু খাটানো, উদ্ধারকাজ, প্রাথমিক চিকিৎসা কিংবা ক্যাম্পের আসবাব বানানো — সবই সহজ হয়ে যায়।

## প্রয়োজনীয় গিঁট ও তাদের কাজ
- **রিফ নট (স্কয়ার নট):** একই মোটা দুটি দড়ি জোড়া দেওয়া ও ব্যান্ডেজ বাঁধা। বিশ্ব স্কাউট প্রতীকের দড়িতেও এই গিঁট আছে
- **শিট বেন্ড:** ভিন্ন মোটা দুটি দড়ি জোড়া দেওয়া
- **বোলাইন:** এমন একটি ফাঁস যা টানলেও ছোট হয় না — উদ্ধারকাজে ব্যবহৃত হয়
- **ক্লোভ হিচ:** খুঁটি বা বাঁশে দড়ি আটকানো; বেশির ভাগ ল্যাশিং এটি দিয়ে শুরু হয়
- **টিম্বার হিচ:** কাঠ বা গুঁড়ি টেনে নেওয়া
- **রাউন্ড টার্ন ও দুটি হাফ হিচ:** খুঁটি বা আংটার সাথে দড়ি শক্ত করে বাঁধা
- **শিপশ্যাঙ্ক:** না কেটেই দড়ি ছোট করা
- **ফিগার অব এইট:** দড়ির মাথায় স্টপার, যাতে দড়ি ফসকে না যায়

## ল্যাশিং — বাঁশ বা কাঠ বাঁধা
- **স্কয়ার ল্যাশিং:** দুটি বাঁশ সমকোণে বাঁধা
- **ডায়াগোনাল ল্যাশিং:** দুটি বাঁশ কোনাকুনি বাঁধা, যাতে কাঠামো না হেলে
- **শিয়ার ল্যাশিং:** পাশাপাশি বাঁশ বেঁধে তেপায়া বা দুই-পায়া বানানো

## পাইওনিয়ারিং প্রকল্প
- ক্যাম্পের গেট, পতাকা দণ্ড ও ঘড়ির স্ট্যান্ড
- রান্নার টেবিল, থালা রাখার র‍্যাক, জুতার স্ট্যান্ড
- পর্যবেক্ষণ টাওয়ার ও ছোট সেতু (অভিজ্ঞ লিডারের তত্ত্বাবধানে)

## দড়ির যত্ন
- দড়ির মাথা যেন খুলে না যায় সেজন্য **হুইপিং** করুন
- দড়ি শুকনো রাখুন, গুছিয়ে কয়েল করে রাখুন, মাটিতে টেনে নষ্ট করবেন না

> চোখ বন্ধ করেও যেন গিঁট দিতে পারেন — নিয়মিত অনুশীলনই এর একমাত্র উপায়।`,
    body_en: `Rope is a Scout's most useful companion. With the right knots, pitching tents, rescue work, first aid and building camp gadgets all become easy.

## Essential knots and their uses
- **Reef (square) knot:** joining two ropes of equal thickness, tying bandages. It also appears in the rope of the World Scout Emblem
- **Sheet bend:** joining two ropes of different thickness
- **Bowline:** a loop that does not slip or tighten — used in rescue
- **Clove hitch:** fixing a rope to a pole; most lashings start with it
- **Timber hitch:** dragging logs or poles
- **Round turn and two half hitches:** tying a rope securely to a post or ring
- **Sheepshank:** shortening a rope without cutting it
- **Figure of eight:** a stopper knot so the rope does not slip through

## Lashings — joining poles
- **Square lashing:** two poles at right angles
- **Diagonal lashing:** poles crossing at an angle, to stop a frame from racking
- **Shear lashing:** poles side by side to make sheer legs or a tripod

## Pioneering projects
- Camp gate, flagpole and clock stand
- Cooking table, plate rack, shoe rack
- Lookout tower and small bridge (only under an experienced leader)

## Rope care
- **Whip** rope ends so they do not fray
- Keep rope dry, coil it neatly and do not drag it on the ground

> Be able to tie your knots with your eyes closed — regular practice is the only way.`,
    sources: 'https://www.animatedknots.com/\nhttps://en.wikipedia.org/wiki/Scout_pioneering\nhttps://scoutbd.com/book/membership-badge/85/'
  },

  {
    id: 's04', group: 'skills', order: 104, featured: true, icon: '🧭',
    title_bn: 'মানচিত্র ও কম্পাস', title_en: 'Map & Compass',
    summary_bn: 'দিক চেনা, কম্পাস ব্যবহার, ধ্রুবতারা দেখে উত্তর খোঁজা আর মানচিত্র পড়ার কৌশল।',
    summary_en: 'Finding directions, using a compass, finding north by the Pole Star and reading maps.',
    body_bn: `হাইকিং বা ক্যাম্পে পথ না হারাতে স্কাউটকে দিক চিনতে, কম্পাস ব্যবহার করতে আর মানচিত্র পড়তে জানতে হয়।

## আট দিক
- চার প্রধান দিক: **উত্তর, দক্ষিণ, পূর্ব, পশ্চিম**
- চার কোণ: উত্তর-পূর্ব (**ঈশান**), দক্ষিণ-পূর্ব (**অগ্নি**), দক্ষিণ-পশ্চিম (**নৈঋত**), উত্তর-পশ্চিম (**বায়ু**)
- কম্পাসের ডিগ্রিতে: উত্তর ০°, পূর্ব ৯০°, দক্ষিণ ১৮০°, পশ্চিম ২৭০°

## কম্পাস কীভাবে কাজ করে
কম্পাসের চুম্বক কাঁটা পৃথিবীর চৌম্বক ক্ষেত্রের দিকে ঘুরে **চৌম্বক উত্তর** দেখায় (সাধারণত কাঁটার লাল মাথা)। মনে রাখবেন, চৌম্বক উত্তর আর ভৌগোলিক উত্তর হুবহু এক নয়।
- **বেস প্লেট:** স্বচ্ছ পাত, যার ওপর **চলার দিকের তীর** আঁকা থাকে
- **ঘোরানো ডায়াল (বেজেল):** ০° থেকে ৩৬০° দাগ কাটা
- **চুম্বক কাঁটা** ও **ওরিয়েন্টিং তীর**

## কম্পাস দিয়ে দিক ঠিক করা
- কম্পাস সমতলভাবে হাতে ধরুন, চলার দিকের তীর সামনে রাখুন
- ডায়াল ঘুরিয়ে ওরিয়েন্টিং তীরকে চুম্বক কাঁটার লাল মাথার সাথে মেলান
- এখন ডায়ালে যে ডিগ্রি দেখাচ্ছে, সেটাই আপনার চলার দিক (বিয়ারিং)

## কম্পাস ছাড়া দিক চেনা
- সূর্য পূর্ব দিকে ওঠে, পশ্চিমে অস্ত যায়
- বাংলাদেশ থেকে বছরের বেশির ভাগ সময় দুপুরের সূর্য দক্ষিণ আকাশে থাকে
- রাতে **ধ্রুবতারা** প্রায় ঠিক উত্তর দিকে থাকে। সপ্তর্ষিমণ্ডলের সামনের দুটি তারা বরাবর এগোলে ধ্রুবতারা পাওয়া যায়

## মানচিত্র পড়া
- **স্কেল:** ১:৫০,০০০ মানে মানচিত্রের ১ সেমি = মাটিতে ৫০,০০০ সেমি বা ৫০০ মিটার
- **প্রতীক (লিজেন্ড):** রাস্তা, নদী, রেলপথ, মসজিদ-মন্দির, স্কুল ইত্যাদির চিহ্ন
- **কনট্যুর রেখা:** একই উচ্চতার স্থানগুলো যুক্ত করে; রেখা ঘন হলে ঢাল খাড়া
- **মানচিত্র মেলানো:** কম্পাস দিয়ে মানচিত্রের উত্তরকে আসল উত্তরের সাথে মিলিয়ে নিন
- বাংলাদেশের সরকারি টপোগ্রাফিক মানচিত্র তৈরি করে **সার্ভে অব বাংলাদেশ**

> হাইকে যাওয়ার আগে রুট ঠিক করুন, কাউকে জানিয়ে যান, আর দলছুট হবেন না।`,
    body_en: `To avoid getting lost on hikes and in camp, a Scout must know directions, use a compass and read a map.

## Eight directions
- Four cardinal points: **North, South, East, West**
- Four intermediate points: North-East, South-East, South-West, North-West
- In compass degrees: North 0°, East 90°, South 180°, West 270°

## How a compass works
The magnetic needle aligns with the Earth's magnetic field and points to **magnetic north** (usually the red end). Remember: magnetic north and true (geographic) north are not exactly the same.
- **Base plate:** a clear plate with the **direction-of-travel arrow**
- **Rotating bezel:** marked from 0° to 360°
- **Magnetic needle** and **orienting arrow**

## Taking a bearing
- Hold the compass flat with the direction-of-travel arrow pointing ahead
- Turn the bezel until the orienting arrow lines up with the red end of the needle
- The degree shown on the bezel is your bearing

## Finding direction without a compass
- The sun rises in the east and sets in the west
- From Bangladesh, for most of the year the midday sun is in the southern sky
- At night the **Pole Star (Polaris)** is almost exactly north. Follow the two "pointer" stars of the Big Dipper (Saptarshi) to find it

## Reading a map
- **Scale:** 1:50,000 means 1 cm on the map = 50,000 cm or 500 m on the ground
- **Legend:** symbols for roads, rivers, railways, places of worship, schools, etc.
- **Contour lines:** join places of equal height; close lines mean a steep slope
- **Setting the map:** use the compass to align the map's north with real north
- Official topographic maps of Bangladesh are made by the **Survey of Bangladesh**

> Before a hike, plan your route, tell someone where you are going, and never leave your group.`,
    sources: 'https://en.wikipedia.org/wiki/Compass\nhttps://en.wikipedia.org/wiki/Polaris\nhttps://en.wikipedia.org/wiki/Contour_line'
  },

  {
    id: 's05', group: 'skills', order: 105, featured: true, icon: '🌳',
    title_bn: 'বৃক্ষরোপণ ও পরিবেশ রক্ষা', title_en: 'Tree Planting & Environment',
    summary_bn: 'সঠিক নিয়মে গাছ লাগানো, পরিচর্যা আর পরিবেশ রক্ষায় স্কাউটের দায়িত্ব।',
    summary_en: 'Planting trees the right way, caring for them, and a Scout\'s role in protecting nature.',
    body_bn: `স্কাউট আইনের চতুর্থটি হলো "স্কাউট জীবের প্রতি সদয়"। প্রকৃতির মাঝে শেখা স্কাউট পদ্ধতির অন্যতম উপাদান, তাই প্রকৃতি রক্ষা করাও স্কাউটের দায়িত্ব।

## গাছ কেন দরকার
- অক্সিজেন দেয় এবং বাতাস থেকে কার্বন ডাই-অক্সাইড শোষণ করে
- ছায়া দেয়, তাপমাত্রা কমায়
- শিকড় মাটি ধরে রেখে ভাঙন ও ক্ষয় কমায়
- পাখি ও অন্যান্য প্রাণীর খাদ্য ও আশ্রয়
- ফল, কাঠ ও ওষুধ দেয়

## সঠিক নিয়মে গাছ লাগানো
- **সময়:** বর্ষাকাল (আষাঢ়-শ্রাবণ, মোটামুটি জুন থেকে আগস্ট) চারা লাগানোর উপযুক্ত সময়
- **জায়গা:** রোদ পড়ে এমন জায়গা; ভবন ও বিদ্যুতের লাইন থেকে দূরে
- **গর্ত:** প্রায় দেড় ফুট চওড়া ও দেড় ফুট গভীর; মাটির সাথে জৈব সার মিশিয়ে কয়েক দিন রেখে দিন
- **চারা বসানো:** পলিব্যাগ সাবধানে কেটে সরিয়ে মাটির বলসহ চারা বসান, চারপাশের মাটি চেপে দিন
- **খুঁটি ও বেড়া:** চারা সোজা রাখতে খুঁটি, আর গরু-ছাগল থেকে বাঁচাতে বেড়া দিন
- **পরিচর্যা:** নিয়মিত পানি দিন, আগাছা পরিষ্কার করুন

## কোন গাছ লাগাবেন
- দেশি ফলের গাছ: আম, কাঁঠাল, জাম, পেয়ারা, লিচু
- ঔষধি গাছ: নিম, অর্জুন, আমলকী, হরীতকী
- ছায়া ও পাখির জন্য: বট, পাকুড়, কদম
- দেশি গাছ এদেশের মাটি ও আবহাওয়ায় ভালো জন্মায় এবং দেশি পাখি ও প্রাণীর খাদ্য জোগায়

## প্রতিদিনের পরিবেশ রক্ষা
- **৩R:** কম ব্যবহার (Reduce), পুনর্ব্যবহার (Reuse), রিসাইকেল (Recycle)
- একবার ব্যবহারের প্লাস্টিক এড়িয়ে চলুন, কাপড়ের ব্যাগ ব্যবহার করুন
- পানি ও বিদ্যুৎ অপচয় করবেন না
- বিদ্যালয় ও এলাকায় পরিচ্ছন্নতা অভিযান করুন
- পাখি ধরা, বাসা ভাঙা বা গাছ কাটা দেখলে বড়দের জানান

## বিশ্ব স্কাউটিংয়ের উদ্যোগ
বিশ্ব স্কাউট সংস্থা (WOSM) পরিবেশ রক্ষায় **Earth Tribe** উদ্যোগ এবং জাতিসংঘের টেকসই উন্নয়ন লক্ষ্যমাত্রা অর্জনে **Scouts for SDGs** কর্মসূচি চালায়। বিশ্বজুড়ে স্কাউটরা এতে গাছ লাগানো ও পরিবেশ রক্ষার কাজ যুক্ত করে।

> বাংলাদেশ জলবায়ু পরিবর্তনে সবচেয়ে ঝুঁকিপূর্ণ দেশগুলোর একটি — আপনার লাগানো প্রতিটি গাছ এই লড়াইয়ে একটি অবদান।`,
    body_en: `The fourth Scout Law says "A Scout is kind to animals (all living beings)". Learning in nature is part of the Scout Method, so protecting nature is a Scout's duty too.

## Why we need trees
- They give oxygen and absorb carbon dioxide
- They give shade and cool the air
- Their roots hold the soil and reduce erosion
- They feed and shelter birds and other animals
- They give fruit, timber and medicine

## Planting a tree the right way
- **When:** the monsoon (roughly June to August) is the best time to plant
- **Where:** a sunny spot, away from buildings and power lines
- **Pit:** about 1.5 ft wide and 1.5 ft deep; mix the soil with organic manure and leave it for a few days
- **Planting:** carefully cut away the poly bag, set the seedling with its soil ball, and press the soil around it
- **Stake and fence:** a stake keeps it straight; a fence protects it from cattle and goats
- **Care:** water regularly and remove weeds

## Which trees to plant
- Native fruit trees: mango, jackfruit, jamun (black plum), guava, lychee
- Medicinal trees: neem, arjun, amla, haritaki
- For shade and birds: banyan, pakur (fig), kadam
- Native trees grow well in our soil and climate and feed local birds and animals

## Everyday environmental care
- **3Rs:** Reduce, Reuse, Recycle
- Avoid single-use plastic; carry a cloth bag
- Do not waste water or electricity
- Organise clean-up drives at school and in the community
- Tell adults if you see bird trapping, nest destruction or illegal tree cutting

## World Scouting initiatives
The World Organization of the Scout Movement runs the **Earth Tribe** initiative for the environment and **Scouts for SDGs** for the UN Sustainable Development Goals, through which Scouts worldwide record tree planting and environmental action.

> Bangladesh is one of the countries most vulnerable to climate change — every tree you plant is a contribution to that fight.`,
    sources: 'https://www.scout.org/earth-tribe\nhttps://sdgs.scout.org/\nhttps://bforest.gov.bd/'
  },

  {
    id: 's06', group: 'skills', order: 106, featured: true, icon: '🌊',
    title_bn: 'দুর্যোগ প্রস্তুতি', title_en: 'Disaster Preparedness',
    summary_bn: 'ঘূর্ণিঝড়ের সংকেত, বন্যা, বজ্রপাত, ভূমিকম্প ও আগুনে কী করবেন — আগে, সময়ে ও পরে।',
    summary_en: 'Cyclone signals, floods, lightning, earthquakes and fire — what to do before, during and after.',
    body_bn: `বাংলাদেশ দুর্যোগপ্রবণ দেশ — ঘূর্ণিঝড়, জলোচ্ছ্বাস, বন্যা, নদীভাঙন, বজ্রপাত, ভূমিকম্প ও অগ্নিকাণ্ড এখানে বড় ঝুঁকি। "সদা প্রস্তুত" স্কাউটরা নিজে নিরাপদ থাকে এবং অন্যদের সাহায্য করে।

## জরুরি নম্বর
- **৯৯৯** — জাতীয় জরুরি সেবা (পুলিশ, ফায়ার সার্ভিস, অ্যাম্বুলেন্স), বিনা খরচে
- **১০৯০** — দুর্যোগের আগাম বার্তা ও আবহাওয়ার তথ্য (টোল-ফ্রি)

## ঘূর্ণিঝড়ের সংকেত
বাংলাদেশ আবহাওয়া অধিদপ্তর সমুদ্রবন্দরের জন্য **১ থেকে ১১** এবং নদীবন্দরের জন্য **১ থেকে ৪** নম্বর সংকেত দেয়। সংখ্যা যত বেশি, বিপদ তত বেশি।
- **১–৪:** দূরবর্তী ও স্থানীয় সতর্ক ও হুঁশিয়ারি সংকেত
- **৫–৭:** বিপদ সংকেত
- **৮–১০:** মহাবিপদ সংকেত
- **১১:** আবহাওয়া কেন্দ্রের সাথে যোগাযোগ বিচ্ছিন্ন — ভয়ংকর ঘূর্ণিঝড়ের আশঙ্কা

উপকূলে **ঘূর্ণিঝড় প্রস্তুতি কর্মসূচি (CPP)**-এর স্বেচ্ছাসেবকরা পতাকা উড়িয়ে সতর্ক করেন: ৪ নম্বর সংকেতে ১টি, ৫–৭ নম্বরে ২টি এবং ৮–১০ নম্বরে ৩টি পতাকা।

## ঘূর্ণিঝড় ও বন্যায় করণীয়
- আগে: রেডিও-টিভিতে খবর শুনুন, শুকনো খাবার, পানি, টর্চ, ওষুধ ও জরুরি কাগজপত্র প্লাস্টিকে মুড়ে প্রস্তুত রাখুন
- বিপদ সংকেত পেলে দেরি না করে আশ্রয়কেন্দ্রে যান; শিশু, বয়স্ক ও প্রতিবন্ধী মানুষকে আগে সরিয়ে নিন
- বন্যায় ফোটানো বা বিশুদ্ধ করা পানি পান করুন, বিদ্যুতের তার ও খোলা ম্যানহোল থেকে দূরে থাকুন
- পরে: ভাঙা গাছ, ঝুলন্ত তার ও ক্ষতিগ্রস্ত ঘর থেকে সাবধান থাকুন

## বজ্রপাত
বাংলাদেশ সরকার ২০১৬ সালে বজ্রপাতকে প্রাকৃতিক দুর্যোগ হিসেবে ঘোষণা করেছে।
- মেঘ ডাকলে দ্রুত পাকা ভবনে আশ্রয় নিন
- খোলা মাঠ, উঁচু গাছ, বিদ্যুতের খুঁটি ও পানি থেকে দূরে থাকুন
- খোলা জায়গায় আটকে গেলে পায়ের পাতায় ভর দিয়ে মাথা নিচু করে গুটিসুটি হয়ে বসুন

## ভূমিকম্প — "বসুন, ঢাকুন, ধরে থাকুন"
- মেঝেতে বসে পড়ুন, শক্ত টেবিলের নিচে মাথা ঢাকুন, কম্পন থামা পর্যন্ত ধরে থাকুন
- লিফট ব্যবহার করবেন না; বাইরে থাকলে ভবন, গাছ ও বিদ্যুতের খুঁটি থেকে দূরে খোলা জায়গায় যান

## আগুন লাগলে
- ৯৯৯-এ ফোন করুন; ধোঁয়া থাকলে নিচু হয়ে হামাগুড়ি দিয়ে বের হোন
- কাপড়ে আগুন লাগলে: **থামুন, শুয়ে পড়ুন, গড়াগড়ি দিন** — দৌড়াবেন না

## জরুরি ব্যাগ
- শুকনো খাবার, পানি, টর্চ ও অতিরিক্ত ব্যাটারি, বাঁশি
- প্রাথমিক চিকিৎসার বাক্স, প্রয়োজনীয় ওষুধ, খাবার স্যালাইন
- জরুরি কাগজপত্র (প্লাস্টিকে মোড়ানো), মোবাইল চার্জার বা পাওয়ার ব্যাংক

> দুর্যোগের সময় গুজবে কান দেবেন না — সরকারি সূত্রের তথ্য মেনে চলুন।`,
    body_en: `Bangladesh is disaster-prone — cyclones, storm surges, floods, river erosion, lightning, earthquakes and fires are major risks. Scouts who are "always prepared" keep themselves safe and help others.

## Emergency numbers
- **999** — national emergency service (police, fire service, ambulance), free
- **1090** — disaster early-warning and weather information (toll-free)

## Cyclone signals
The Bangladesh Meteorological Department issues signals **1 to 11** for maritime ports and **1 to 4** for river ports. The higher the number, the greater the danger.
- **1–4:** distant and local cautionary and warning signals
- **5–7:** danger signals
- **8–10:** great danger signals
- **11:** communication with the warning centre has failed — a devastating cyclone is feared

On the coast, volunteers of the **Cyclone Preparedness Programme (CPP)** raise flags: 1 flag at signal 4, 2 flags at signals 5–7 and 3 flags at signals 8–10.

## Cyclones and floods
- Before: follow radio/TV news; prepare dry food, water, a torch, medicines and important papers wrapped in plastic
- When a danger signal is given, go to a shelter without delay; move children, elderly and disabled people first
- In floods, drink boiled or purified water; keep away from power lines and open manholes
- After: beware of fallen trees, hanging wires and damaged houses

## Lightning
The Government of Bangladesh declared lightning a natural disaster in 2016.
- When thunder rolls, take shelter in a solid building
- Keep away from open fields, tall trees, electric poles and water
- If caught in the open, crouch low on the balls of your feet with your head down

## Earthquake — "Drop, Cover, Hold On"
- Drop to the floor, take cover under a sturdy table, and hold on until the shaking stops
- Do not use lifts; outdoors, move to an open space away from buildings, trees and poles

## Fire
- Call 999; in smoke, stay low and crawl out
- If your clothes catch fire: **Stop, Drop and Roll** — do not run

## Emergency bag
- Dry food, water, torch with spare batteries, whistle
- First-aid kit, personal medicines, ORS
- Important papers (in plastic), phone charger or power bank

> In a disaster, do not believe rumours — follow official sources.`,
    sources: 'https://www.thedailystar.net/environment/weather/news/what-do-signals-1-11-mean-ports-during-storms-3317891\nhttps://www.mdpi.com/2071-1050/13/19/11012\nhttps://ddm.gov.bd/\nhttps://www.ready.gov/earthquakes'
  },

  {
    id: 's07', group: 'skills', order: 107, featured: true, icon: '🤝',
    title_bn: 'সমাজসেবা', title_en: 'Community Service',
    summary_bn: 'প্রতিদিন একটি ভালো কাজ থেকে শুরু করে সমাজ উন্নয়ন প্রকল্প — সেবাই স্কাউটের পরিচয়।',
    summary_en: 'From a good turn every day to community projects — service is a Scout\'s identity.',
    body_bn: `স্কাউট প্রতিজ্ঞায় আছে "সর্বদা অপরকে সাহায্য করতে", কাব স্কাউটরা প্রতিজ্ঞা করে "প্রতিদিন কারো না কারো উপকার করতে", আর রোভারদের মূলমন্ত্রই হলো **"সেবা"**। স্কাউট পদ্ধতির অষ্টম উপাদান **সমাজে সম্পৃক্ততা**।

## প্রতিদিন একটি ভালো কাজ (Good Turn)
বিনিময়ে কিছু না চেয়ে প্রতিদিন অন্তত একটি ভালো কাজ করা স্কাউটদের পুরোনো ঐতিহ্য। প্রচলিত একটি গল্প আছে — ১৯০৯ সালে কুয়াশাঢাকা লন্ডনে পথ হারানো আমেরিকান প্রকাশক উইলিয়াম ডি. বয়েসকে এক অচেনা স্কাউট পথ দেখিয়ে দেয় এবং বখশিশ নিতে অস্বীকার করে। এতে মুগ্ধ হয়ে বয়েস যুক্তরাষ্ট্রে স্কাউটিং নিয়ে যান এবং ১৯১০ সালে বয় স্কাউটস অব আমেরিকা প্রতিষ্ঠিত হয়।

## স্কাউটরা কী কী সেবা করতে পারে
- বিদ্যালয় ও এলাকায় পরিচ্ছন্নতা অভিযান, বৃক্ষরোপণ
- টিকা ও স্বাস্থ্য সচেতনতা কর্মসূচিতে স্বেচ্ছাসেবা
- জাতীয় দিবস, খেলা ও ধর্মীয় অনুষ্ঠানে শৃঙ্খলা রক্ষায় সহায়তা
- বয়স্ক, প্রতিবন্ধী ও অসুস্থ মানুষকে সাহায্য
- বন্যা, ঘূর্ণিঝড় ও শীতে ত্রাণ বিতরণ
- ছোটদের পড়ালেখায় সাহায্য, সাক্ষরতা কার্যক্রম
- রক্তদান কর্মসূচি আয়োজনে সহায়তা (রক্তদান করবেন শুধু প্রাপ্তবয়স্ক ও সুস্থ ব্যক্তিরা)

## একটি সেবা প্রকল্প কীভাবে করবেন
- **খুঁজে বের করুন:** এলাকার কোন সমস্যা আপনারা সমাধান করতে পারেন?
- **পরিকল্পনা:** কী করবেন, কে কোন দায়িত্বে, কী লাগবে, কবে করবেন
- **অনুমতি:** ইউনিট লিডার, বিদ্যালয় ও স্থানীয় কর্তৃপক্ষের অনুমতি নিন
- **কাজ:** উপদল মিলে নিরাপদে কাজটি করুন
- **পর্যালোচনা:** কী শিখলেন, কী আরও ভালো করা যেত — আলোচনা করুন ও ছবি দিয়ে রেকর্ড রাখুন

## স্বীকৃতি
বিশ্ব স্কাউট সংস্থার **Messengers of Peace** উদ্যোগে বিশ্বজুড়ে স্কাউটদের সেবা ও শান্তির কাজ একসাথে তুলে ধরা হয়।

> ছোট কাজও বড় — রাস্তার একটি কলার খোসা সরিয়ে ফেলাও একটি ভালো কাজ।`,
    body_en: `The Scout Promise says "to help other people at all times", Cub Scouts promise "to help someone every day", and the Rover motto is simply **"Service"**. The eighth element of the Scout Method is **community involvement**.

## A Good Turn every day
Doing at least one good turn every day without expecting anything in return is an old Scout tradition. A well-known story tells how, in foggy London in 1909, an unknown Scout guided the lost American publisher William D. Boyce and refused a tip. Impressed, Boyce took Scouting to the United States, and the Boy Scouts of America was founded in 1910.

## Ways Scouts can serve
- Clean-up drives and tree planting at school and in the community
- Volunteering in vaccination and health-awareness campaigns
- Helping keep order at national days, sports and religious events
- Helping elderly, disabled and sick people
- Relief distribution during floods, cyclones and winter
- Helping younger children study; literacy activities
- Helping organise blood-donation camps (only healthy adults donate blood)

## Running a service project
- **Identify:** what local problem can your patrol help solve?
- **Plan:** what to do, who does what, what is needed, and when
- **Permission:** get approval from your unit leader, school and local authority
- **Act:** carry it out safely as a patrol
- **Reflect:** what did you learn, what could be better — discuss and keep a photo record

## Recognition
WOSM's **Messengers of Peace** initiative brings together the service and peace work of Scouts around the world.

> Small acts count — moving a banana peel off the road is also a good turn.`,
    sources: 'https://en.wikipedia.org/wiki/Good_Turn\nhttps://www.scout.org/messengers-of-peace\nhttps://gps.scout.org/handbook/section-methods-looking-further/'
  },

  {
    id: 's08', group: 'skills', order: 108, featured: true, icon: '⭐',
    title_bn: 'নেতৃত্ব ও দলগত কাজ', title_en: 'Leadership & Teamwork',
    summary_bn: 'উপদল পদ্ধতি — ৮ জনের ছোট দলে দায়িত্ব নেওয়া, সিদ্ধান্ত নেওয়া আর একসাথে এগিয়ে যাওয়া।',
    summary_en: 'The patrol system — taking responsibility, making decisions and moving forward together in small teams.',
    body_bn: `স্কাউটিংয়ে নেতৃত্ব শেখানো হয় **উপদল পদ্ধতি**র মাধ্যমে। প্রতিষ্ঠাতা ব্যাডেন-পাওয়েলের মতে, উপদল পদ্ধতিই সেই মূল বৈশিষ্ট্য যা স্কাউট প্রশিক্ষণকে অন্য সব সংগঠন থেকে আলাদা করে।

## উপদল ও স্কাউট দল
- **উপদল (প্যাট্রোল):** সাধারণত ৮ জন স্কাউটের একটি ছোট দল
- **স্কাউট দল (ইউনিট):** ২ থেকে ৪টি উপদল নিয়ে গঠিত — সর্বনিম্ন ১৬ জন, সর্বোচ্চ ৩২ জন
- আমাদের ইউনিটে ৩২ জন সক্রিয় সদস্য ও ৪টি উপদল — অর্থাৎ একটি পূর্ণাঙ্গ স্কাউট দল

## কে কোন দায়িত্বে
- **উপদল নেতা (প্যাট্রোল লিডার):** উপদল পরিচালনা করেন, সদস্যদের দেখভাল করেন
- **সহকারী উপদল নেতা:** উপদল নেতাকে সাহায্য করেন, প্রয়োজনে তাঁর দায়িত্ব নেন
- **সিনিয়র উপদল নেতা:** উপদল নেতাদের মধ্যে সবচেয়ে অভিজ্ঞ ও দক্ষজন
- **উপদল পরিষদ:** উপদলের সব সদস্য; উপদল নেতা সভাপতি, সহকারী উপদল নেতা সম্পাদক
- **উপদল নেতা পরিষদ:** সব উপদল নেতা মিলে দলের পরিকল্পনা করেন; সিনিয়র উপদল নেতা সভাপতি

## পাখি ও প্রাণীর নামে উপদল
"স্কাউটিং ফর বয়েজ" বইয়ে ব্যাডেন-পাওয়েল লিখেছেন, প্রতিটি উপদলের নাম হবে একটি প্রাণী বা পাখির নামে, আর প্রত্যেক সদস্য নিজের উপদলের প্রাণীর ডাক নকল করতে শিখবে — রাতে বা লুকিয়ে থাকার সময় এই ডাকেই তারা একে অপরকে সংকেত দেবে। তিনি এলাকার প্রাণী ও পাখি থেকে নাম বেছে নিতে বলেছেন। আমাদের **দোয়েল, কোয়েল, ময়না ও টিয়া** উপদল এই ঐতিহ্যেরই অংশ।

## একজন ভালো নেতার গুণ
- নিজে উদাহরণ তৈরি করেন — যা বলেন, তা নিজে করেন
- সবার কথা শোনেন, সবাইকে সুযোগ দেন
- দায়িত্ব ভাগ করে দেন এবং সাহায্য করেন
- সময়মতো সিদ্ধান্ত নেন, ভুল হলে স্বীকার করেন
- দলকে উৎসাহ দেন, সাফল্যের কৃতিত্ব সবার সাথে ভাগ করেন

## ভালো দলগত কাজের উপায়
- লক্ষ্য পরিষ্কার করুন — আমরা কী করতে চাই?
- প্রত্যেকের ভূমিকা ঠিক করুন
- খোলামেলা কথা বলুন, একে অপরকে সম্মান করুন
- দুর্বল সদস্যকে সাহায্য করুন — স্কাউট সালামের বুড়ো আঙুলও এই কথাই মনে করায়
- কাজ শেষে একসাথে পর্যালোচনা করুন

> স্কাউটিংয়ে নেতৃত্ব মানে আদেশ দেওয়া নয়, সবার আগে দায়িত্ব নেওয়া।`,
    body_en: `In Scouting, leadership is learned through the **patrol system**. According to the founder, Baden-Powell, the patrol system is the one essential feature that makes Scout training different from all other organisations.

## Patrol and troop
- **Patrol:** a small team of usually 8 Scouts
- **Scout troop (unit):** 2 to 4 patrols — at least 16 and at most 32 members
- Our unit has 32 active members in 4 patrols — a complete Scout troop

## Who does what
- **Patrol Leader:** runs the patrol and looks after its members
- **Assistant Patrol Leader:** helps the Patrol Leader and steps in when needed
- **Senior Patrol Leader:** the most experienced and skilled of the Patrol Leaders
- **Patrol Council:** all patrol members; chaired by the PL, with the APL as secretary
- **Patrol Leaders' Council:** all Patrol Leaders plan together; chaired by the Senior PL

## Patrols named after animals and birds
In "Scouting for Boys", Baden-Powell wrote that each patrol is named after an animal or bird, and every member learns to imitate its call — the signal patrol members use to communicate at night or when hiding. He advised choosing animals and birds found in your own district. Our **Doel, Koel, Moyna and Tia** patrols follow this tradition.

## Qualities of a good leader
- Leads by example — does what they say
- Listens to everyone and gives everyone a chance
- Shares responsibility and helps
- Decides in time and admits mistakes
- Encourages the team and shares the credit

## Good teamwork
- Make the goal clear — what do we want to achieve?
- Decide each person's role
- Talk openly and respect each other
- Help the weaker member — the thumb in the Scout salute reminds us of this
- Review together when the job is done

> In Scouting, leadership is not giving orders — it is being the first to take responsibility.`,
    sources: 'https://scoutbd.com/general-knowledge/729/\nhttps://www.gutenberg.org/files/65993/65993-h/65993-h.htm\nhttps://gps.scout.org/handbook/section-methods-looking-further/'
  }
];
