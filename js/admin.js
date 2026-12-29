// ============================================================
//  ADMIN PANEL
// ============================================================
import * as DB from './data.js';
import { SUPER_ADMIN_SETUP_CODE } from './firebase-config.js';
import { esc, num, blank, detectLogo, logoHTML, currentLogoSrc, fmtDate } from './i18n.js';
import { LESSONS } from './lessons-seed.js';
import { INFO } from './info-seed.js';
import { autoIconize } from './icons.js';
autoIconize(document.body);

let D = null, user = null, tab = 'dashboard', myRole = null;
let tabStack = [];
const readyNow = () => { window.__admReady = true; document.getElementById('bootNote')?.remove(); };
function setTab(t) {
  if (t !== tab) { tabStack.push(tab); if (tabStack.length > 40) tabStack.shift(); }
  tab = t; renderTab();
}
function admBack() {
  const prev = tabStack.pop();
  tab = prev || 'dashboard'; renderTab();
}
const $ = (s) => document.querySelector(s);
const root = $('#root');
const isLocal = () => DB.getMode() === 'local';

// ---------- field definitions ----------
const f = (k, l, type = 'text', extra = {}) => ({ k, l, type, ...extra });
const ta = (k, l) => f(k, l, 'textarea', { full: true });

const SETTINGS = {
  site: { title: '🌐 ওয়েবসাইট / Website', fields: [
    f('name_bn', 'ওয়েবসাইটের নাম (বাংলা)'), f('name_en', 'Website Name (English)'),
    f('tagline_bn', 'ট্যাগলাইন (বাংলা)'), f('tagline_en', 'Tagline (English)'),
    f('logo', 'লোগো / Logo', 'image', { full: true, max: 500, png: true, prev: () => currentLogoSrc(D.settings), hint: 'খালি রাখলে বিল্ট-ইন স্কাউট লোগো ব্যবহৃত হয় (প্রিভিউতে দেখানো)। PNG recommended. / If empty, the built-in Scout logo (shown in the preview) is used. PNG recommended.' })
  ] },
  school: { title: '🏫 বিদ্যালয় পরিচিতি / About School', fields: [
    f('name_bn', 'বিদ্যালয়ের নাম (বাংলা)'), f('name_en', 'School Name (English)'),
    f('established', 'প্রতিষ্ঠাকাল / Established'), f('eiin', 'EIIN'),
    f('address_bn', 'ঠিকানা (বাংলা)'), f('address_en', 'Address (English)'),
    f('headteacher_bn', 'প্রধান শিক্ষক (বাংলা)'), f('headteacher_en', 'Headteacher (English)'),
    ta('about_bn', 'বিদ্যালয় সম্পর্কে (বাংলা)'), ta('about_en', 'About the School (English)'),
    f('photo', 'বিদ্যালয়ের ছবি / School Photo', 'image', { full: true, max: 1400 })
  ] },
  unit: { title: '⚜️ স্কাউট ইউনিট / Scout Unit', fields: [
    f('org_bn', 'সংগঠনের নাম (বাংলা)'), f('org_en', 'Organization (English)'),
    f('group_bn', 'গ্রুপের নাম (বাংলা)'), f('group_en', 'Group Name (English)'),
    f('type_bn', 'ইউনিটের ধরন (বাংলা)'), f('type_en', 'Unit Type (English)'),
    f('established', 'ইউনিট প্রতিষ্ঠাকাল / Unit Established'), f('regNo', 'রেজিস্ট্রেশন নম্বর / Registration No.'),
    f('activeMembers', 'সক্রিয় সদস্য সংখ্যা / Active Members', 'number', { hint: 'Shown in homepage statistics.' }),
    ta('history_bn', 'ইতিহাস (বাংলা)'), ta('history_en', 'History (English)'),
    ta('committee_bn', 'কমিটি (বাংলা)'), ta('committee_en', 'Committee (English)'),
    ta('additional_bn', 'অতিরিক্ত তথ্য (বাংলা)'), ta('additional_en', 'Additional Information (English)')
  ] },
  contact: { title: '📞 যোগাযোগ / Contact', fields: [
    f('email', 'ইমেইল / Email', 'email'), f('phone', 'ফোন / Phone', 'tel'),
    f('facebook', 'ফেসবুক পেজ লিংক / Facebook Page URL', 'url', { full: true }),
    f('youtube', 'ইউটিউব চ্যানেল লিংক / YouTube URL', 'url'), f('instagram', 'ইনস্টাগ্রাম লিংক / Instagram URL', 'url'),
    f('whatsapp', 'হোয়াটসঅ্যাপ নম্বর / WhatsApp number', 'tel', { hint: 'e.g. 01XXXXXXXXX' }), f('x', 'X (Twitter) লিংক / X URL', 'url'),
    f('meeting_bn', 'সাপ্তাহিক সভা (বাংলা)'), f('meeting_en', 'Weekly Meeting (English)')
  ] },
  scouting: { title: '📜 স্কাউটিং কনটেন্ট / Scouting Content', fields: [
    f('joinOpen', 'অনলাইনে "যোগ দিন" আবেদন চালু রাখুন / Accept online join applications', 'checkbox', { full: true }),
    f('feedbackOpen', 'ওয়েবসাইটে মতামত (Feedback) ফর্ম চালু রাখুন / Accept website feedback', 'checkbox', { full: true }),
    f('photoSubmitOpen', 'সবার জন্য “ছবি জমা দিন” চালু রাখুন (অনুমোদনের পর প্রকাশ) / Accept public photo submissions (published after approval)', 'checkbox', { full: true }),
    f('motto_bn', 'মূলমন্ত্র (বাংলা)', 'text', { hint: 'স্কাউট প্রতিজ্ঞা ও আইন এখন “📘 স্কাউটিং শিখুন” ট্যাবে (বিষয় ৬) এডিট করুন / Edit the Promise & Law in the Learn Scouting tab (topic 6)' }), f('motto_en', 'Motto (English)'),
    f('badges_bn', 'ব্যাজের ধাপ (বাংলা) — প্রতি লাইনে একটি', 'textarea', { full: true, hint: 'Shown as the Badge Journey on the Scout Unit page' }),
    f('badges_en', 'Badge steps (English) — one per line', 'textarea', { full: true }),
    f('skills_bn', 'স্কাউটিং দক্ষতা (বাংলা) — প্রতি লাইনে একটি, শুরুতে ইমোজি', 'textarea', { full: true, hint: 'e.g. 🏕️ তাঁবু ও ক্যাম্পিং' }),
    f('skills_en', 'Scouting skills (English) — one per line, emoji first', 'textarea', { full: true })
  ] }
};

SETTINGS.privacy = { title: '🔒 গোপনীয়তা নীতি / Privacy Policy', fields: [
  f('policy_bn', 'গোপনীয়তা নীতি (বাংলা)', 'textarea', { full: true, hint: 'Shown on the Privacy & Security page. Security measures are listed automatically.' }),
  f('policy_en', 'Privacy Policy (English)', 'textarea', { full: true })
] };

const patrolOpts = () => [['', '— নেই / None —'], ...D.patrols.map((p) => [p.id, `${p.icon || ''} ${p.name_bn || ''}${p.name_en ? ' / ' + p.name_en : ''}`])];
const activityOpts = () => [['', '— নেই / None —'], ...D.activities.map((a) => [a.id, `${a.title_bn || a.title_en || ''}${a.date ? ' (' + a.date + ')' : ''}`])];
const userName = (id) => { const x = (D.users || []).find((y) => y.id === id); return x ? esc(x.name || x.email) : '<span class="muted">—</span>'; };
const memberOpts = () => [['', '— নেই / None —'], ...D.members.map((m) => {
  const p = D.patrols.find((x) => x.id === m.patrolId);
  return [m.id, `${m.name_bn || m.name_en}${p ? ' (' + (p.name_bn || p.name_en) + ')' : ''}`];
})];
const nm = (x, k = 'name') => `<b>${esc(x[k + '_bn'] || x[k + '_en'] || '—')}</b>${x[k + '_bn'] && x[k + '_en'] ? `<br><small class="muted">${esc(x[k + '_en'])}</small>` : ''}`;
const thumb = (src, fb) => (src ? `<img class="thumb" src="${esc(src)}" alt="">` : `<span class="thumb">${fb}</span>`);
const patrolName = (id) => { const p = D.patrols.find((x) => x.id === id); return p ? esc(`${p.icon || ''} ${p.name_bn || p.name_en}`) : '<span class="muted">—</span>'; };
const memberName = (id) => { const m = D.members.find((x) => x.id === id); return m ? esc(m.name_bn || m.name_en) : '<span class="muted">—</span>'; };
const dash = (v) => (blank(v) ? '<span class="muted">—</span>' : esc(v));

