// ============================================================
//  LANGUAGE (Bangla / English) + helpers
// ============================================================
const DICT = {
  bn: {
    // ---- v7 ----
    knowledge: 'স্কাউট জ্ঞান ও ইতিহাস', knowledgeT: 'স্কাউট জ্ঞান ও ইতিহাস', knowledgeSub: 'স্কাউটিং কী, বিশ্ব ও বাংলাদেশে স্কাউটিংয়ের ইতিহাস, প্রতিজ্ঞা ও আইন, মূলমন্ত্র, মূলনীতি এবং আমাদের ইউনিটের পরিচিতি — ধাপে ধাপে পড়ুন।',
    events: 'আসন্ন ইভেন্ট', eventsT: 'আসন্ন ইভেন্ট', eventsSub: 'অ্যাডমিন কর্তৃক প্রকাশিত আমাদের ইউনিটের আসন্ন ও সাম্প্রতিক ইভেন্ট।',
    timeline: 'বার্ষিক টাইমলাইন', timelineT: 'বার্ষিক টাইমলাইন', timelineSub: 'বছরভিত্তিক ইতিহাস, কার্যক্রম, ইভেন্ট ও অর্জন — এক নজরে।',
    faq: 'সচরাচর জিজ্ঞাসা', faqT: 'সচরাচর জিজ্ঞাসা (FAQ)', faqSub: 'স্কাউটিং, আমাদের ইউনিট, উপদল, শিক্ষা, কার্যক্রম ও যোগাযোগ বিষয়ে প্রশ্নোত্তর।',
    glossary: 'স্কাউট পরিভাষা', glossaryT: 'স্কাউট পরিভাষা', glossarySub: 'স্কাউটিংয়ের শব্দ, সংক্ষিপ্ত রূপ, দক্ষতা ও নেতৃত্ব-সংক্রান্ত পরিভাষা — বাংলা ও ইংরেজিতে।',
    quiz: 'স্কাউট কুইজ', quizT: 'স্কাউট জ্ঞান কুইজ', quizSub: 'যা শিখেছেন তা যাচাই করুন', quizIntro: 'Learn Scouting-এর তথ্য থেকে তৈরি {n}টি বহুনির্বাচনী প্রশ্ন। প্রতিটি উত্তরের সাথে ব্যাখ্যা দেখানো হবে।',
    learnHubT: 'লার্নিং হাব', learnHubKicker: 'স্কাউটিং শিখুন', testYourself: 'নিজেকে যাচাই করুন', takeQuiz: 'কুইজ দিন', startQuiz: 'কুইজ শুরু করুন',
    bestScore: 'আপনার সেরা স্কোর', qzPerfect: 'অসাধারণ! সব উত্তর সঠিক। আপনি সত্যিই প্রস্তুত!', qzGreat: 'খুব ভালো! আরেকটু পড়লেই পূর্ণ নম্বর।', qzKeep: 'ভালো চেষ্টা! পাঠগুলো আবার পড়ে আবার চেষ্টা করুন।',
    tryAgain: 'আবার চেষ্টা', question: 'প্রশ্ন', questions: 'টি প্রশ্ন', correct: 'সঠিক', wrongAns: 'সঠিক হয়নি', nextQ: 'পরের প্রশ্ন', seeResult: 'ফলাফল দেখুন',
    inThisLesson: 'এই পাঠে যা আছে', textSize: 'লেখার আকার', smaller: 'ছোট লেখা', larger: 'বড় লেখা',
    searchLessons: 'পাঠ খুঁজুন… (যেমন: গিঁট, প্রতিজ্ঞা, ব্যাজ)', yourProgress: 'আপনার অগ্রগতি', progressLocal: 'অগ্রগতি শুধু আপনার ডিভাইসে সংরক্ষিত থাকে — কোনো ব্যক্তিগত তথ্য নেওয়া হয় না।',
    recommended: 'আপনার জন্য পরবর্তী পাঠ', allReadT: 'অভিনন্দন!', allRead: 'আপনি সব পাঠ পড়ে ফেলেছেন। এবার কুইজ দিয়ে নিজেকে যাচাই করুন।', featuredLessons: 'নির্বাচিত পাঠ',
    furtherReading: 'আরও পড়ুন', chapter: 'অধ্যায়', chapters: 'অধ্যায়সমূহ', links: 'টি লিংক', lessonsW: 'টি পাঠ',
    year: 'বছর', years: 'বছর', allYears: 'সব বছর', featuredActivity: 'নির্বাচিত কার্যক্রম', allActivities: 'সব কার্যক্রম', activityArchive: 'কার্যক্রম আর্কাইভ',
    activitiesSub: 'ক্যাম্প, প্রশিক্ষণ, সমাবেশ, সমাজসেবা ও অন্যান্য কার্যক্রম — ছবি ও বিবরণসহ।', noActivitiesT: 'এখনো কোনো কার্যক্রম প্রকাশ করা হয়নি', noActivities: 'অ্যাডমিন প্যানেল থেকে কার্যক্রম যোগ করা হলে এখানে ছবি, তারিখ ও বিবরণসহ দেখা যাবে।',
    achievementsSub: 'আমাদের স্কাউটদের পুরস্কার, স্বীকৃতি ও সাফল্য।', noAchT: 'এখনো কোনো অর্জন প্রকাশ করা হয়নি', noAch: 'যাচাই করা অর্জন অ্যাডমিন প্যানেল থেকে যোগ করা হলে এখানে দেখা যাবে।',
    awardsRec: 'পুরস্কার / স্বীকৃতি', gridView: 'গ্রিড', timelineView: 'টাইমলাইন', daysLeft: 'আর {n} দিন বাকি',
    noEventsT: 'এই মুহূর্তে কোনো ইভেন্ট ঘোষণা করা হয়নি', noEvents: 'নতুন ইভেন্ট ঘোষিত হলে এখানে ও নোটিশ বোর্ডে জানানো হবে।', upcomingEvents: 'আসন্ন ইভেন্ট', noUpcoming: 'এই মুহূর্তে কোনো আসন্ন ইভেন্ট নেই।', pastEvents: 'সম্পন্ন ইভেন্ট',
    st_upcoming: 'আসন্ন', st_ongoing: 'চলমান', st_completed: 'সম্পন্ন', st_postponed: 'স্থগিত', st_cancelled: 'বাতিল',
    milestone: 'মাইলফলক', activity: 'কার্যক্রম', achievement: 'অর্জন', event: 'ইভেন্ট',
    timelineNote: 'টাইমলাইন স্বয়ংক্রিয়ভাবে তৈরি হয় — অ্যাডমিন প্যানেলে যোগ করা কার্যক্রম, অর্জন, ইভেন্ট ও মাইলফলক থেকে।',
    searchFaq: 'প্রশ্ন খুঁজুন…', faqMore: 'আপনার প্রশ্নের উত্তর পাননি?', faqMoreSub: 'আমাদের সাথে যোগাযোগ করুন বা মতামত পাঠান।', searchGlossary: 'শব্দ বা সংক্ষিপ্ত রূপ খুঁজুন…', terms: 'টি পরিভাষা',
    gallerySub: 'আমাদের স্কাউটদের ক্যাম্প, প্রশিক্ষণ ও কার্যক্রমের আসল ছবি।', photos: 'টি ছবি', photo: 'ছবি', openPhoto: 'ছবি বড় করে দেখুন', photosOf: 'ছবি',
    noPhotosT: 'গ্যালারিতে এখনো ছবি যোগ করা হয়নি', noPhotos: 'আপনার কাছে আমাদের ইউনিটের ছবি থাকলে পাঠাতে পারেন — অ্যাডমিনের অনুমোদনের পর প্রকাশিত হবে।',
    patrolsSub: 'ব্যাডেন-পাওয়েলের উপদল পদ্ধতি অনুসারে আমাদের উপদলসমূহ — প্রতিটির নাম বাংলাদেশের পরিচিত পাখির নামে।',
    ourWatchword: 'আমাদের ব্রত', bdScouts: 'বাংলাদেশ স্কাউটস', unitHistory: 'ইউনিটের ইতিহাস', explore: 'শিখুন ও জানুন',
    metaDesc: 'সরকারি কোটালীপাড়া ইউনিয়ন ইনস্টিটিউশন পাইলট স্কাউট গ্রুপের অফিসিয়াল ওয়েবসাইট — স্কাউটিং শিখুন, কার্যক্রম, উপদল, গ্যালারি ও নোটিশ।',
    time: 'সময়', awardT: 'পুরস্কার / স্বীকৃতি', levelT: 'পর্যায়', organizer: 'আয়োজক', status: 'অবস্থা',
    home: 'হোম', school: 'বিদ্যালয় পরিচিতি', unit: 'স্কাউট ইউনিট', team: 'আমাদের টিম',
    patrols: 'উপদলসমূহ', members: 'সদস্যবৃন্দ', activities: 'কার্যক্রম', achievements: 'অর্জন',
    gallery: 'গ্যালারি', downloads: 'ডাউনলোড', notices: 'নোটিশ বোর্ড', contact: 'যোগাযোগ', join: 'যোগ দিন', admin: 'অ্যাডমিন প্যানেল',
    schoolT: 'বিদ্যালয় পরিচিতি', unitT: 'স্কাউট ইউনিট পরিচিতি',
    activeMembers: 'সক্রিয় সদস্য', patrolsCount: 'উপদল', leaders: 'ইউনিট লিডার', estSchool: 'বিদ্যালয় প্রতিষ্ঠা',
    empty: 'এখনো কোনো তথ্য যোগ করা হয়নি।',
    schoolName: 'বিদ্যালয়ের নাম', established: 'প্রতিষ্ঠাকাল', eiin: 'EIIN', address: 'ঠিকানা', headteacher: 'প্রধান শিক্ষক',
    orgName: 'সংগঠন', groupName: 'গ্রুপের নাম', unitType: 'ইউনিটের ধরন', unitEst: 'ইউনিট প্রতিষ্ঠাকাল',
    regNo: 'রেজিস্ট্রেশন নম্বর', history: 'ইতিহাস', committee: 'কমিটি', additional: 'অতিরিক্ত তথ্য', aboutSchool: 'বিদ্যালয় সম্পর্কে',
    patrolLeader: 'উপদল নেতা', viewMembers: 'সদস্য দেখুন', search: 'নাম দিয়ে খুঁজুন...', allPatrols: 'সকল উপদল',
    showing: 'জন সদস্য দেখানো হচ্ছে', latestNotices: 'সর্বশেষ নোটিশ', recentActivities: 'সাম্প্রতিক কার্যক্রম',
    viewAll: 'সব দেখুন', important: 'গুরুত্বপূর্ণ', email: 'ইমেইল', phone: 'ফোন', facebook: 'ফেসবুক পেজ',
    meeting: 'সাপ্তাহিক সভা', quickLinks: 'দ্রুত লিংক', rights: 'সর্বস্বত্ব সংরক্ষিত',
    learnUnit: 'ইউনিট সম্পর্কে জানুন', seeMembers: 'সদস্যদের দেখুন', introSchool: 'আমাদের বিদ্যালয়', introUnit: 'আমাদের স্কাউট ইউনিট',
    loading: 'লোড হচ্ছে...', patrol: 'উপদল', class: 'শ্রেণি', unitLeaders: 'ইউনিট লিডারবৃন্দ', patrolLeaders: 'উপদল নেতৃবৃন্দ',
    ourPatrols: 'আমাদের উপদলসমূহ', photoGallery: 'ছবির গ্যালারি', members_n: 'জন সদস্য', motto: 'মূলমন্ত্র',
    unitLeaderLabel: 'ইউনিট লিডার', close: 'বন্ধ করুন', loadError: 'তথ্য লোড করা যায়নি। ইন্টারনেট সংযোগ পরীক্ষা করুন।',
    scoutUnitInfo: 'স্কাউট ইউনিটের তথ্য', schoolInfo: 'বিদ্যালয়ের তথ্য', location: 'স্থান', visit: 'ভিজিট করুন',
    promise: 'স্কাউট প্রতিজ্ঞা', law: 'স্কাউট আইন', mottoT: 'স্কাউট মূলমন্ত্র', ourValues: 'আমাদের আদর্শ',
    badgeJourney: 'ব্যাজ অর্জনের ধাপ', badgeSub: 'স্কাউট শাখার অগ্রগতিমূলক ব্যাজ পদ্ধতি', badgeHow: 'কীভাবে অর্জন করা যায়', badgeHint: 'যেকোনো ধাপে ক্লিক করে সেই ব্যাজ অর্জনের নিয়ম, সময়কাল ও শর্ত জানুন', skillsT: 'স্কাউটিংয়ে যা শেখা হয়',
    skillsSub: 'বাংলাদেশ স্কাউটসের সাধারণ প্রশিক্ষণ বিষয়সমূহ', joinUs: 'যোগ দিন', joinT: 'স্কাউট ইউনিটে যোগ দিন',
    joinSub: 'বিদ্যালয়ের শিক্ষার্থীরা আবেদন করতে পারবে। ইউনিট লিডার যাচাই করে যোগাযোগ করবেন।',
    fName: 'শিক্ষার্থীর নাম', fClass: 'শ্রেণি', fRoll: 'রোল নম্বর', fGuardian: 'অভিভাবকের নাম', fPhone: 'অভিভাবকের মোবাইল নম্বর',
    fPatrol: 'পছন্দের উপদল (ঐচ্ছিক)', fMsg: 'কেন যোগ দিতে চাও?', submit: 'আবেদন জমা দিন', any: 'যেকোনো',
    joinOk: 'ধন্যবাদ! তোমার আবেদন জমা হয়েছে। ইউনিট লিডার শীঘ্রই যোগাযোগ করবেন।', joinErr: 'আবেদন জমা দেওয়া যায়নি। আবার চেষ্টা করো।',
    phoneHint: '১১ সংখ্যার মোবাইল নম্বর (01XXXXXXXXX)', privacyNote: '🔒 তোমার তথ্য শুধু ইউনিট অ্যাডমিন দেখতে পারবেন।',
memberLogin: 'স্কাউট লগইন', myAccount: 'আমার অ্যাকাউন্ট',
    ptDash: 'স্কাউট পোর্টাল', ptHello: 'আসসালামু আলাইকুম', ptProfile: 'আমার প্রোফাইল', ptMemberId: 'সদস্য নম্বর',
    ptClass: 'শ্রেণি', ptPosition: 'পদবি', ptPatrol: 'উপদল', ptStatus: 'অ্যাকাউন্ট অবস্থা', ptNoData: 'তথ্য নেই',
    ptPatrolLeader: 'উপদল নেতা', ptMembers: 'সদস্য', ptNotices: 'নোটিশ ও ঘোষণা', ptUpcoming: 'আসন্ন কার্যক্রম',
    ptParticipation: 'আমার অংশগ্রহণ', ptPresent: 'উপস্থিত', ptAbsent: 'অনুপস্থিত', ptExcused: 'ছুটি', ptNoRecords: 'এখনো কোনো অংশগ্রহণের রেকর্ড নেই',
    ptProgress: 'আমার অগ্রগতি', ptLessonsRead: 'পড়া হয়েছে', ptQuizBest: 'কুইজ সেরা স্কোর', ptLearning: 'স্কাউট লার্নিং হাব',
    ptGallery: 'গ্যালারি', ptSettings: 'অ্যাকাউন্ট সেটিংস', ptChangePw: 'পাসওয়ার্ড পরিবর্তন', ptCurrentPw: 'বর্তমান পাসওয়ার্ড',
    ptNewPw: 'নতুন পাসওয়ার্ড (কমপক্ষে ৬ অক্ষর)', ptConfirmPw: 'নতুন পাসওয়ার্ড আবার', ptPwChanged: '✅ পাসওয়ার্ড পরিবর্তন হয়েছে',
    ptPwMismatch: 'নতুন পাসওয়ার্ড দুটি মিলছে না', ptPwWrong: 'বর্তমান পাসওয়ার্ড ভুল', ptPwShort: 'পাসওয়ার্ড কমপক্ষে ৬ অক্ষর হতে হবে',
    ptPhoto: 'প্রোফাইল ছবি', ptPhotoSaved: '✅ প্রোফাইল ছবি আপডেট হয়েছে', ptLogout: 'লগআউট', ptPending: 'অনুমোদনের অপেক্ষায়',
    ptDisabled: 'অ্যাকাউন্টটি নিষ্ক্রিয় করা হয়েছে', ptNoAccount: 'এই ইমেইলের জন্য কোনো সদস্য অ্যাকাউন্ট নেই — ইউনিট অ্যাডমিনের সাথে যোগাযোগ করুন।',
    ptAdminLink: 'অ্যাডমিন প্যানেল', ptOpenSite: 'ওয়েবসাইট দেখুন', ptMustChange: '🔒 নিরাপত্তার জন্য প্রথমে আপনার পাসওয়ার্ড পরিবর্তন করুন।',
    ptViewAll: 'সব দেখুন', ptSignIn: 'লগইন করুন', ptPortalSub: 'সদস্য পোর্টাল — Unity and Service', ptDemoHint: 'ডেমো মোড: যেকোনো ইমেইল ও পাসওয়ার্ড দিয়ে প্রবেশ করা যাবে।',
    ptBadgeJourney: 'ব্যাজ অর্জনের ধাপ', ptActivity: 'কার্যক্রম', ptDate: 'তারিখ', ptMarkAtt: 'উপস্থিতি নেওয়া',
    joinClosed: 'এই মুহূর্তে আবেদন গ্রহণ বন্ধ আছে।', readMore: 'বিস্তারিত', tickerLabel: 'নোটিশ', step: 'ধাপ', since: 'প্রতিষ্ঠা',
    callToAction: 'তুমিও কি একজন স্কাউট হতে চাও?',
    downloadsT: 'ডাউনলোড সেন্টার', download: 'ডাউনলোড', openLink: 'লিংক খুলুন', allCats: 'সব ক্যাটাগরি', all: 'সব',
    searchSite: 'ওয়েবসাইটে খুঁজুন...', searchHint: 'সদস্য, উপদল, নোটিশ, কার্যক্রম, ডাউনলোড খুঁজুন', noResults: 'কিছু পাওয়া যায়নি',
    page: 'পেজ', person: 'ব্যক্তি', darkMode: 'ডার্ক মোড', lightMode: 'লাইট মোড',
    spotlight: 'স্কাউট স্পটলাইট', scoutOfMonth: 'মাসের সেরা স্কাউট', featuredScouts: 'ফিচার্ড স্কাউট',
    comingSoon: 'শীঘ্রই ঘোষণা করা হবে', prevWinners: 'পূর্ববর্তী মাসের সেরা স্কাউট',
    statsT: 'আমাদের পরিসংখ্যান', membersByPatrol: 'উপদলভিত্তিক তালিকাভুক্ত সদস্য', contentStats: 'ওয়েবসাইটের বিষয়বস্তু',
    listedNote: 'ওয়েবসাইটে তালিকাভুক্ত সদস্য — মোট সক্রিয় স্কাউট:', clickHint: 'বারে ক্লিক করে সদস্য দেখুন',
    feedback: 'মতামত', feedbackT: 'আপনার মতামত দিন', feedbackSub: 'ওয়েবসাইট বা স্কাউট ইউনিট সম্পর্কে আপনার মতামত, পরামর্শ জানান।',
    fbName: 'আপনার নাম (ঐচ্ছিক)', fbContact: 'ইমেইল বা মোবাইল (ঐচ্ছিক)', fbRating: 'রেটিং', fbMsg: 'আপনার মতামত',
    fbOk: 'ধন্যবাদ! আপনার মতামত আমাদের কাছে পৌঁছেছে।', fbClosed: 'এই মুহূর্তে মতামত গ্রহণ বন্ধ আছে।',
    social: 'সোশ্যাল মিডিয়া', followUs: 'আমাদের সাথে থাকুন', share: 'শেয়ার করুন', copyLink: 'লিংক কপি', copied: 'লিংক কপি হয়েছে!',
    privacy: 'গোপনীয়তা ও নিরাপত্তা', privacyT: 'গোপনীয়তা ও নিরাপত্তা নীতি', securityT: 'নিরাপত্তা ব্যবস্থা',
    sec1: 'অ্যাডমিন প্যানেলে শুধু পাসওয়ার্ড-সুরক্ষিত অনুমোদিত অ্যাকাউন্ট ঢুকতে পারে (Firebase Authentication)।',
    sec2: 'ডাটাবেসের নিরাপত্তা নিয়মে শুধু অ্যাডমিনরাই তথ্য পরিবর্তন করতে পারেন।',
    sec3: 'আবেদন ও মতামতের ব্যক্তিগত তথ্য (যেমন মোবাইল নম্বর) জনসাধারণ দেখতে পায় না।',
    sec4: 'সম্পূর্ণ ওয়েবসাইট HTTPS-এর মাধ্যমে নিরাপদভাবে লোড হয়।',
    sec5: 'নিষ্ক্রিয় থাকলে অ্যাডমিন স্বয়ংক্রিয়ভাবে লগআউট হয়ে যায়।',
    notFound: 'পেজটি পাওয়া যায়নি', notFoundSub: 'আপনি যে পেজটি খুঁজছেন সেটি নেই বা সরিয়ে ফেলা হয়েছে।', goHome: 'হোমে ফিরে যান',
    fileSize: 'সাইজ', added: 'যোগ করা হয়েছে', more: 'আরও', sendFb: 'মতামত পাঠান',
    learn: 'স্কাউটিং শিখুন', learnT: 'স্কাউটিং শিখুন', learnSub: 'স্কাউটিংয়ের ইতিহাস, প্রতিষ্ঠাতা, প্রতিজ্ঞা ও আইন, পোশাক, ব্যাজ — সব এক জায়গায়। তথ্য নির্ভরযোগ্য সূত্র থেকে সংগৃহীত।',
    readLesson: 'পড়ুন', minRead: 'মিনিটে পড়া', sources: 'তথ্যসূত্র', prevLesson: 'আগের বিষয়', nextLesson: 'পরের বিষয়', allTopics: 'সব বিষয়',
    readProgress: 'আপনি পড়েছেন', topics: 'টি বিষয়', readDone: 'পড়া হয়েছে', learnAll: 'সব বিষয় দেখুন', learnHint: 'নতুন স্কাউট? এখান থেকে শুরু করুন', back: 'ফিরে যান', menu: 'মেনু', learnShort: 'শিখুন', plLinkT: 'স্কাউট প্রতিজ্ঞা ও আইন', plLinkSub: 'পূর্ণ প্রতিজ্ঞা, ৭টি স্কাউট আইন, কাব প্রতিজ্ঞা ও স্কাউট সালাম — “স্কাউটিং শিখুন” সেকশনে', ctaSub: 'ঐক্য ও সেবার পথে আমাদের সাথে যুক্ত হও।',
    details: 'বিস্তারিত তথ্য', detailsT: 'বিস্তারিত তথ্য', detailsSub: 'হোমপেজের প্রতিটি বিষয়ের বিস্তারিত — তথ্য নির্ভরযোগ্য সূত্র থেকে সংগৃহীত।', keyFacts: 'মূল তথ্য', related: 'আরও দেখুন', openPage: 'পেজটি দেখুন',
    listedOnSite: 'ওয়েবসাইটে তালিকাভুক্ত সদস্য', yearsOld: 'বছরের পুরোনো', patrolBird: 'উপদলের পাখি', patrolTradition: 'স্কাউটিংয়ের প্রতিষ্ঠাতা ব্যাডেন-পাওয়েলের নির্দেশনা অনুযায়ী প্রতিটি উপদলের নাম হয় এলাকার কোনো প্রাণী বা পাখির নামে, আর সদস্যরা সেই প্রাণীর ডাককেই উপদলের গোপন সংকেত হিসেবে ব্যবহার করে।',
    honorMonth: 'মাস', reason: 'কারণ', date: 'তারিখ', category: 'ক্যাটাগরি', sending: 'পাঠানো হচ্ছে...', tapDetails: 'বিস্তারিত দেখতে ক্লিক করুন', aboutBird: 'পাখি ও উপদল সম্পর্কে',
    photoSubmit: 'ছবি জমা দিন', photoSubmitT: 'গ্যালারিতে ছবি জমা দিন', photoSub: 'আমাদের স্কাউট দলের কোনো ছবি আছে? বর্ণনাসহ পাঠান — অ্যাডমিন অনুমোদন দিলে গ্যালারিতে সবাই দেখতে পাবে।',
    photoStep1: 'ছবি ও বর্ণনা পাঠান', photoStep2: 'অ্যাডমিন যাচাই করবেন', photoStep3: 'অনুমোদনের পর গ্যালারিতে প্রকাশ', photoFile: 'ছবি', photoPick: 'ছবি বেছে নিতে এখানে চাপুন', photoHint: 'JPG/PNG — বড় ছবি স্বয়ংক্রিয়ভাবে ছোট করা হবে', photoChange: 'বদলাতে আবার চাপুন',
    photoCaption: 'ছবির বর্ণনা', photoCaptionPh: 'যেমন: ২০২৫ সালের উপজেলা ক্যাম্পুরিতে দোয়েল উপদলের তাঁবু', photoCaptionEn: 'বর্ণনা (ইংরেজি, ঐচ্ছিক)', photoAgree: 'আমি নিশ্চিত করছি যে ছবিটি আমার তোলা অথবা প্রকাশের অনুমতি আছে, এবং ছবিতে থাকা ব্যক্তিদের আপত্তি নেই।',
    photoPrivacy: 'আপনার নাম ও যোগাযোগ শুধু অ্যাডমিন দেখতে পাবেন। অনুমোদিত ছবির সাথে শুধু আপনার নাম দেখানো হতে পারে।', photoSend: 'অনুমোদনের জন্য পাঠান', photoFill: 'ছবি, বর্ণনা, নাম ও সম্মতি — এগুলো আবশ্যক।',
    photoOkT: 'ধন্যবাদ! ছবি পাঠানো হয়েছে', photoOk: 'আপনার ছবিটি অ্যাডমিনের কাছে পৌঁছেছে। যাচাইয়ের পর অনুমোদন দিলে এটি গ্যালারিতে সবাই দেখতে পাবে।', photoAnother: 'আরেকটি ছবি পাঠান',
    photoErrType: 'শুধু ছবি ফাইল (JPG/PNG/WebP) দিন।', photoErrBig: 'ছবিটি অনেক বড়। একটু ছোট ছবি দিন।', photoErrRead: 'ছবিটি পড়া যায়নি, অন্য ছবি চেষ্টা করুন।', photoErrFull: 'ব্রাউজারের স্টোরেজ পূর্ণ (ডেমো মোড)।', photoClosed: 'এই মুহূর্তে ছবি জমা নেওয়া বন্ধ আছে।', photoBy: 'ছবি', yourName: 'আপনার নাম'
  },
  en: {
    // ---- v7 ----
    knowledge: 'Scout Knowledge & History', knowledgeT: 'Scout Knowledge & History', knowledgeSub: 'What Scouting is, the history of world and Bangladesh Scouting, the Promise & Law, the Motto, the principles — and the story of our own unit, step by step.',
    events: 'Upcoming Events', eventsT: 'Upcoming Events', eventsSub: 'Upcoming and recent events of our unit, published by the admin.',
    timeline: 'Annual Timeline', timelineT: 'Annual Timeline', timelineSub: 'History, activities, events and achievements — year by year.',
    faq: 'FAQ', faqT: 'Frequently Asked Questions', faqSub: 'Answers about Scouting, our unit, patrols, learning, activities and how to get in touch.',
    glossary: 'Scout Glossary', glossaryT: 'Scout Glossary', glossarySub: 'Scouting terms, abbreviations, skills and leadership words — in Bangla and English.',
    quiz: 'Scout Quiz', quizT: 'Scout Knowledge Quiz', quizSub: 'Check what you have learned', quizIntro: '{n} multiple-choice questions taken from the Learn Scouting lessons. Every answer comes with a short explanation.',
    learnHubT: 'Learning Hub', learnHubKicker: 'Learn Scouting', testYourself: 'Test yourself', takeQuiz: 'Take the quiz', startQuiz: 'Start quiz',
    bestScore: 'Your best score', qzPerfect: 'Outstanding! Every answer correct. Be Prepared — and you are!', qzGreat: 'Great job! A little more reading and you will get full marks.', qzKeep: 'Good try! Re-read the lessons and try again.',
    tryAgain: 'Try again', question: 'Question', questions: 'questions', correct: 'Correct', wrongAns: 'Not quite', nextQ: 'Next question', seeResult: 'See result',
    inThisLesson: 'In this lesson', textSize: 'Text size', smaller: 'Smaller text', larger: 'Larger text',
    searchLessons: 'Search lessons… (e.g. knots, promise, badges)', yourProgress: 'Your progress', progressLocal: 'Progress is saved only on your device — no personal data is collected.',
    recommended: 'Up next for you', allReadT: 'Congratulations!', allRead: 'You have read every lesson. Now test yourself with the quiz.', featuredLessons: 'Featured lessons',
    furtherReading: 'Further reading', chapter: 'Chapter', chapters: 'Chapters', links: 'links', lessonsW: 'lessons',
    year: 'Year', years: 'Years', allYears: 'All years', featuredActivity: 'Featured Activity', allActivities: 'All activities', activityArchive: 'Activity Archive',
    activitiesSub: 'Camps, training, rallies, community service and more — with photos and details.', noActivitiesT: 'No activities published yet', noActivities: 'Once the admin adds activities they will appear here with photos, dates and details.',
    achievementsSub: 'Awards, recognition and successes of our Scouts.', noAchT: 'No achievements published yet', noAch: 'Verified achievements added from the Admin Panel will appear here.',
    awardsRec: 'Awards / recognition', gridView: 'Grid', timelineView: 'Timeline', daysLeft: '{n} days to go',
    noEventsT: 'No events announced right now', noEvents: 'New events will be announced here and on the Notice Board.', upcomingEvents: 'Upcoming Events', noUpcoming: 'No upcoming events right now.', pastEvents: 'Completed events',
    st_upcoming: 'Upcoming', st_ongoing: 'Ongoing', st_completed: 'Completed', st_postponed: 'Postponed', st_cancelled: 'Cancelled',
    milestone: 'Milestone', activity: 'Activity', achievement: 'Achievement', event: 'Event',
    timelineNote: 'The timeline builds itself from the activities, achievements, events and milestones added in the Admin Panel.',
    searchFaq: 'Search questions…', faqMore: 'Did not find your answer?', faqMoreSub: 'Contact us or send your feedback.', searchGlossary: 'Search a term or abbreviation…', terms: 'terms',
    gallerySub: 'Real photos of our Scouts at camps, training and activities.', photos: 'photos', photo: 'Photo', openPhoto: 'Open photo', photosOf: 'Photos',
    noPhotosT: 'No photos in the gallery yet', noPhotos: 'Have photos of our unit? Send them — they are published after admin approval.',
    patrolsSub: 'Our patrols, following Baden-Powell’s Patrol System — each named after a familiar bird of Bangladesh.',
    ourWatchword: 'Our watchword', bdScouts: 'Bangladesh Scouts', unitHistory: 'Unit history', explore: 'Learn & explore',
    metaDesc: 'Official website of Govt. Kotalipara Union Institution Pilot Scout Group — learn Scouting, activities, patrols, gallery and notices.',
    time: 'Time', awardT: 'Award / recognition', levelT: 'Level', organizer: 'Organiser', status: 'Status',
    home: 'Home', school: 'About School', unit: 'About Scout Unit', team: 'Our Team',
    patrols: 'Patrols', members: 'Members', activities: 'Activities', achievements: 'Achievements',
    gallery: 'Gallery', notices: 'Notice Board', contact: 'Contact', join: 'Join Us', admin: 'Admin Panel',
    schoolT: 'About Our School', unitT: 'About Our Scout Unit',
    activeMembers: 'Active Members', patrolsCount: 'Patrols', leaders: 'Unit Leaders', estSchool: 'School Established',
    empty: 'No information has been added yet.',
    schoolName: 'School Name', established: 'Established', eiin: 'EIIN', address: 'Address', headteacher: 'Headteacher',
    orgName: 'Organization', groupName: 'Group Name', unitType: 'Unit Type', unitEst: 'Unit Established',
    regNo: 'Registration Number', history: 'History', committee: 'Committee', additional: 'Additional Information', aboutSchool: 'About the School',
    patrolLeader: 'Patrol Leader', viewMembers: 'View members', search: 'Search by name...', allPatrols: 'All Patrols',
    showing: 'members shown', latestNotices: 'Latest Notices', recentActivities: 'Recent Activities',
    viewAll: 'View all', important: 'Important', email: 'Email', phone: 'Phone', facebook: 'Facebook Page',
    meeting: 'Weekly Meeting', quickLinks: 'Quick Links', rights: 'All rights reserved',
    learnUnit: 'About Our Unit', seeMembers: 'See Members', introSchool: 'Our School', introUnit: 'Our Scout Unit',
    loading: 'Loading...', patrol: 'Patrol', class: 'Class', unitLeaders: 'Unit Leaders', patrolLeaders: 'Patrol Leaders',
    ourPatrols: 'Our Patrols', photoGallery: 'Photo Gallery', members_n: 'members', motto: 'Motto',
    unitLeaderLabel: 'Unit Leader', close: 'Close', loadError: 'Could not load data. Please check your internet connection.',
    scoutUnitInfo: 'Scout Unit Information', schoolInfo: 'School Information', location: 'Location', visit: 'Visit',
    promise: 'Scout Promise', law: 'Scout Law', mottoT: 'Scout Motto', ourValues: 'Our Values',
    badgeJourney: 'Badge Journey', badgeSub: 'Progressive badge scheme of the Scout section', badgeHow: 'How to earn it', badgeHint: 'Click any step to learn the rules, duration and requirements of that badge', skillsT: 'What Scouts Learn',
    skillsSub: 'General training areas of Bangladesh Scouts', joinUs: 'Join Us', joinT: 'Join Our Scout Unit',
    joinSub: 'Students of our school can apply. The Unit Leader will review and contact you.',
    fName: "Student's Name", fClass: 'Class', fRoll: 'Roll No.', fGuardian: "Guardian's Name", fPhone: "Guardian's Mobile Number",
    fPatrol: 'Preferred Patrol (optional)', fMsg: 'Why do you want to join?', submit: 'Submit Application', any: 'Any',
    joinOk: 'Thank you! Your application has been submitted. The Unit Leader will contact you soon.', joinErr: 'Could not submit. Please try again.',
    phoneHint: '11-digit mobile number (01XXXXXXXXX)', privacyNote: '🔒 Your information is visible only to the unit admins.',
memberLogin: 'Scout Login', myAccount: 'My Account',
    ptDash: 'Scout Portal', ptHello: 'Hello', ptProfile: 'My Profile', ptMemberId: 'Member ID',
    ptClass: 'Class', ptPosition: 'Position', ptPatrol: 'Patrol', ptStatus: 'Account status', ptNoData: '—',
    ptPatrolLeader: 'Patrol Leader', ptMembers: 'Members', ptNotices: 'Notices & announcements', ptUpcoming: 'Upcoming activities',
    ptParticipation: 'My participation', ptPresent: 'Present', ptAbsent: 'Absent', ptExcused: 'Excused', ptNoRecords: 'No participation records yet',
    ptProgress: 'My progress', ptLessonsRead: 'Lessons read', ptQuizBest: 'Best quiz score', ptLearning: 'Scout Learning Hub',
    ptGallery: 'Gallery', ptSettings: 'Account settings', ptChangePw: 'Change password', ptCurrentPw: 'Current password',
    ptNewPw: 'New password (min 6 characters)', ptConfirmPw: 'Repeat new password', ptPwChanged: '✅ Password changed',
    ptPwMismatch: 'The two new passwords do not match', ptPwWrong: 'Current password is incorrect', ptPwShort: 'Password must be at least 6 characters',
    ptPhoto: 'Profile photo', ptPhotoSaved: '✅ Profile photo updated', ptLogout: 'Logout', ptPending: 'Awaiting approval',
    ptDisabled: 'This account has been disabled', ptNoAccount: 'No member account exists for this email — please contact the unit admin.',
    ptAdminLink: 'Admin Panel', ptOpenSite: 'Open website', ptMustChange: '🔒 For security, please change your password first.',
    ptViewAll: 'View all', ptSignIn: 'Sign in', ptPortalSub: 'Member Portal — Unity and Service', ptDemoHint: 'Demo mode: any email and password will work.',
    ptBadgeJourney: 'Badge Journey', ptActivity: 'Activity', ptDate: 'Date', ptMarkAtt: 'Mark attendance',
    joinClosed: 'Applications are currently closed.', readMore: 'Details', tickerLabel: 'Notice', step: 'Step', since: 'Since',
    callToAction: 'Do you want to become a Scout?',
    downloads: 'Downloads', downloadsT: 'Download Center', download: 'Download', openLink: 'Open link', allCats: 'All categories', all: 'All',
    searchSite: 'Search the website...', searchHint: 'Search members, patrols, notices, activities, downloads', noResults: 'Nothing found',
    page: 'Page', person: 'Person', darkMode: 'Dark mode', lightMode: 'Light mode',
    spotlight: 'Scout Spotlight', scoutOfMonth: 'Scout of the Month', featuredScouts: 'Featured Scouts',
    comingSoon: 'To be announced soon', prevWinners: 'Previous Scouts of the Month',
    statsT: 'Our Scouting in Numbers', membersByPatrol: 'Listed members by patrol', contentStats: 'Website content',
    listedNote: 'Listed on the website — total active Scouts:', clickHint: 'Click a bar to see members',
    feedback: 'Feedback', feedbackT: 'Share Your Feedback', feedbackSub: 'Tell us your thoughts and suggestions about the website or the scout unit.',
    fbName: 'Your name (optional)', fbContact: 'Email or mobile (optional)', fbRating: 'Rating', fbMsg: 'Your feedback',
    fbOk: 'Thank you! Your feedback has reached us.', fbClosed: 'Feedback is currently closed.',
    social: 'Social Media', followUs: 'Follow us', share: 'Share', copyLink: 'Copy link', copied: 'Link copied!',
    privacy: 'Privacy & Security', privacyT: 'Privacy & Security Policy', securityT: 'Security measures',
    sec1: 'Only authorised, password-protected accounts can enter the Admin Panel (Firebase Authentication).',
    sec2: 'Database security rules allow only admins to change information.',
    sec3: 'Personal data from applications and feedback (e.g. mobile numbers) is never public.',
    sec4: 'The whole website is served securely over HTTPS.',
    sec5: 'Admins are logged out automatically after inactivity.',
    notFound: 'Page not found', notFoundSub: 'The page you are looking for does not exist or has been moved.', goHome: 'Back to Home',
    fileSize: 'Size', added: 'Added', more: 'More', sendFb: 'Send Feedback',
    learn: 'Learn Scouting', learnT: 'Learn Scouting', learnSub: 'History, founder, promise and law, uniform, badges — all in one place. Facts collected from reliable sources.',
    readLesson: 'Read', minRead: 'min read', sources: 'Sources', prevLesson: 'Previous', nextLesson: 'Next', allTopics: 'All topics',
    readProgress: 'You have read', topics: ' topics', readDone: 'Read', learnAll: 'See all topics', learnHint: 'New to Scouting? Start here', back: 'Back', menu: 'Menu', learnShort: 'Learn', plLinkT: 'Scout Promise & Law', plLinkSub: 'The full Promise, the 7 Scout Laws, the Cub Promise and the Scout salute — in “Learn Scouting”', ctaSub: 'Join us on the path of unity and service.',
    details: 'Details', detailsT: 'Details', detailsSub: 'In-depth information on every homepage item — collected from reliable sources.', keyFacts: 'Key facts', related: 'See also', openPage: 'Open page',
    listedOnSite: 'Members listed on site', yearsOld: 'years old', patrolBird: 'Patrol bird', patrolTradition: 'Following the guidance of Baden-Powell, the founder of Scouting, each patrol is named after a local animal or bird, and members use its call as the patrol\'s secret signal.',
    honorMonth: 'Month', reason: 'Reason', date: 'Date', category: 'Category', sending: 'Sending...', tapDetails: 'Click for details', aboutBird: 'About the bird & patrol',
    photoSubmit: 'Submit a photo', photoSubmitT: 'Submit a Photo to the Gallery', photoSub: 'Have a photo of our Scout unit? Send it with a description — once the admin approves it, everyone can see it in the gallery.',
    photoStep1: 'Send photo & description', photoStep2: 'Admin reviews it', photoStep3: 'Published after approval', photoFile: 'Photo', photoPick: 'Tap here to choose a photo', photoHint: 'JPG/PNG — large photos are resized automatically', photoChange: 'tap again to change',
    photoCaption: 'Photo description', photoCaptionPh: 'e.g. Doel Patrol tent at the 2025 Upazila Camporee', photoCaptionEn: 'Description (English, optional)', photoAgree: 'I confirm that I took this photo or have permission to publish it, and the people in it do not object.',
    photoPrivacy: 'Your name and contact are visible only to the admin. Only your name may be shown with an approved photo.', photoSend: 'Send for approval', photoFill: 'Photo, description, name and consent are required.',
    photoOkT: 'Thank you! Photo sent', photoOk: 'Your photo has reached the admin. After review and approval, everyone will see it in the gallery.', photoAnother: 'Send another photo',
    photoErrType: 'Please choose an image file (JPG/PNG/WebP).', photoErrBig: 'This photo is too large. Please use a smaller one.', photoErrRead: 'Could not read this photo — try another.', photoErrFull: 'Browser storage is full (demo mode).', photoClosed: 'Photo submissions are closed right now.', photoBy: 'Photo', yourName: 'Your name'
  }
};