const COLS = {
  team: { title: '👥 আমাদের টিম / Our Team', single: 'Team Member', need: ['name_bn', 'name_en'], fields: [
      f('name_bn', 'নাম (বাংলা)'), f('name_en', 'Name (English)'),
      f('role_bn', 'পদবি (বাংলা)'), f('role_en', 'Role (English)'),
      f('photo', 'ছবি / Photo', 'image', { max: 400 }), f('order', 'ক্রম / Display Order', 'number')
    ],
    cols: [['', (x) => thumb(x.photo, '👤')], ['নাম / Name', (x) => nm(x)], ['পদবি / Role', (x) => nm(x, 'role')], ['Order', (x) => dash(x.order)]] },

  patrols: { title: '🚩 উপদল / Patrols', single: 'Patrol', need: ['name_bn', 'name_en'], fields: [
      f('name_bn', 'উপদলের নাম (বাংলা)'), f('name_en', 'Patrol Name (English)'),
      f('leaderId', 'উপদল নেতা / Patrol Leader', 'select', { opts: memberOpts, hint: 'Add the student in "Members" first, then select here.' }),
      f('icon', 'আইকন (ইমোজি) / Icon (emoji)', 'text', { hint: 'e.g. 🐦 🦜 🦅' }),
      f('color', 'রং / Color', 'color'), f('order', 'ক্রম / Display Order', 'number'),
      f('motto_bn', 'মূলমন্ত্র (বাংলা)'), f('motto_en', 'Motto (English)')
    ],
    cols: [['', (x) => `<span class="thumb" style="background:${esc(x.color || '#e6f3e8')}">${esc(x.icon || '🚩')}</span>`], ['উপদল / Patrol', (x) => nm(x)],
      ['উপদল নেতা / Leader', (x) => memberName(x.leaderId)], ['সদস্য / Members', (x) => num(D.members.filter((m) => m.patrolId === x.id).length)]] },

  members: { title: '🧑‍🤝‍🧑 সদস্য / Members', single: 'Member', need: ['name_bn', 'name_en'], fields: [
      f('name_bn', 'নাম (বাংলা)'), f('name_en', 'Name (English)'),
      f('patrolId', 'উপদল / Patrol', 'select', { opts: patrolOpts }),
      f('class', 'শ্রেণি / Class'),
      f('position_bn', 'পদবি (বাংলা)', 'text', { hint: 'যেমন: উপদল নেতা' }), f('position_en', 'Position (English)', 'text', { hint: 'e.g. Patrol Leader' }),
      f('photo', 'ছবি / Photo', 'image', { max: 400 }), f('order', 'ক্রম / Display Order', 'number')
    ],
    cols: [['', (x) => thumb(x.photo, '🧑')], ['নাম / Name', (x) => nm(x)], ['উপদল / Patrol', (x) => patrolName(x.patrolId)],
      ['পদবি / Position', (x) => dash(x.position_bn || x.position_en)], ['শ্রেণি / Class', (x) => dash(x.class)]] },

  notices: { title: '📢 নোটিশ / Notices', single: 'Notice', need: ['title_bn', 'title_en'], fields: [
      f('title_bn', 'শিরোনাম (বাংলা)'), f('title_en', 'Title (English)'),
      f('date', 'তারিখ / Date', 'date'), f('important', 'গুরুত্বপূর্ণ / Important', 'checkbox'),
      ta('body_bn', 'বিস্তারিত (বাংলা)'), ta('body_en', 'Details (English)')
    ],
    cols: [['তারিখ / Date', (x) => dash(x.date ? fmtDate(x.date) : '')], ['শিরোনাম / Title', (x) => nm(x, 'title')], ['', (x) => (x.important ? '<span class="badge">Important</span>' : '')]] },

  activities: { title: '🏕️ কার্যক্রম / Activities', single: 'Activity', need: ['title_bn', 'title_en'], fields: [
      f('title_bn', 'শিরোনাম (বাংলা)'), f('title_en', 'Title (English)'),
      f('date', 'তারিখ / Date', 'date'), f('order', 'ক্রম / Order (optional)', 'number'),
      f('location_bn', 'স্থান (বাংলা)'), f('location_en', 'Location (English)'),
      ta('desc_bn', 'বিবরণ (বাংলা)'), ta('desc_en', 'Description (English)'),
      f('image', 'ছবি / Photo', 'image', { full: true, max: 1280 })
    ],
    cols: [['', (x) => thumb(x.image, '🏕️')], ['শিরোনাম / Title', (x) => nm(x, 'title')], ['তারিখ / Date', (x) => dash(x.date ? fmtDate(x.date) : '')]] },

  achievements: { title: '🏆 অর্জন / Achievements', single: 'Achievement', need: ['title_bn', 'title_en'], fields: [
      f('title_bn', 'শিরোনাম (বাংলা)'), f('title_en', 'Title (English)'),
      f('date', 'তারিখ / Date', 'date'), f('order', 'ক্রম / Order (optional)', 'number'),
      ta('desc_bn', 'বিবরণ (বাংলা)'), ta('desc_en', 'Description (English)'),
      f('image', 'ছবি / Photo', 'image', { full: true, max: 1280 })
    ],
    cols: [['', (x) => thumb(x.image, '🏆')], ['শিরোনাম / Title', (x) => nm(x, 'title')], ['তারিখ / Date', (x) => dash(x.date ? fmtDate(x.date) : '')]] },

  gallery: { title: '🖼️ গ্যালারি / Gallery', single: 'Photo', need: ['image'], fields: [
      f('image', 'ছবি / Photo', 'image', { full: true, max: 1280, hint: 'Photos are compressed automatically before upload.' }),
      f('caption_bn', 'ক্যাপশন (বাংলা)'), f('caption_en', 'Caption (English)'),
      f('category_bn', 'ক্যাটাগরি (বাংলা)', 'text', { hint: 'যেমন: ক্যাম্পিং, সমাবেশ — একই নাম লিখলে একসাথে ফিল্টার হবে', list: () => uniq(D.gallery, 'category_bn') }),
      f('category_en', 'Category (English)', 'text', { hint: 'e.g. Camping, Rally', list: () => uniq(D.gallery, 'category_en') }),
      f('date', 'তারিখ / Date', 'date'), f('order', 'ক্রম / Display Order', 'number'),
      f('credit', 'ছবি তুলেছেন / Photo credit', 'text', { hint: 'ঐচ্ছিক — জনসাধারণের জমা দেওয়া ছবিতে প্রেরকের নাম / Optional' })
    ],
    cols: [['', (x) => thumb(x.image, '🖼️')], ['ক্যাপশন / Caption', (x) => nm(x, 'caption')], ['ক্যাটাগরি / Category', (x) => dash(x.category_bn || x.category_en)], ['তারিখ / Date', (x) => dash(x.date ? fmtDate(x.date) : '')]] },

  honors: { title: '🏅 স্কাউট স্পটলাইট / Featured & Scout of the Month', single: 'Honor', need: ['memberId', 'name_bn', 'name_en'], fields: [
      f('type', 'ধরন / Type', 'select', { opts: () => [['month', '👑 মাসের সেরা স্কাউট / Scout of the Month'], ['featured', '⭐ ফিচার্ড স্কাউট / Featured Scout']] }),
      f('month', 'মাস / Month', 'month', { hint: 'Scout of the Month-এর জন্য। সর্বশেষ মাসটি হোমপেজে বড় করে দেখাবে।' }),
      f('memberId', 'সদস্য নির্বাচন / Select member', 'select', { opts: memberOpts, full: true, hint: 'তালিকায় না থাকলে নিচে নাম লিখুন / If not listed, type the name below' }),
      f('name_bn', 'নাম (বাংলা) — ঐচ্ছিক'), f('name_en', 'Name (English) — optional'),
      ta('reason_bn', 'কারণ / অর্জন (বাংলা)'), ta('reason_en', 'Reason / Achievement (English)'),
      f('photo', 'ছবি (ঐচ্ছিক — না দিলে সদস্যের ছবি) / Photo', 'image', { full: true, max: 500 }), f('order', 'ক্রম / Display Order', 'number')
    ],
    cols: [['', (x) => thumb(x.photo || D.members.find((m) => m.id === x.memberId)?.photo, x.type === 'month' ? '👑' : '⭐')],
      ['ধরন / Type', (x) => (x.type === 'month' ? '👑 Scout of the Month' : '⭐ Featured')],
      ['নাম / Name', (x) => (x.memberId ? memberName(x.memberId) : nm(x))], ['মাস / Month', (x) => dash(x.month)]] },

  downloads: { title: '📥 ডাউনলোড সেন্টার / Download Center', single: 'Download', need: ['title_bn', 'title_en'], fields: [
      f('title_bn', 'শিরোনাম (বাংলা)'), f('title_en', 'Title (English)'),
      f('category_bn', 'ক্যাটাগরি (বাংলা)', 'text', { hint: 'যেমন: ফরম, সিলেবাস, নোটিশ', list: () => uniq(D.downloads, 'category_bn') }),
      f('category_en', 'Category (English)', 'text', { list: () => uniq(D.downloads, 'category_en') }),
      f('date', 'তারিখ / Date', 'date'), f('order', 'ক্রম / Display Order', 'number'),
      ta('desc_bn', 'বিবরণ (বাংলা)'), ta('desc_en', 'Description (English)'),
      f('fileId', 'ফাইল আপলোড / Upload file', 'file', { full: true, hint: 'PDF, Word, Excel, ছবি ইত্যাদি — সর্বোচ্চ ৭০০ KB (ফ্রি ডাটাবেসের সীমা)। বড় ফাইল হলে Google Drive-এ রেখে নিচে লিংক দিন। / Max 700 KB. For bigger files, put them on Google Drive and paste the link below.' }),
      f('url', 'অথবা বাইরের লিংক / Or external link (Google Drive etc.)', 'url', { full: true })
    ],
    cols: [['', (x) => `<span class="thumb">${x.fileId ? '📄' : '🔗'}</span>`], ['শিরোনাম / Title', (x) => nm(x, 'title')],
      ['ক্যাটাগরি / Category', (x) => dash(x.category_bn || x.category_en)], ['ফাইল / File', (x) => (x.fileId ? esc(x.fileName || 'file') + (x.fileSize ? ` <small class="muted">(${Math.round(x.fileSize / 1024)} KB)</small>` : '') : x.url ? '🔗 Link' : '<span class="muted">—</span>')]] }
};
COLS.users = { title: '👥 সদস্য অ্যাকাউন্ট / Member accounts', single: 'Account', need: ['name', 'email'], fields: [
    f('name', 'পূর্ণ নাম / Full name'),
    f('email', 'ইমেইল / Email', 'email'),
    f('password', 'সাময়িক পাসওয়ার্ড / Temporary password', 'text', { hint: 'কমপক্ষে ৬ অক্ষর — শুধু তৈরির সময় লাগে, কোথাও সংরক্ষণ বা দেখানো হয় না। সদস্য প্রথম লগইনে নিজের পাসওয়ার্ড সেট করবে। / Min 6 chars — used only at creation, never stored or shown. The member sets their own password at first login.' }),
    f('role', 'রোল / Role', 'select', { opts: () => [['member', '👤 Member (স্কাউট)'], ['admin', '🛡️ Admin (ইউনিট লিডার)']] }),
    f('memberId', 'সদস্য প্রোফাইল / Link to member profile', 'select', { opts: () => [['', '— নতুন প্রোফাইল তৈরি হবে / create new —'], ...memberOpts()] }),
    f('patrolId', 'উপদল / Patrol', 'select', { opts: patrolOpts }),
    f('status', 'অবস্থা / Status', 'select', { opts: () => [['active', '✅ Active'], ['pending', '⏳ Pending'], ['disabled', '⛔ Disabled']] })
  ],
  cols: [['', (x) => `<span class="thumb">${esc((x.name || x.email || '?')[0].toUpperCase())}</span>`], ['নাম / Name', (x) => `<b>${esc(x.name || '')}</b><br><small class="muted">${esc(x.email || '')}</small>`],
    ['রোল / Role', (x) => (x.role === 'superadmin' ? '<span class="role-badge rb-superadmin">SUPER ADMIN</span>' : x.role === 'admin' ? '<span class="role-badge rb-admin">ADMIN</span>' : '👤 Member')],
    ['অবস্থা / Status', (x) => (x.status === 'active' ? '✅' : x.status === 'pending' ? '⏳' : '⛔')]] };

COLS.attendance = { title: '✅ অংশগ্রহণ রেকর্ড / Participation records', single: 'Record', need: ['memberId'], fields: [
    f('memberId', 'সদস্য / Member', 'select', { opts: memberOpts }),
    f('activityId', 'কার্যক্রম / Activity', 'select', { opts: activityOpts }),
    f('date', 'তারিখ / Date', 'date'),
    f('status', 'অবস্থা / Status', 'select', { opts: () => [['present', '✅ উপস্থিত / Present'], ['absent', '❌ অনুপস্থিত / Absent'], ['excused', '📝 ছুটি / Excused']] }),
    ta('note', 'নোট (ঐচ্ছিক) / Note (optional)')
  ],
  cols: [['তারিখ / Date', (x) => dash(x.date)], ['সদস্য / Member', (x) => memberName(x.memberId)],
    ['কার্যক্রম / Activity', (x) => { const act = D.activities.find((y) => y.id === x.activityId); return act ? esc(act.title_bn || act.title_en) : '<span class="muted">—</span>'; }],
    ['অবস্থা / Status', (x) => (x.status === 'present' ? '<span class="at-badge at-p">✅ উপস্থিত</span>' : x.status === 'absent' ? '<span class="at-badge at-a">❌ অনুপস্থিত</span>' : '<span class="at-badge at-e">📝 ছুটি</span>')]] };

COLS.lessons = { title: '📘 স্কাউটিং শিখুন / Learn Scouting', single: 'Topic', need: ['title_bn', 'title_en'], fields: [
    f('title_bn', 'বিষয়ের নাম (বাংলা)'), f('title_en', 'Topic title (English)'),
    f('icon', 'আইকন (ইমোজি) / Icon', 'text', { hint: 'যেমন: 📜 🌍 ⚜️' }), f('order', 'ক্রম / Display Order', 'number'),
    f('featured', 'হোমপেজে দেখাবে / Show on homepage', 'checkbox'),
    ta('summary_bn', 'সংক্ষিপ্ত বিবরণ (বাংলা) — ১ লাইন'), ta('summary_en', 'Short summary (English) — 1 line'),
    f('body_bn', 'বিস্তারিত লেখা (বাংলা)', 'textarea', { full: true, rows: 16, hint: 'ফরম্যাট: "## " দিয়ে শুরু = উপশিরোনাম · "- " = বুলেট · "> " = হাইলাইট বক্স · **লেখা** = বোল্ড · খালি লাইন = নতুন অনুচ্ছেদ' }),
    f('body_en', 'Full text (English)', 'textarea', { full: true, rows: 16, hint: 'Format: "## " heading · "- " bullet · "> " highlight box · **text** bold · blank line = new paragraph' }),
    f('sources', 'তথ্যসূত্র / Sources — প্রতি লাইনে একটি লিংক', 'textarea', { full: true, hint: 'One https:// link per line' })
  ],
  cols: [['', (x) => `<span class="thumb">${esc(x.icon || '📘')}</span>`], ['ক্রম / #', (x) => dash(x.order)], ['বিষয় / Topic', (x) => nm(x, 'title')], ['হোমপেজ / Home', (x) => (x.featured !== false ? '✅' : '—')]] };
COLS.info = { title: 'ℹ️ বিস্তারিত তথ্য / Detail Pages', single: 'Page', need: ['title_bn', 'title_en'], fields: [
    f('title_bn', 'শিরোনাম (বাংলা)'), f('title_en', 'Title (English)'),
    f('icon', 'আইকন (ইমোজি) / Icon', 'text', { hint: 'যেমন: 🏕️ 🐦 ⚜️' }),
    f('group', 'বিভাগ / Group', 'select', { opts: () => [['unit', '⚜️ স্কাউট ইউনিট / Unit'], ['school', '🏫 বিদ্যালয় / School'], ['badge', '🎖️ ব্যাজ অর্জনের ধাপ / Badge Journey'], ['bird', '🐦 উপদলের পাখি / Patrol bird'], ['skills', '🛠️ স্কাউটিং দক্ষতা / Skill']] }),
    f('order', 'ক্রম / Display Order', 'number'),
    f('hidden', 'ওয়েবসাইটে লুকিয়ে রাখুন / Hide on website', 'checkbox'),
    ta('summary_bn', 'সংক্ষিপ্ত বিবরণ (বাংলা) — ১ লাইন'), ta('summary_en', 'Short summary (English) — 1 line'),
    f('body_bn', 'বিস্তারিত লেখা (বাংলা)', 'textarea', { full: true, rows: 16, hint: 'ফরম্যাট: "## " = উপশিরোনাম · "- " = বুলেট · "> " = হাইলাইট বক্স · **লেখা** = বোল্ড' }),
    f('body_en', 'Full text (English)', 'textarea', { full: true, rows: 16, hint: 'Format: "## " heading · "- " bullet · "> " highlight box · **text** bold' }),
    f('sources', 'তথ্যসূত্র / Sources — প্রতি লাইনে একটি লিংক', 'textarea', { full: true, hint: 'One https:// link per line — use reliable sources' }),
    f('link', 'সম্পর্কিত পেজ / Related page link', 'text', { hint: 'যেমন #members বা https://… / e.g. #members' }),
    f('match', 'উপদলের নামের সাথে মিল (শুধু পাখির জন্য) / Patrol-name match (birds)', 'text', { hint: 'e.g. দোয়েল|doel — এই নামের উপদলের কার্ডে এই পাতা দেখাবে' })
  ],
  cols: [['', (x) => `<span class="thumb">${esc(x.icon || 'ℹ️')}</span>`], ['ID', (x) => `<code>${esc(x.id)}</code>`], ['শিরোনাম / Title', (x) => nm(x, 'title')],
    ['বিভাগ / Group', (x) => dash(x.group)], ['অবস্থা / Status', (x) => (x.hidden ? '🙈 Hidden' : INFO.some((y) => y.id === x.id) ? '✏️ Edited built-in' : '✅ Custom')]] };
const uniq = (arr, k) => [...new Set(arr.map((x) => x[k]).filter(Boolean))];
const FILE_MAX = 700 * 1024;

const NAV_SCOUTS = [['team', '👥 টিম'], ['patrols', '🚩 উপদল'], ['members', '🧑‍🤝‍🧑 সদস্য'], ['honors', '🏅 স্কাউট স্পটলাইট'], ['attendance', '✅ অংশগ্রহণ / Participation']];
const NAV_ADMIN = [
  ['সারসংক্ষেপ', [['dashboard', '📊 ড্যাশবোর্ড']]],
  ['স্কাউট / Scouts', NAV_SCOUTS],
  ['কনটেন্ট / Content', [['notices', '📢 নোটিশ'], ['activities', '🏕️ কার্যক্রম'], ['achievements', '🏆 অর্জন'], ['gallery', '🖼️ গ্যালারি'], ['downloads', '📥 ডাউনলোড সেন্টার'], ['lessons', '📘 স্কাউটিং শিখুন'], ['info', 'ℹ️ বিস্তারিত তথ্য']]],
  ['ইনবক্স / Inbox', [['applications', '📝 যোগদানের আবেদন'], ['feedback', '💬 মতামত / Feedback'], ['gallerySubmissions', '📸 গ্যালারি জমা / Photo submissions']]]
];
// Super Admin sees everything, including site-wide settings, user management and backup.
const NAV_SUPER = [
  NAV_ADMIN[0],
  ['তথ্য / Info', [['site', '🌐 ওয়েবসাইট'], ['school', '🏫 বিদ্যালয়'], ['unit', '⚜️ স্কাউট ইউনিট'], ['scouting', '📜 মূলমন্ত্র, ব্যাজ ও দক্ষতা'], ['contact', '📞 যোগাযোগ']]],
  ...NAV_ADMIN.slice(1),
  ['ব্যবস্থাপনা / Management', [['users', '👥 সদস্য অ্যাকাউন্ট / Users']]],
  ['টুলস / Tools', [['privacy', '🔒 গোপনীয়তা নীতি'], ['backup', '💾 ব্যাকআপ']]]
];
const navFor = () => (myRole === 'superadmin' ? NAV_SUPER : NAV_ADMIN);
// Tabs reserved for the Super Admin (site-wide settings, users, backup).
const SA_TABS = ['users', 'site', 'school', 'unit', 'scouting', 'contact', 'privacy', 'backup'];

// ---------- UI helpers ----------
function toast(msg, err = false) {
  const el = $('#toast'); el.textContent = msg; el.classList.toggle('err', err); el.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove('show'), 3200);
}
const busy = (on) => $('#busy').classList.toggle('show', on);
async function run(fn, okMsg) {
  busy(true);
  try { await fn(); if (okMsg) toast(okMsg); return true; }
  catch (e) { console.error(e); toast('❌ ' + friendly(e), true); return false; }
  finally { busy(false); }
}
function friendly(e) {
  const c = e?.code || '';
  if (c.includes('permission-denied')) return 'Permission denied — this account is not an admin, or security rules are not deployed.';
  if (c.includes('invalid-credential') || c.includes('wrong-password') || c.includes('user-not-found')) return 'ভুল ইমেইল বা পাসওয়ার্ড / Wrong email or password';
  if (c.includes('too-many-requests')) return 'Too many attempts. Please try again later.';
  if (c.includes('network')) return 'Network error. Check your internet connection.';
  return e?.message || String(e);
}

function fieldHTML(fd, v) {
  const id = 'f_' + fd.k;
  const full = fd.full || fd.type === 'image' && fd.full ? ' full' : '';
  const hint = fd.hint ? `<div class="hint">${esc(fd.hint)}</div>` : '';
  v = v ?? '';
  switch (fd.type) {
    case 'textarea':
      return `<div class="field${full}"><label for="${id}">${esc(fd.l)}</label><textarea id="${id}" name="${fd.k}"${fd.rows ? ` rows="${fd.rows}" style="min-height:${fd.rows * 1.6}em"` : ''}>${esc(v)}</textarea>${hint}</div>`;
    case 'select':
      return `<div class="field${full}"><label for="${id}">${esc(fd.l)}</label><select id="${id}" name="${fd.k}">
        ${fd.opts().map(([ov, ol]) => `<option value="${esc(ov)}" ${String(ov) === String(v) ? 'selected' : ''}>${esc(ol)}</option>`).join('')}</select>${hint}</div>`;
    case 'checkbox':
      return `<div class="field check${full}"><label><input type="checkbox" name="${fd.k}" ${v ? 'checked' : ''}> ${esc(fd.l)}</label>${hint}</div>`;
    case 'image':
      const prev = (typeof fd.prev === 'function' ? fd.prev() : '') || v || '';
      return `<div class="field${full}"><label>${esc(fd.l)}</label><div class="img-field">
        <div class="img-prev" data-prev="${fd.k}">${prev ? `<img src="${esc(prev)}" alt="">` : 'ছবি নেই<br>No image'}</div>
        <div><input type="file" accept="image/*" data-img="${fd.k}" data-max="${fd.max || 1200}" data-png="${fd.png ? 1 : ''}">
        <input type="hidden" name="${fd.k}" value="${esc(v)}">
        <div style="margin-top:8px"><button type="button" class="btn btn-light btn-sm" data-imgclear="${fd.k}">🗑️ ছবি সরান / Remove</button></div>${hint}</div>
      </div></div>`;
    case 'file': {
      const it = modalCtx?.item || {};
      return `<div class="field${full}"><label>${esc(fd.l)}</label>
        <div class="file-field"><input type="file" data-file="${fd.k}">
        <input type="hidden" name="${fd.k}" value="${esc(v)}">
        <div class="file-cur" data-filecur>${v ? `📄 <b>${esc(it.fileName || 'file')}</b> ${it.fileSize ? `(${Math.round(it.fileSize / 1024)} KB)` : ''} <button type="button" class="btn btn-light btn-sm" data-fileclear>🗑️ Remove</button>` : '<span class="muted">কোনো ফাইল নেই / No file</span>'}</div>${hint}</div></div>`;
    }
    case 'color':
      return `<div class="field${full}"><label for="${id}">${esc(fd.l)}</label><input id="${id}" type="color" name="${fd.k}" value="${esc(v || '#0a6b1f')}">${hint}</div>`;
    default:
      const dl = fd.list ? fd.list() : null;
      return `<div class="field${full}"><label for="${id}">${esc(fd.l)}</label><input id="${id}" type="${fd.type}" name="${fd.k}" value="${esc(v)}" ${fd.type === 'number' ? 'step="any"' : ''} ${dl ? `list="${id}_dl" autocomplete="off"` : ''}>${dl ? `<datalist id="${id}_dl">${dl.map((o) => `<option value="${esc(o)}">`).join('')}</datalist>` : ''}${hint}</div>`;
  }
}

function collect(form, fields) {
  const o = {};
  for (const fd of fields) {
    const el = form.elements[fd.k]; if (!el) continue;
    if (fd.type === 'checkbox') o[fd.k] = el.checked;
    else if (fd.type === 'number') o[fd.k] = el.value === '' ? '' : Number(el.value);
    else o[fd.k] = el.value.trim();
  }
  return o;
}

// Compress an image file → data URL (stored in Firestore, free tier friendly)
function compress(file, max, png) {
  return new Promise((res, rej) => {
    if (!file.type.startsWith('image/')) return rej(new Error('Please choose an image file.'));
    const img = new Image(); const url = URL.createObjectURL(file);
    img.onload = () => {
      let w = img.naturalWidth, h = img.naturalHeight;
      const s = Math.min(1, max / Math.max(w, h)); w = Math.round(w * s); h = Math.round(h * s);
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const ctx = c.getContext('2d');
      if (!png) { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h); }
      ctx.drawImage(img, 0, 0, w, h);
      let out, q = 0.8;
      if (png) { out = c.toDataURL('image/png'); if (out.length > 600000) out = c.toDataURL('image/webp', 0.9); }
      else { out = c.toDataURL('image/jpeg', q); while (out.length > 650000 && q > 0.35) { q -= 0.1; out = c.toDataURL('image/jpeg', q); } }
      URL.revokeObjectURL(url);
      if (out.length > 950000) return rej(new Error('Image is too large even after compression. Please use a smaller photo.'));
      res(out);
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('Could not read this image.')); };
    img.src = url;
  });
}