const BN_DIGITS = '০১২৩৪৫৬৭৮৯';
let lang = 'bn';
try { lang = localStorage.getItem('gkui_lang') || 'bn'; } catch (e) {}

export const getLang = () => lang;
export function setLang(l) { lang = l; try { localStorage.setItem('gkui_lang', l); } catch (e) {} }
export const t = (k) => DICT[lang]?.[k] ?? DICT.en[k] ?? k;

// Pick the field in the current language, fall back to the other language
export function L(o, k) {
  if (!o) return '';
  const other = lang === 'bn' ? 'en' : 'bn';
  const a = o[`${k}_${lang}`], b = o[`${k}_${other}`];
  return a != null && String(a).trim() !== '' ? String(a) : (b != null ? String(b) : '');
}
// Text in the *other* language (for subtitles), only if different
export function L2(o, k) {
  const other = lang === 'bn' ? 'en' : 'bn';
  const v = o?.[`${k}_${other}`];
  return v && String(v).trim() && v !== L(o, k) ? String(v) : '';
}

export function num(v) {
  if (v == null) return '';
  const s = String(v);
  return lang === 'bn' ? s.replace(/[0-9]/g, (d) => BN_DIGITS[d]) : s;
}

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const nl2br = (s) => esc(s).replace(/\n/g, '<br>');
export const blank = (v) => v === undefined || v === null || String(v).trim() === '';