document.addEventListener('change', async (e) => {
  const inp = e.target.closest('input[data-img]'); if (!inp || !inp.files[0]) return;
  const form = inp.closest('form'), k = inp.dataset.img;
  busy(true);
  try {
    const data = await compress(inp.files[0], +inp.dataset.max, !!inp.dataset.png);
    form.elements[k].value = data;
    form.querySelector(`[data-prev="${k}"]`).innerHTML = `<img src="${data}" alt="">`;
    toast(`✅ ছবি প্রস্তুত (${Math.round(data.length / 1024)} KB) — Save করুন`);
  } catch (err) { toast('❌ ' + err.message, true); inp.value = ''; }
  finally { busy(false); }
});
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-imgclear]'); if (!b) return;
  const form = b.closest('form'), k = b.dataset.imgclear;
  form.elements[k].value = '';
  form.querySelector(`[data-prev="${k}"]`).innerHTML = 'ছবি নেই<br>No image';
  const fi = form.querySelector(`input[data-img="${k}"]`); if (fi) fi.value = '';
});

// ---------- Download Center file picking ----------
let pendingFile = null; // { data, name, type, size } — uploaded on Save
document.addEventListener('change', (e) => {
  const inp = e.target.closest('input[data-file]'); if (!inp || !inp.files[0]) return;
  const file = inp.files[0];
  if (file.size > FILE_MAX) { toast(`❌ ফাইলটি বড় (${Math.round(file.size / 1024)} KB)। সর্বোচ্চ ৭০০ KB — Google Drive লিংক ব্যবহার করুন। / File too large (max 700 KB).`, true); inp.value = ''; return; }
  const r = new FileReader();
  r.onload = () => {
    pendingFile = { data: r.result, name: file.name, type: file.type || 'application/octet-stream', size: file.size };
    inp.closest('.field').querySelector('[data-filecur]').innerHTML = `🆕 <b>${esc(file.name)}</b> (${Math.round(file.size / 1024)} KB) — Save করুন`;
  };
  r.onerror = () => toast('❌ Could not read file', true);
  r.readAsDataURL(file);
});
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-fileclear]'); if (!b) return;
  const fld = b.closest('.field'); fld.querySelector('input[type=hidden]').value = ''; pendingFile = null;
  fld.querySelector('[data-filecur]').innerHTML = '<span class="muted">কোনো ফাইল সরানো হবে / File will be removed on Save</span>';
});

// ---------- screens ----------
function renderLogin(err = '') {
  const s = D?.settings || DB.SEED.settings;
  root.innerHTML = `<div class="login-wrap"><form class="login-card" id="loginForm">
    <div class="m-lg-badge">${logoHTML(s)}</div>
    <h1>অ্যাডমিন লগইন</h1><p class="sub">${esc(s.site.name_en || '')} · Admin Login</p>
    ${isLocal() ? `<div class="alert warn">⚠️ <b>ডেমো মোড / Demo mode:</b> Firebase এখনো যুক্ত হয়নি। যেকোনো ইমেইল/পাসওয়ার্ড দিয়ে লগইন করা যাবে, পরিবর্তন শুধু এই ব্রাউজারে সংরক্ষিত হবে।<br><small>Firebase is not connected yet — any email/password works and changes are saved only in this browser. See README.md.</small></div>` : ''}
    ${err ? `<div class="alert err">${esc(err)}</div>` : ''}
    <div class="field"><label>ইমেইল / Email</label><input name="email" type="email" required autocomplete="username" placeholder="${isLocal() ? 'admin@demo.com' : ''}"></div>
    <div class="field"><label>পাসওয়ার্ড / Password</label><input name="password" type="password" required autocomplete="current-password"></div>
    <button class="btn btn-green" style="width:100%">🔐 লগইন / Login</button>
    ${!isLocal() ? `<p style="text-align:center;margin-top:12px"><a href="#" id="forgot" style="color:var(--red);font-weight:600;font-size:.9rem">পাসওয়ার্ড ভুলে গেছেন? / Forgot password?</a></p>` : ''}
    <p style="text-align:center;margin-top:10px"><a href="index.html" class="muted" style="font-size:.9rem">← ওয়েবসাইটে ফিরে যান / Back to website</a></p>
    <p class="dev-credit">Developed by <b>RATUL ADHIKARY</b> · BSID: ZC1977</p>
  </form></div>`;
  $('#loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    busy(true);
    try { await DB.login(fd.get('email'), fd.get('password')); }
    catch (er) { busy(false); renderLogin(friendly(er)); }
  });
  readyNow();
  $('#forgot')?.addEventListener('click', async (e) => {
    e.preventDefault();
    const email = $('#loginForm').elements.email.value.trim();
    if (!email) return toast('প্রথমে ইমেইল লিখুন / Enter your email first', true);
    await run(() => DB.resetPassword(email), '📧 Password reset email sent');
  });
}

function renderNotAdmin() {
  root.innerHTML = `<div class="login-wrap"><div class="login-card">
    <div class="m-lg-badge">${logoHTML(D?.settings)}</div><h1>অনুমতি নেই / Access denied</h1>
    <div class="alert err" style="margin-top:14px">এই অ্যাকাউন্টটি অ্যাডমিন নয়। / This account is not an admin.</div>
    <p class="muted" style="font-size:.9rem">এই অ্যাকাউন্টে এখনো কোনো রোল নেই। সুপার অ্যাডমিন অ্যাডমিন প্যানেলের <b>👥 Users</b> ট্যাব থেকে অ্যাকাউন্ট তৈরি ও রোল নির্ধারণ করেন — কোনো পাবলিক সাইনআপ নেই। / This account has no role yet. The Super Admin creates accounts and assigns roles in the <b>👥 Users</b> tab — there is no public signup. (Legacy admins: a Firestore <b>admins</b> document with this UID as the Document ID also grants access.)</p>
    <div class="alert ok" style="margin-top:10px"><code>${esc(user.uid)}</code></div>
    <p class="muted" style="font-size:.85rem;margin-bottom:14px">Signed in as ${esc(user.email || '')}</p>
    <button class="btn btn-red" style="width:100%" id="logout">লগআউট / Logout</button>
  </div></div>`;
  $('#logout').onclick = () => DB.logout();
  readyNow();
}

function renderSetup(err = '') {
  const s = D?.settings || DB.SEED.settings;
  root.innerHTML = `<div class="login-wrap"><form class="login-card" id="saForm" style="width:min(560px,100%)">
    <div class="m-lg-badge">${logoHTML(s)}</div>
    <h1>🏆 সুপার অ্যাডমিন সেটআপ</h1><p class="sub">One-time Super Admin setup</p>
    <div class="alert ok">এই সাইটে এখনো কোনো সুপার অ্যাডমিন নেই। প্রথম সুপার অ্যাডমিন নিবন্ধন করতে সেটআপ কোড লাগবে — কোডটি শুধু ডেভেলপার জানেন। একবার সেটআপ সম্পন্ন হলে এই স্ক্রিন আর কখনো দেখা যাবে না।<br><small>No Super Admin exists yet. Claiming the first Super Admin requires the one-time setup code (known only to the developer). This screen disappears forever once setup is complete.</small></div>
    ${err ? `<div class="alert err">${esc(err)}</div>` : ''}
    <div class="field"><label>আপনার নাম / Your full name</label><input name="name" required maxlength="120" value="${esc(user.displayName || '')}"></div>
    <div class="field"><label>সেটআপ কোড / Setup code</label><input name="code" required autocomplete="off" placeholder="BSID"></div>
    <button class="btn btn-green" style="width:100%">🏆 সুপার অ্যাডমিন হিসেবে নিবন্ধন / Claim Super Admin</button>
    <p style="text-align:center;margin-top:10px"><a href="#" id="saLogout" class="muted" style="font-size:.9rem">লগআউট / Logout</a></p>
    <p class="dev-credit">Developed by <b>RATUL ADHIKARY</b> · BSID: ZC1977</p>
  </form></div>`;
  $('#saLogout').onclick = () => DB.logout();
  $('#saForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    busy(true);
    try {
      await DB.claimSuperAdmin(String(fd.get('name')).trim(), String(fd.get('code')).trim(), SUPER_ADMIN_SETUP_CODE);
      myRole = 'superadmin'; await reload(); tab = 'dashboard'; tabStack = []; renderApp();
      toast('🏆 সুপার অ্যাডমিন সেটআপ সম্পন্ন / Super Admin setup complete');
    } catch (er) { renderSetup(friendly(er)); }
    finally { busy(false); }
  });
  readyNow();
}

function renderInit() {
  root.innerHTML = `<div class="login-wrap"><div class="login-card" style="width:min(560px,100%)">
    <div class="m-lg-badge">${logoHTML(D.settings)}</div><h1>প্রথমবার সেটআপ / First-time setup</h1>
    <p class="sub">Firestore database is empty.</p>
    <div class="alert ok">নিচের বাটনে চাপ দিলে বিদ্যালয়, স্কাউট ইউনিট, টিম, ৪টি উপদল ও উপদল নেতাদের তথ্য ডাটাবেসে যুক্ত হবে। এরপর সবকিছু অ্যাডমিন প্যানেল থেকে এডিট করা যাবে।<br><small>This uploads the initial school, scout unit, team, 4 patrols and patrol leaders data. Everything can be edited afterwards.</small></div>
    <button class="btn btn-green" style="width:100%" id="seedBtn">🚀 প্রাথমিক তথ্য আপলোড / Upload initial data</button>
    <button class="btn btn-light" style="width:100%;margin-top:10px" id="logout">লগআউট / Logout</button>
  </div></div>`;
  $('#logout').onclick = () => DB.logout();
  $('#seedBtn').onclick = async () => {
    const ok = await run(() => DB.importAll(DB.SEED), '✅ Initial data uploaded');
    if (ok) { D = await DB.loadAll(); renderApp(); }
  };
  readyNow();
}

function renderApp() {
  root.innerHTML = `<div class="adm">
    <aside class="adm-side" id="side" aria-label="Admin navigation">
      <div class="sb-brand">${logoHTML(D.settings)}<div><strong>GKUI Admin</strong><small>${isLocal() ? '🟡 Demo mode' : '🟢 Firebase connected'}</small></div></div>
      <nav>${navFor().map(([g, items]) => `<div class="grp">${g}</div>` + items.map(([k, l]) => `<button data-tab="${k}">${l}</button>`).join('')).join('')}</nav>
      <div class="sb-foot"><a href="index.html" target="_blank" rel="noopener">🌐 ওয়েবসাইট দেখুন</a><button id="logout">⎋ লগআউট / Logout</button><small class="dev-credit">Developed by RATUL ADHIKARY · BSID: ZC1977</small></div>
    </aside>
    <main class="adm-main">
      <div class="adm-top"><div style="display:flex;gap:10px;align-items:center;min-width:0"><button class="btn btn-light btn-sm adm-back-btn" id="admBack" type="button" aria-label="পেছনে / Back" title="পেছনে / Back">←</button>
        <button class="btn btn-light btn-sm adm-menu-btn" id="sideBtn" aria-label="Menu">☰</button>
        <div class="adm-tt">${logoHTML(D.settings, 'adm-tt-logo')}<div class="adm-tt-txt"><h1 id="tabTitle"></h1><small>GKUI Scout Unit · নিয়ন্ত্রণ কেন্দ্র / Control Center</small></div></div></div>
        <div class="who"><span class="who-av">${esc((user.email || 'A')[0].toUpperCase())}</span><span>${esc(user.email || '')} ${myRole === 'superadmin' ? '<span class="role-badge rb-superadmin">SA</span>' : myRole === 'admin' ? '<span class="role-badge rb-admin">ADMIN</span>' : ''}</span></div></div>
      ${isLocal() ? `<div class="alert warn">⚠️ ডেমো মোড: পরিবর্তন শুধু এই ব্রাউজারে সংরক্ষিত হচ্ছে। সবার জন্য প্রকাশ করতে README.md অনুযায়ী Firebase যুক্ত করুন। / Demo mode — changes are saved only in this browser. Connect Firebase (see README.md) to publish.</div>` : ''}
      <div id="content"></div>
    </main></div>`;
  $('#logout').onclick = () => DB.logout();
  $('#sideBtn').onclick = () => $('#side').classList.toggle('open');
  $('#admBack').onclick = admBack;
  $('#side nav').addEventListener('click', (e) => {
    const b = e.target.closest('[data-tab]'); if (!b) return;
    $('#side').classList.remove('open'); setTab(b.dataset.tab);
  });
  $('#content').addEventListener('click', onContentClick);
  renderTab();
  readyNow();
  document.getElementById("bootNote")?.remove();
}

async function reload() { D = await DB.loadAll(); }

function renderTab() {
  if (SA_TABS.includes(tab) && myRole !== 'superadmin') { tab = 'dashboard'; tabStack = []; }
  document.querySelectorAll('#side [data-tab]').forEach((b) => b.classList.toggle('on', b.dataset.tab === tab));
  $('#admBack').classList.toggle('hidden', tab === 'dashboard' && !tabStack.length);
  const c = $('#content');
  if (tab === 'dashboard') { $('#tabTitle').textContent = '📊 ড্যাশবোর্ড / Dashboard'; c.innerHTML = dashboardHTML(); }
  else if (tab === 'feedback') { $('#tabTitle').textContent = '💬 মতামত / Feedback'; renderFeedback(); }
  else if (tab === 'gallerySubmissions') { $('#tabTitle').textContent = '📸 গ্যালারি জমা / Photo submissions'; renderPhotoSubs(); }
  else if (tab === 'applications') { $('#tabTitle').textContent = '📝 যোগদানের আবেদন / Join Applications'; renderApplications(); }
  else if (tab === 'backup') { $('#tabTitle').textContent = '💾 ব্যাকআপ / Backup'; c.innerHTML = backupHTML(); bindBackup(); }
  else if (tab === 'users') { $('#tabTitle').textContent = COLS.users.title; c.innerHTML = usersHTML(); bindUsers(); }
  else if (SETTINGS[tab]) { $('#tabTitle').textContent = SETTINGS[tab].title; c.innerHTML = settingsHTML(tab); bindSettings(tab); }
  else if (COLS[tab]) { $('#tabTitle').textContent = COLS[tab].title; c.innerHTML = listHTML(tab); }
  window.scrollTo(0, 0);
}

function dashboardHTML() {
  const card = (n, l, k, ico) => `<button class="dash-card" data-go="${k}"><span class="dc-ico">${ico || '📊'}</span><b>${esc(num(n))}</b><span>${l}</span></button>`;
  return `<div class="dash-grid">
    ${card(D.settings.unit.activeMembers ?? '—', 'সক্রিয় সদস্য (পরিসংখ্যান)', 'unit', '⚜️')}
    ${card(D.patrols.length, 'উপদল / Patrols', 'patrols', '🚩')}
    ${card(D.members.length, 'তালিকাভুক্ত সদস্য / Listed Members', 'members', '🧑‍🤝‍🧑')}
    ${card(D.team.length, 'টিম / Team', 'team', '👥')}
    ${card(D.notices.length, 'নোটিশ / Notices', 'notices', '📢')}
    ${card(D.activities.length, 'কার্যক্রম / Activities', 'activities', '🏕️')}
    ${card(D.achievements.length, 'অর্জন / Achievements', 'achievements', '🏆')}
    ${card(D.gallery.length, 'ছবি / Photos', 'gallery', '🖼️')}
    ${card(D.downloads.length, 'ডাউনলোড / Downloads', 'downloads', '📥')}
    ${myRole === 'superadmin' ? card((D.users || []).length, 'অ্যাকাউন্ট / Accounts', 'users', '👥') : ''}
    ${card((D.attendance || []).length, 'অংশগ্রহণ রেকর্ড / Participation', 'attendance', '✅')}
    ${card(D.honors.length, 'স্পটলাইট / Spotlight', 'honors', '🏅')}
    ${card(D.lessons.length || LESSONS.length, 'স্কাউটিং শিখুন / Lessons', 'lessons', '📘')}
    ${card(INFO.length + (D.info || []).filter((x) => !INFO.some((y) => y.id === x.id)).length, 'বিস্তারিত তথ্য / Detail pages', 'info', 'ℹ️')}
  </div>
  <div class="panel" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
    <div><h2 style="margin:0">📝 যোগদানের আবেদন / Join applications</h2><p class="muted" style="font-size:.88rem">ওয়েবসাইটের “যোগ দিন” ফর্ম থেকে আসা আবেদন দেখুন। / Review applications from the website.</p></div>
    <button class="btn btn-red btn-sm" data-go="applications">📝 আবেদন দেখুন / View</button></div>
  <div class="panel"><h2>⚡ দ্রুত কাজ / Quick actions</h2>
    <div class="btns" style="margin-top:0">
      <button class="btn btn-green btn-sm" data-quick="members">➕ সদস্য যোগ / Add member</button>
      <button class="btn btn-red btn-sm" data-quick="notices">➕ নোটিশ / Add notice</button>
      <button class="btn btn-green btn-sm" data-quick="activities">➕ কার্যক্রম / Add activity</button>
      <button class="btn btn-red btn-sm" data-quick="gallery">➕ ছবি আপলোড / Upload photo</button>
    </div></div>
  <div class="panel"><h2>ℹ️ তথ্য বাকি আছে / Information not provided yet</h2>
    ${missingList()}</div>`;
}

function missingList() {
  const u = D.settings.unit, c = D.settings.contact, s = D.settings.school;
  const miss = [];
  if (blank(u.established)) miss.push(['unit', 'ইউনিট প্রতিষ্ঠাকাল / Unit establishment year']);
  if (blank(u.regNo)) miss.push(['unit', 'রেজিস্ট্রেশন নম্বর / Registration number']);
  if (blank(u.history_bn) && blank(u.history_en)) miss.push(['unit', 'ইতিহাস / History']);
  if (blank(u.committee_bn) && blank(u.committee_en)) miss.push(['unit', 'কমিটি / Committee']);
  if (blank(s.about_bn) && blank(s.about_en)) miss.push(['school', 'বিদ্যালয় সম্পর্কে / About school']);
  if (blank(c.email)) miss.push(['contact', 'ইমেইল / Email']);
  if (blank(c.facebook)) miss.push(['contact', 'ফেসবুক পেজ / Facebook page']);
  if (!D.activities.length) miss.push(['activities', 'কার্যক্রম / Activities']);
  if (!D.achievements.length) miss.push(['achievements', 'অর্জন / Achievements']);
  if (!D.gallery.length) miss.push(['gallery', 'গ্যালারি ছবি / Gallery photos']);
  if (!D.settings.site.logo) miss.push(['site', 'লোগো (অ্যাডমিনে আপলোড হয়নি) / Logo not uploaded in admin']);
  if (!miss.length) return '<p class="muted">✅ সব তথ্য যুক্ত হয়েছে! / All set.</p>';
  return `<div class="btns" style="margin-top:0">${miss.map(([k, l]) => `<button class="btn btn-light btn-sm" data-go="${k}">✏️ ${l}</button>`).join('')}</div>`;
}