export function fmtDate(iso) {
  if (!iso) return '';
  const d = new Date(iso + 'T00:00:00');
  if (isNaN(d)) return esc(iso);
  return d.toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

// Default emblem (green / red / white)
export function emblem(cls = '') {
  return `<svg class="emblem ${cls}" viewBox="0 0 100 100" aria-hidden="true">
    <circle cx="50" cy="50" r="49" fill="#fff"/>
    <circle cx="50" cy="50" r="45" fill="#0a6b1f"/>
    <circle cx="50" cy="50" r="39" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="3 3"/>
    <circle cx="50" cy="50" r="27" fill="#e0141b"/>
    <g transform="translate(26,25.5) scale(.48)" fill="#fff">
      <path d="M50 6c-6 10-12 20-12 32 0 8 4 14 8 18-6-1-12-6-16-12-6 4-10 12-8 20 2 6 8 10 14 10-2 4-2 8 0 10h28c2-2 2-6 0-10 6 0 12-4 14-10 2-8-2-16-8-20-4 6-10 11-16 12 4-4 8-10 8-18 0-12-6-22-12-32z"/>
      <rect x="28" y="64" width="44" height="7" rx="3.5"/>
      <path d="M44 74h12l-2 18h-8z"/>
    </g></svg>`;
}

// ---------- Logo ----------
// Priority: logo uploaded in Admin Panel → assets/logo.png → default emblem
let fileLogo = null;
/** The logo actually shown right now: settings value, else the built-in assets/logo.png, else '' (SVG emblem). */
export function currentLogoSrc(settings) {
  return settings?.site?.logo || fileLogo || '';
}
export function detectLogo() {
  return new Promise((res) => {
    const i = new Image();
    i.onload = () => { fileLogo = 'assets/logo.png'; res(); };
    i.onerror = () => res();
    i.src = 'assets/logo.png';
  });
}
export function logoHTML(settings, cls = '') {
  const src = settings?.site?.logo || fileLogo;
  return src
    ? `<img class="logo ${cls}" src="${esc(src)}" alt="Logo">`
    : `<span class="logo ${cls}">${emblem()}</span>`;
}