// ---------- users management (super admin only) ----------
function genPw() {
  const chars = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const a = new Uint32Array(10); crypto.getRandomValues(a);
  return Array.from(a, (v) => chars[v % chars.length]).join('') + '7a';
}
function usersHTML() {
  const users = D.users || [];
  const pName = (id) => { const p = D.patrols.find((y) => y.id === id); return p ? esc(`${p.icon || ''} ${p.name_bn || p.name_en || ''}`) : '<span class="muted">—</span>'; };
  const badge = (r) => (r === 'superadmin' ? '<span class="role-badge rb-superadmin">SUPER ADMIN</span>' : r === 'admin' ? '<span class="role-badge rb-admin">ADMIN</span>' : '<span class="role-badge rb-member">MEMBER</span>');
  const stt = (x) => (x.status === 'active' ? '<span class="at-badge at-p">✅ Active</span>' : x.status === 'pending' ? '<span class="at-badge at-e">⏳ Pending</span>' : '<span class="at-badge at-a">⛔ Disabled</span>');
  const head = '<tr><th></th><th>নাম / Name</th><th>রোল / Role</th><th>প্রোফাইল</th><th>উপদল</th><th>অবস্থা</th><th></th></tr>';
  const row = (x) => `<tr>
    <td><span class="thumb">${esc((x.name || x.email || '?')[0].toUpperCase())}</span></td>
    <td><b>${esc(x.name || '')}</b>${x.mustChangePassword ? ' <small class="muted" title="প্রথম লগইনে পাসওয়ার্ড বদলাতে হবে / must change password at first login">🔒</small>' : ''}<br><small class="muted">${esc(x.email || '')}</small></td>
    <td>${badge(x.role)}</td>
    <td>${x.memberId ? memberName(x.memberId) : '<span class="muted">—</span>'}</td>
    <td>${pName(x.patrolId)}</td>
    <td>${stt(x)}</td>
    <td class="acts">${x.role === 'superadmin'
      ? '<span class="muted" title="সুপার অ্যাডমিন অ্যাকাউন্ট এখান থেকে পরিবর্তনযোগ্য নয় / Super Admin account is protected">🔒</span>'
      : `${x.status === 'pending' ? `<button class="icon-btn e" data-uapprove="${esc(x.id)}" title="অনুমোদন / Approve">✅</button>` : ''}
        <button class="icon-btn e" data-utoggle="${esc(x.id)}" title="${x.status === 'disabled' ? 'সক্রিয় করুন / Enable' : 'নিষ্ক্রিয় করুন / Disable'}">${x.status === 'disabled' ? '▶️' : '⛔'}</button>
        <button class="icon-btn e" data-urole="${esc(x.id)}" data-to="${x.role === 'admin' ? 'member' : 'admin'}" title="রোল বদলান / Switch role">🛡️</button>
        <button class="icon-btn e" data-upwreset="${esc(x.id)}" title="পাসওয়ার্ড রিসেট ইমেইল / Password-reset email">🔑</button>
        <button class="icon-btn d" data-udel="${esc(x.id)}" title="রেকর্ড মুছুন / Delete record">🗑️</button>`}</td></tr>`;
  return `
    ${isLocal() ? `<div class="alert warn">⚠️ ডেমো মোড: অ্যাকাউন্ট শুধু এই ব্রাউজারে তৈরি হবে (আসল Firebase Auth অ্যাকাউন্ট নয়)। / Demo mode — accounts exist only in this browser, not in Firebase Auth.</div>` : ''}
    <div class="panel" id="cuPanel">
      <h2>➕ নতুন অ্যাকাউন্ট তৈরি / Create a new account</h2>
      <p class="muted" style="font-size:.87rem">নিয়ন্ত্রিত ব্যবস্থা — কোনো পাবলিক সাইনআপ নেই, শুধু সুপার অ্যাডমিন অ্যাকাউন্ট তৈরি করেন। সাময়িক পাসওয়ার্ড কোথাও সংরক্ষিত হয় না; তৈরির সময় একবার দেখানো হয় এবং সদস্য প্রথম লগইনে নিজের পাসওয়ার্ড সেট করে। / Controlled system — no public signup; only the Super Admin creates accounts. The temporary password is never stored: it is shown once, and the member sets a new password at first login.</p>
      <form id="cuForm" class="form-grid" style="margin-top:10px">
        <div class="field"><label>পূর্ণ নাম / Full name *</label><input id="cu-name" required maxlength="120"></div>
        <div class="field"><label>ইমেইল / Email *</label><input id="cu-email" type="email" required autocomplete="off"></div>
        <div class="field"><label>সাময়িক পাসওয়ার্ড / Temporary password *</label>
          <div style="display:flex;gap:8px"><input id="cu-pw" required minlength="6" autocomplete="off" style="flex:1;min-width:0"><button type="button" class="btn btn-light btn-sm" id="cu-gen" title="অটো-জেনারেট / Auto-generate">🎲</button></div></div>
        <div class="field"><label>রোল / Role</label><select id="cu-role"><option value="member">👤 Member (স্কাউট)</option><option value="admin">🛡️ Admin (ইউনিট লিডার)</option></select></div>
        <div class="field"><label>সদস্য প্রোফাইল লিংক / Link to member profile</label><select id="cu-member"><option value="">— লিংক নেই / No link —</option>${D.members.map((m) => `<option value="${esc(m.id)}">${esc(m.name_bn || m.name_en || m.id)}</option>`).join('')}</select></div>
        <div class="field"><label>উপদল / Patrol</label><select id="cu-patrol"><option value="">— নেই / None —</option>${D.patrols.map((p) => `<option value="${esc(p.id)}">${esc(`${p.icon || ''} ${p.name_bn || p.name_en || ''}`)}</option>`).join('')}</select></div>
      </form>
      <button class="btn btn-green" id="cuSubmit" style="margin-top:12px">👥 অ্যাকাউন্ট তৈরি করুন / Create account</button>
    </div>
    ${users.some((x) => x.status === 'pending') ? `<div class="panel"><h2>⏳ অনুমোদনের অপেক্ষায় / Pending approval</h2><div class="tbl-wrap"><table class="tbl"><thead>${head}</thead><tbody>${users.filter((x) => x.status === 'pending').map(row).join('')}</tbody></table></div></div>` : ''}
    <div class="panel"><h2>👥 সব অ্যাকাউন্ট / All accounts — ${num(users.length)}</h2>
    ${users.length ? `<div class="tbl-wrap"><table class="tbl"><thead>${head}</thead><tbody>${users.map(row).join('')}</tbody></table></div>` : '<div class="empty">📭 এখনো কোনো অ্যাকাউন্ট নেই — উপরের ফর্ম থেকে তৈরি করুন। / No accounts yet — create one above.</div>'}</div>`;
}
function bindUsers() {
  $('#cu-gen').addEventListener('click', () => { $('#cu-pw').value = genPw(); });
  $('#cuSubmit').addEventListener('click', async () => {
    const f = $('#cuForm');
    if (!f.reportValidity()) return;
    const name = $('#cu-name').value.trim(), email = $('#cu-email').value.trim(), pw = $('#cu-pw').value;
    busy(true);
    try {
      const uid = await DB.createAuthUser(email, pw);
      await DB.saveUserDoc(uid, { uid, email, name, role: $('#cu-role').value, memberId: $('#cu-member').value, patrolId: $('#cu-patrol').value, status: 'active', mustChangePassword: true, note: '', createdAt: new Date().toISOString() });
      await reload(); renderTab();
      showOneTimePw(email, pw);
    } catch (er) { toast('❌ ' + friendly(er), true); }
    finally { busy(false); }
  });
}
function showOneTimePw(email, pw) {
  const div = document.createElement('div');
  div.className = 'panel otp-panel';
  div.innerHTML = `<h2>🔐 সাময়িক পাসওয়ার্ড — শুধু একবার / Temporary password — shown only once</h2>
    <div class="alert ok" style="font-size:1.05rem"><b>${esc(email)}</b> &nbsp;→&nbsp; <code class="otpw">${esc(pw)}</code></div>
    <p class="muted" style="font-size:.87rem">এই পাসওয়ার্ড আর কোথাও সংরক্ষিত বা দেখানো হবে না। এখনই কপি করে সদস্যকে দিন — প্রথম লগইনে সে নিজের পাসওয়ার্ড সেট করবে। / This password is never stored or shown again. Copy it now — the member sets a new password at first login.</p>
    <div class="btns" style="margin-top:8px"><button class="btn btn-green btn-sm" id="otCopy">📋 কপি / Copy</button><button class="btn btn-light btn-sm" id="otClose">✔️ বন্ধ / Close</button></div>`;
  const c = $('#content'); c.insertBefore(div, c.firstChild);
  div.querySelector('#otCopy').onclick = async () => { try { await navigator.clipboard.writeText(email + ' / ' + pw); toast('📋 কপি হয়েছে / Copied'); } catch { toast('ম্যানুয়ালি কপি করুন / Copy manually', true); } };
  div.querySelector('#otClose').onclick = () => div.remove();
}

function settingsHTML(key) {
  const def = SETTINGS[key], v = D.settings[key] || {};
  return `<form class="panel" id="setForm"><div class="form-grid">${def.fields.map((fd) => fieldHTML(fd, v[fd.k])).join('')}</div>
    <p class="muted" style="font-size:.85rem;margin:6px 0 14px">অজানা তথ্য ফাঁকা রাখুন — ওয়েবসাইটে “—” দেখাবে। / Leave unknown fields blank.</p>
    <button class="btn btn-green" type="submit">💾 সংরক্ষণ / Save</button></form>`;
}
function bindSettings(key) {
  $('#setForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const vals = collect(e.target, SETTINGS[key].fields);
    const next = { ...D.settings, [key]: { ...D.settings[key], ...vals } };
    const ok = await run(() => DB.saveSettings(next), '✅ সংরক্ষিত হয়েছে / Saved');
    if (ok) { D.settings = next; if (key === 'site') renderApp(); }
  });
}

function listHTML(col) {
  const def = COLS[col], items = D[col];
  return `<div class="panel">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px">
      <h2 style="margin:0">মোট / Total: ${num(items.length)}</h2>
      <span class="btns" style="margin:0">${col === 'lessons' ? `<button class="btn btn-light btn-sm" data-restore-lessons>♻️ ডিফল্ট বিষয়গুলো ফিরিয়ে আনুন / Restore default topics</button>` : ''}${col === 'info' ? `<button class="btn btn-light btn-sm" data-restore-info>♻️ বিল্ট-ইন পাতাগুলো এডিটের জন্য আনুন / Load built-in pages to edit</button>` : ''}
      <button class="btn btn-green btn-sm" data-add="${col}">➕ নতুন যোগ / Add ${def.single}</button></span></div>
    ${col === 'info' ? `<div class="empty" style="margin-bottom:12px;text-align:left">ℹ️ হোমপেজের প্রতিটি বিষয়ে (পরিসংখ্যান, বিদ্যালয়, ইউনিট, উপদল/পাখি, স্কাউটিং দক্ষতা) ক্লিক করলে এই পাতাগুলো খোলে। ওয়েবসাইটে বিল্ট-ইন ${num(INFO.length)}টি পাতা আছে; ${num(items.filter((x) => INFO.some((y) => y.id === x.id)).length)}টি এডিট করা হয়েছে। এডিট করতে “বিল্ট-ইন পাতাগুলো এডিটের জন্য আনুন” চাপুন। কোনো এডিট করা পাতা মুছলে বিল্ট-ইন লেখা ফিরে আসবে। নাম, সংখ্যা ইত্যাদি লাইভ তথ্য ওয়েবসাইট নিজেই যোগ করে। / ${INFO.length} built-in pages; deleting an edited one restores the built-in text.</div>` : ''}
    ${col === 'lessons' && !items.length ? `<div class="empty" style="margin-bottom:12px">ℹ️ এখনো ডাটাবেসে কোনো বিষয় নেই, তাই ওয়েবসাইটে বিল্ট-ইন ${num(LESSONS.length)}টি বিষয় দেখাচ্ছে। এডিট করতে “ডিফল্ট বিষয়গুলো ফিরিয়ে আনুন” চাপুন। / The site currently shows the ${LESSONS.length} built-in topics. Click “Restore default topics” to copy them here and edit.</div>` : ''}
    ${items.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr>${def.cols.map(([h]) => `<th>${h}</th>`).join('')}<th></th></tr></thead>
      <tbody>${items.map((x) => `<tr>${def.cols.map(([, fn]) => `<td>${fn(x)}</td>`).join('')}
        <td class="acts"><button class="icon-btn e" data-edit="${esc(x.id)}" title="Edit">✏️</button><button class="icon-btn d" data-del="${esc(x.id)}" title="Delete">🗑️</button></td></tr>`).join('')}</tbody></table></div>`
      : `<div class="empty">📭 এখনো কিছু যোগ করা হয়নি। / Nothing added yet.</div>`}
  </div>`;
}

async function onContentClick(e) {
  const go = e.target.closest('[data-go]'); if (go) return setTab(go.dataset.go);
  const q = e.target.closest('[data-quick]'); if (q) { setTab(q.dataset.quick); return openModal(tab); }
  const add = e.target.closest('[data-add]'); if (add) return openModal(add.dataset.add);
  if (e.target.closest('[data-restore-info]')) {
    const have = new Set((D.info || []).map((x) => x.id));
    const missing = INFO.filter((x) => !have.has(x.id));
    if (!missing.length) return toast('✅ সব বিল্ট-ইন পাতা আগে থেকেই আছে / All built-in pages already loaded');
    if (!confirm(`${missing.length}টি বিল্ট-ইন পাতা ডাটাবেসে কপি হবে, তারপর এডিট করতে পারবেন। চালিয়ে যাবেন? / Copy ${missing.length} built-in pages to edit?`)) return;
    return run(async () => { for (const x of missing) await DB.update('info', x.id, x); await reload(); renderTab(); }, '✅ পাতাগুলো যোগ হয়েছে / Pages loaded');
  }
  if (e.target.closest('[data-restore-lessons]')) {
    const have = new Set(D.lessons.map((x) => x.id));
    const missing = LESSONS.filter((x) => !have.has(x.id));
    if (!missing.length) return toast('✅ সব ডিফল্ট বিষয় আগে থেকেই আছে / All default topics already exist');
    if (!confirm(`${missing.length}টি ডিফল্ট বিষয় যোগ হবে (আপনার এডিট করা বিষয় বদলাবে না)। চালিয়ে যাবেন? / Add ${missing.length} default topics?`)) return;
    return run(async () => { for (const x of missing) await DB.update('lessons', x.id, x); await reload(); renderTab(); }, '✅ ডিফল্ট বিষয় যোগ হয়েছে / Default topics restored');
  }
  const ua = e.target.closest('[data-uapprove]');
  if (ua) { const x = (D.users || []).find((y) => y.id === ua.dataset.uapprove); if (x) { const ok = await run(() => DB.saveUserDoc(x.id, { status: 'active', mustChangePassword: true }), '✅ অনুমোদিত / Approved'); if (ok) { await reload(); renderTab(); } } return; }
  const ut = e.target.closest('[data-utoggle]');
  if (ut) { const x = (D.users || []).find((y) => y.id === ut.dataset.utoggle); if (x) { const to = x.status === 'disabled' ? 'active' : 'disabled'; if (to === 'disabled' && !confirm((x.name || x.email) + ' — অ্যাকাউন্ট নিষ্ক্রিয় করবেন? লগইন করতে পারবেন না। / Disable this account? Login will be blocked.')) return; const ok = await run(() => DB.saveUserDoc(x.id, { status: to }), to === 'active' ? '✅ সক্রিয় / Enabled' : '⛔ নিষ্ক্রিয় / Disabled'); if (ok) { await reload(); renderTab(); } } return; }
  const ur = e.target.closest('[data-urole]');
  if (ur) { const x = (D.users || []).find((y) => y.id === ur.dataset.urole); if (x) { const to = ur.dataset.to; if (!confirm('রোল পরিবর্তন / Change role: ' + (x.name || x.email) + ' → ' + (to === 'admin' ? 'Admin (ইউনিট লিডার)' : 'Member (স্কাউট)') + '?')) return; const ok = await run(() => DB.saveUserDoc(x.id, { role: to }), '🛡️ রোল পরিবর্তিত / Role updated'); if (ok) { await reload(); renderTab(); } } return; }
  const up = e.target.closest('[data-upwreset]');
  if (up) { const x = (D.users || []).find((y) => y.id === up.dataset.upwreset); if (x) { if (!confirm(x.email + ' — পাসওয়ার্ড রিসেট ইমেইল পাঠাবেন? / Send password-reset email?')) return; return run(() => DB.resetPassword(x.email), '📧 রিসেট ইমেইল পাঠানো হয়েছে / Reset email sent'); } return; }
  const ud = e.target.closest('[data-udel]');
  if (ud) { const x = (D.users || []).find((y) => y.id === ud.dataset.udel); if (x) { if (!confirm('"' + (x.name || x.email) + '" অ্যাকাউন্ট রেকর্ড মুছবেন? এই অ্যাকাউন্টে লগইন আর কাজ করবে না। / Delete this account record? Login will stop working.')) return; const ok = await run(() => DB.removeUserDoc(x.id), '🗑️ মুছে ফেলা হয়েছে / Deleted'); if (ok) { await reload(); renderTab(); } } return; }
  const ed = e.target.closest('[data-edit]'); if (ed) return openModal(tab, D[tab].find((x) => x.id === ed.dataset.edit));
  const del = e.target.closest('[data-del]');
  if (del) {
    const item = D[tab].find((x) => x.id === del.dataset.del); if (!item) return;
    const label = item.name_bn || item.name_en || (item.memberId ? D.members.find((m) => m.id === item.memberId)?.name_bn : '') || item.title_bn || item.title_en || item.caption_bn || item.caption_en || 'this item';
    if (!confirm(`মুছে ফেলবেন? / Delete "${label}"?`)) return;
    const ok = await run(async () => {
      await DB.remove(tab, item.id);
      if (tab === 'downloads' && item.fileId) await DB.removeFile(item.fileId).catch(console.warn);
      if (tab === 'members') for (const h of D.honors.filter((h) => h.memberId === item.id)) await DB.update('honors', h.id, { ...h, memberId: '', name_bn: h.name_bn || item.name_bn || '', name_en: h.name_en || item.name_en || '' });
      if (tab === 'members') for (const p of D.patrols.filter((p) => p.leaderId === item.id)) await DB.update('patrols', p.id, { ...p, leaderId: '' });
      if (tab === 'patrols') for (const m of D.members.filter((m) => m.patrolId === item.id)) await DB.update('members', m.id, { ...m, patrolId: '' });
    }, '🗑️ মুছে ফেলা হয়েছে / Deleted');
    if (ok) { await reload(); renderTab(); }
  }
}

// ---------- modal ----------
let modalCtx = null;
function openModal(col, item = null) {
  const def = COLS[col];
  modalCtx = { col, item }; pendingFile = null;
  $('#modalTitle').textContent = `${item ? '✏️ এডিট / Edit' : '➕ নতুন / Add'} ${def.single}`;
  $('#modalFields').innerHTML = def.fields.map((fd) => fieldHTML(fd, item ? item[fd.k] : (fd.k === 'date' && col === 'notices' ? new Date().toISOString().slice(0, 10) : ''))).join('');
  $('#modal').classList.add('show');
  setTimeout(() => $('#modalFields input:not([type=hidden]):not([type=file]), #modalFields textarea')?.focus(), 50);
}
function closeModal() { $('#modal').classList.remove('show'); modalCtx = null; }
$('#modal').addEventListener('click', (e) => { if (e.target.id === 'modal' || e.target.closest('[data-close]')) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('#modal').classList.contains('show')) closeModal(); });
$('#modalForm').addEventListener('submit', async (e) => {
  e.preventDefault(); if (!modalCtx) return;
  const { col, item } = modalCtx, def = COLS[col];
  const data = collect(e.target, def.fields);
  if (col === 'downloads' && !pendingFile && !data.fileId && !data.url) return toast('❌ একটি ফাইল আপলোড করুন অথবা লিংক দিন / Upload a file or add a link', true);
  if (def.need && !def.need.some((k) => !blank(data[k]))) {
    return toast(def.need.includes('image') ? '❌ একটি ছবি নির্বাচন করুন / Please choose a photo' : '❌ বাংলা অথবা ইংরেজি নাম/শিরোনাম দিন / Enter a name or title', true);
  }
  const ok = await run(async () => {
    if (col === 'downloads') {
      const oldId = item?.fileId || '';
      if (pendingFile) {
        data.fileId = await DB.saveFile(pendingFile);
        data.fileName = pendingFile.name; data.fileType = pendingFile.type; data.fileSize = pendingFile.size;
      } else if (!data.fileId) { data.fileName = ''; data.fileType = ''; data.fileSize = 0; }
      if (oldId && oldId !== data.fileId) await DB.removeFile(oldId).catch(console.warn);
    }
    if (item) await DB.update(col, item.id, { ...item, ...data });
    else await DB.add(col, data);
  }, '✅ সংরক্ষিত হয়েছে / Saved');
  if (ok) pendingFile = null;
  if (ok) { closeModal(); await reload(); renderTab(); }
});


// ---------- join applications ----------
const STATUS = [['new', '🆕 নতুন / New'], ['contacted', '📞 যোগাযোগ হয়েছে / Contacted'], ['accepted', '✅ গৃহীত / Accepted'], ['rejected', '❌ বাতিল / Rejected']];
let APPS = [];
async function renderApplications() {
  const c = $('#content');
  c.innerHTML = '<div class="loader" style="min-height:30vh"><div class="spin"></div></div>';
  try { APPS = await DB.listApplications(); }
  catch (e) { c.innerHTML = `<div class="alert err">❌ ${esc(friendly(e))}</div>`; return; }
  const when = (iso) => { const d = new Date(iso); return isNaN(d) ? '—' : d.toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }); };
  c.innerHTML = `<div class="panel">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px">
      <h2 style="margin:0">মোট / Total: ${num(APPS.length)} · নতুন / New: ${num(APPS.filter((a) => a.status === 'new').length)}</h2>
      <div style="display:flex;gap:8px"><button class="btn btn-light btn-sm" id="appRefresh">🔄 Refresh</button>${APPS.length ? '<button class="btn btn-green btn-sm" id="appCsv">⬇️ CSV</button>' : ''}</div></div>
    <p class="muted" style="font-size:.85rem;margin-bottom:12px">ওয়েবসাইটের “যোগ দিন” ফর্ম থেকে আসা আবেদন। শুধু অ্যাডমিনরা দেখতে পারেন। / Submitted from the website's Join form — visible to admins only.</p>
    ${APPS.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>তারিখ / Date</th><th>নাম / Name</th><th>শ্রেণি / Class</th><th>অভিভাবক / Guardian</th><th>মোবাইল / Phone</th><th>উপদল / Patrol</th><th>বার্তা / Message</th><th>অবস্থা / Status</th><th></th></tr></thead><tbody>
      ${APPS.map((a) => `<tr>
        <td style="white-space:nowrap">${esc(when(a.createdAt))}</td>
        <td><b>${esc(a.name)}</b>${a.roll ? `<br><small class="muted">Roll: ${esc(a.roll)}</small>` : ''}</td>
        <td>${dash(a.cls)}</td><td>${dash(a.guardian)}</td>
        <td><a href="tel:${esc(a.phone)}" style="color:var(--green);font-weight:700">${esc(a.phone)}</a></td>
        <td>${dash(a.patrol)}</td>
        <td style="max-width:260px;font-size:.88rem">${dash(a.message)}</td>
        <td><select data-status="${esc(a.id)}" style="padding:6px;border-radius:8px;border:2px solid var(--line);font:inherit;font-size:.85rem">
          ${STATUS.map(([v, l]) => `<option value="${v}" ${a.status === v ? 'selected' : ''}>${l}</option>`).join('')}</select></td>
        <td class="acts"><button class="icon-btn d" data-appdel="${esc(a.id)}" title="Delete">🗑️</button></td></tr>`).join('')}
    </tbody></table></div>` : '<div class="empty">📭 এখনো কোনো আবেদন আসেনি। / No applications yet.</div>'}
  </div>`;
  $('#appRefresh').onclick = renderApplications;
  $('#appCsv')?.addEventListener('click', () => {
    const cols = ['createdAt', 'name', 'cls', 'roll', 'guardian', 'phone', 'patrol', 'message', 'status'];
    const csv = '\uFEFF' + [cols.join(','), ...APPS.map((a) => cols.map((k) => `"${String(a[k] ?? '').replace(/"/g, '""')}"`).join(','))].join('\n');
    const el = document.createElement('a'); el.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    el.download = `gkui-applications-${new Date().toISOString().slice(0, 10)}.csv`; el.click();
  });
  c.querySelectorAll('[data-status]').forEach((sel) => sel.addEventListener('change', () =>
    run(() => DB.setApplicationStatus(sel.dataset.status, sel.value), '✅ Status updated')));
  c.querySelectorAll('[data-appdel]').forEach((b) => b.addEventListener('click', async () => {
    if (!confirm('আবেদনটি মুছে ফেলবেন? / Delete this application?')) return;
    if (await run(() => DB.removeApplication(b.dataset.appdel), '🗑️ Deleted')) renderApplications();
  }));
}

// ---------- feedback inbox ----------
let FBS = [];
async function renderFeedback() {
  const c = $('#content');
  c.innerHTML = '<div class="loader" style="min-height:30vh"><div class="spin"></div></div>';
  try { FBS = await DB.listInbox('feedback'); }
  catch (e) { c.innerHTML = `<div class="alert err">❌ ${esc(friendly(e))}</div>`; return; }
  const when = (iso) => { const d = new Date(iso); return isNaN(d) ? '—' : d.toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }); };
  const rated = FBS.filter((x) => x.rating > 0), avg = rated.length ? (rated.reduce((a, x) => a + x.rating, 0) / rated.length).toFixed(1) : '—';
  const stars = (n) => (n ? `<span style="color:#f5b301;letter-spacing:1px">${'★'.repeat(n)}</span><span style="color:#cfd8d3">${'★'.repeat(5 - n)}</span>` : '<span class="muted">—</span>');
  c.innerHTML = `<div class="panel">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px">
      <h2 style="margin:0">মোট / Total: ${num(FBS.length)} · নতুন / New: ${num(FBS.filter((a) => a.status === 'new').length)} · ⭐ গড় / Avg: ${esc(num(avg))}</h2>
      <button class="btn btn-light btn-sm" id="fbRefresh">🔄 Refresh</button></div>
    <p class="muted" style="font-size:.85rem;margin-bottom:12px">ওয়েবসাইটের “মতামত” ফর্ম থেকে আসা বার্তা — শুধু অ্যাডমিনরা দেখতে পারেন। / Messages from the website feedback form — admins only.</p>
    ${FBS.length ? `<div class="fb-list">${FBS.map((a) => `<div class="fb-item ${a.status === 'new' ? 'new' : ''}">
        <div class="fb-top"><div><b>${esc(a.name || 'নাম নেই / Anonymous')}</b> ${a.contact ? `<small class="muted">· ${esc(a.contact)}</small>` : ''}<br>${stars(a.rating)}</div>
          <div style="display:flex;gap:6px;align-items:center"><small class="muted">${esc(when(a.createdAt))}</small>
          ${a.status === 'new' ? `<button class="btn btn-light btn-sm" data-fbread="${esc(a.id)}">✔️ পড়া হয়েছে</button>` : ''}
          <button class="icon-btn d" data-fbdel="${esc(a.id)}" title="Delete">🗑️</button></div></div>
        <p>${esc(a.message).replace(/\n/g, '<br>')}</p></div>`).join('')}</div>` : '<div class="empty">📭 এখনো কোনো মতামত আসেনি। / No feedback yet.</div>'}
  </div>`;
  $('#fbRefresh').onclick = renderFeedback;
  c.querySelectorAll('[data-fbread]').forEach((b) => b.addEventListener('click', async () => { if (await run(() => DB.setInboxStatus('feedback', b.dataset.fbread, 'read'))) renderFeedback(); }));
  c.querySelectorAll('[data-fbdel]').forEach((b) => b.addEventListener('click', async () => {
    if (!confirm('মতামতটি মুছে ফেলবেন? / Delete this feedback?')) return;
    if (await run(() => DB.removeInbox('feedback', b.dataset.fbdel), '🗑️ Deleted')) renderFeedback();
  }));
}

// ---------- public photo submissions (approve → gallery) ----------
let PHS = [];
async function renderPhotoSubs() {
  const c = $('#content');
  c.innerHTML = '<div class="loader" style="min-height:30vh"><div class="spin"></div></div>';
  try { PHS = await DB.listInbox('gallerySubmissions'); }
  catch (e) { c.innerHTML = `<div class="alert err">❌ ${esc(friendly(e))}</div>`; return; }
  const when = (iso) => { const d = new Date(iso); return isNaN(d) ? '—' : d.toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }); };
  const cats = uniq(D.gallery, 'category_bn');
  c.innerHTML = `<div class="panel">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px">
      <h2 style="margin:0">অপেক্ষমাণ / Pending: ${num(PHS.length)}</h2>
      <button class="btn btn-light btn-sm" id="phRefresh">🔄 Refresh</button></div>
    <p class="muted" style="font-size:.85rem;margin-bottom:12px">ওয়েবসাইটের “ছবি জমা দিন” ফর্ম থেকে আসা ছবি — অনুমোদন না দেওয়া পর্যন্ত কেউ দেখতে পায় না। <b>✅ অনুমোদন</b> চাপলে ছবিটি গ্যালারিতে প্রকাশ হবে; <b>❌ বাতিল</b> চাপলে মুছে যাবে। প্রকাশের আগে বর্ণনা ও ক্যাটাগরি ঠিক করে নিতে পারেন। / Submitted photos stay private until approved.</p>
    ${PHS.length ? `<div class="ps-list">${PHS.map((a) => `<div class="ps-item" data-ps="${esc(a.id)}">
        <a class="ps-img" href="${esc(a.image)}" target="_blank" rel="noopener"><img src="${esc(a.image)}" alt=""></a>
        <div class="ps-body">
          <div class="ps-meta"><b>${esc(a.name || '—')}</b>${a.contact ? ` <small class="muted">· ${esc(a.contact)}</small>` : ''}<br><small class="muted">${esc(when(a.createdAt))}</small></div>
          <label class="field"><span>বর্ণনা (বাংলা) / Caption</span><textarea rows="2" data-k="caption_bn" maxlength="500">${esc(a.caption_bn || '')}</textarea></label>
          <label class="field"><span>Caption (English)</span><input data-k="caption_en" maxlength="500" value="${esc(a.caption_en || '')}"></label>
          <div class="ps-row"><label class="field"><span>ক্যাটাগরি (বাংলা)</span><input data-k="category_bn" list="psCats" maxlength="60" value="${esc(a.category || '')}"></label>
            <label class="field"><span>Category (English)</span><input data-k="category_en" maxlength="60" value=""></label></div>
          <label class="ps-credit"><input type="checkbox" data-k="credit" checked> ছবির সাথে প্রেরকের নাম দেখাবে / Show sender's name as photo credit</label>
          <div class="btns" style="margin:8px 0 0"><button class="btn btn-green btn-sm" data-psok="${esc(a.id)}">✅ অনুমোদন ও প্রকাশ / Approve</button>
            <button class="btn btn-light btn-sm" data-psno="${esc(a.id)}">❌ বাতিল / Reject</button></div>
        </div></div>`).join('')}</div><datalist id="psCats">${cats.map((x) => `<option value="${esc(x)}">`).join('')}</datalist>`
      : '<div class="empty">📭 নতুন কোনো ছবি জমা পড়েনি। / No pending photos.</div>'}
  </div>`;
  $('#phRefresh').onclick = renderPhotoSubs;
  c.querySelectorAll('[data-psok]').forEach((b) => b.addEventListener('click', async () => {
    const a = PHS.find((x) => x.id === b.dataset.psok); if (!a) return;
    const box = b.closest('[data-ps]'), v = (k) => box.querySelector(`[data-k="${k}"]`);
    const item = { image: a.image, caption_bn: v('caption_bn').value.trim(), caption_en: v('caption_en').value.trim(),
      category_bn: v('category_bn').value.trim(), category_en: v('category_en').value.trim(),
      credit: v('credit').checked ? String(a.name || '').slice(0, 100) : '', date: new Date().toISOString().slice(0, 10), order: 0, source: 'public' };
    if (await run(async () => { await DB.add('gallery', item); await DB.removeInbox('gallerySubmissions', a.id); await reload(); }, '✅ ছবিটি গ্যালারিতে প্রকাশ হয়েছে / Published to gallery')) renderPhotoSubs();
  }));
  c.querySelectorAll('[data-psno]').forEach((b) => b.addEventListener('click', async () => {
    if (!confirm('ছবিটি বাতিল করে মুছে ফেলবেন? / Reject and delete this photo?')) return;
    if (await run(() => DB.removeInbox('gallerySubmissions', b.dataset.psno), '🗑️ বাতিল হয়েছে / Rejected')) renderPhotoSubs();
  }));
}

// ---------- auto logout after inactivity (security) ----------
const IDLE_MIN = 30;
let idleT = null;
function resetIdle() {
  clearTimeout(idleT);
  if (!user) return;
  idleT = setTimeout(() => { if (user) { DB.logout(); alert('⏱️ নিরাপত্তার জন্য ' + IDLE_MIN + ' মিনিট নিষ্ক্রিয় থাকায় লগআউট করা হয়েছে। / Logged out after ' + IDLE_MIN + ' minutes of inactivity.'); } }, IDLE_MIN * 60 * 1000);
}
['click', 'keydown', 'mousemove', 'touchstart', 'scroll'].forEach((ev) => document.addEventListener(ev, () => { if (!resetIdle._p) { resetIdle._p = 1; setTimeout(() => (resetIdle._p = 0), 5000); resetIdle(); } }, { passive: true }));

// ---------- backup ----------
function backupHTML() {
  return `<div class="panel"><h2>⬇️ ব্যাকআপ ডাউনলোড / Export</h2>
    <p class="muted" style="margin-bottom:12px">সব তথ্য একটি JSON ফাইলে ডাউনলোড করুন। / Download all data as a JSON file.</p>
    <button class="btn btn-green" id="expBtn">⬇️ Download backup</button></div>
  <div class="panel"><h2>⬆️ ব্যাকআপ থেকে পুনরুদ্ধার / Restore</h2>
    <div class="alert warn">⚠️ এটি বর্তমান সব তথ্য প্রতিস্থাপন করবে। / This replaces ALL current data.</div>
    <input type="file" id="impFile" accept="application/json,.json"></div>
  ${isLocal() ? `<div class="panel"><h2>♻️ ডেমো রিসেট / Reset demo data</h2>
    <p class="muted" style="margin-bottom:12px">এই ব্রাউজারের ডেমো তথ্য মুছে প্রাথমিক তথ্যে ফিরে যান। / Restore the initial data in this browser.</p>
    <button class="btn btn-red" id="resetBtn">♻️ Reset</button></div>` : ''}`;
}
function bindBackup() {
  $('#expBtn').onclick = async () => {
    const out = DB.exportAll(D); out.files = {};
    busy(true);
    try { for (const d of D.downloads.filter((x) => x.fileId)) { const fl = await DB.getFile(d.fileId); if (fl) out.files[d.fileId] = fl; } }
    catch (e) { console.warn(e); } finally { busy(false); }
    const blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
    a.download = `gkui-scout-backup-${new Date().toISOString().slice(0, 10)}.json`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };
  $('#impFile').onchange = async (e) => {
    const file = e.target.files[0]; if (!file) return;
    if (!confirm('সব তথ্য প্রতিস্থাপন করবেন? / Replace ALL data with this backup?')) { e.target.value = ''; return; }
    const ok = await run(async () => { const data = JSON.parse(await file.text()); await DB.importAll(data); }, '✅ Restored');
    if (ok) { await reload(); renderApp(); }
  };
  $('#resetBtn')?.addEventListener('click', async () => {
    if (!confirm('ডেমো তথ্য রিসেট করবেন? / Reset demo data?')) return;
    DB.resetLocal(); await reload(); renderApp(); toast('♻️ Reset done');
  });
}

// ---------- start ----------
(async function start() {
  try {
    await Promise.all([DB.init(), detectLogo()]);
    try { D = await DB.loadAll(); } catch (e) { console.warn(e); }
    DB.onAuth(async (u) => {
      user = u; resetIdle();
      if (!u) { busy(false); return renderLogin(); }
      busy(true);
      try {
        if (isLocal()) {
          // Demo mode: emulate the role system. Each email is its own account.
          // If this email has no account yet and no Super Admin exists, the first
          // admin-panel login becomes the demo Super Admin; otherwise the stored
          // role applies (portal members stay members, seeded leaders stay leaders).
          const users = D?.users || [];
          const mine = users.find((x) => x.id === u.uid);
          if (!mine) {
            if (!users.some((x) => x.role === 'superadmin'))
              await DB.saveUserDoc(u.uid, { uid: u.uid, email: u.email || 'admin@demo.com', name: 'Demo Super Admin', role: 'superadmin', memberId: '', patrolId: '', status: 'active', mustChangePassword: false, note: '', createdAt: new Date().toISOString() });
            else return renderNotAdmin();
          }
          myRole = (await DB.getRole(u)) || 'superadmin';
        } else {
          myRole = await DB.getRole(u);
          if (!myRole) {
            // No role yet: if no Super Admin exists at all, offer the one-time setup;
            // otherwise this account simply has not been created/approved by the Super Admin.
            if (await DB.hasSuperAdmin()) return renderNotAdmin();
            return renderSetup();
          }
        }
        if (myRole === 'member') {
          // Members use portal.html — the admin panel is for admin/superadmin only.
          return renderNotAdmin();
        }
        await reload();
        if (!D._initialized) return renderInit();
        tab = 'dashboard'; tabStack = []; renderApp();
      } catch (e) { console.error(e); toast('❌ ' + friendly(e), true); renderLogin(friendly(e)); }
      finally { busy(false); }
    });
  } catch (e) {
    console.error(e);
    root.innerHTML = `<div class="login-wrap"><div class="login-card"><div class="alert err">⚠️ ${esc(friendly(e))}</div></div></div>`;
  }
})();
