// ============================================================
//  PUBLIC WEBSITE
// ============================================================
import * as DB from './data.js';
import { t, L, L2, num, esc, nl2br, blank, getLang, setLang, fmtDate, detectLogo, logoHTML } from './i18n.js';
import { LESSONS } from './lessons-seed.js';
import { INFO } from './info-seed.js';
import { ic, autoIconize } from './icons.js';
import { LEARN_CATS, DEFAULT_CAT, RESOURCES, KNOWLEDGE, MILESTONES, FAQ_CATS, FAQ, GLOSS_CATS, GLOSSARY, QUIZ } from './portal-seed.js';

const NAV = ['home', 'school', 'unit', 'learn', 'team', 'patrols', 'members', 'activities', 'achievements', 'gallery', 'downloads', 'notices', 'contact'];
const PORTAL = ['knowledge', 'events', 'timeline', 'faq', 'glossary', 'quiz'];
const ROUTES = [...NAV, ...PORTAL, 'join', 'feedback', 'privacy', 'info', 'photo', 'notfound'];
const NAV_MORE = ['achievements', 'events', 'timeline', 'knowledge', 'faq', 'glossary', 'downloads', 'notices', 'contact'];
const NAV_IC = { home: 'home', school: 'school', unit: 'fleur', learn: 'bookOpen', team: 'users', patrols: 'flag', members: 'user', activities: 'tent', achievements: 'trophy', gallery: 'image', downloads: 'download', notices: 'megaphone', contact: 'phone', events: 'calendar', timeline: 'history', knowledge: 'scroll', faq: 'help', glossary: 'type', quiz: 'brain' };
let D = null;
let galleryList = [], lbIndex = 0;
const $ = (s) => document.querySelector(s);
const S = () => D.settings;

// ---------- small helpers ----------
const val = (v) => (blank(v) ? '<span class="muted">—</span>' : esc(v));
const numVal = (v) => (blank(v) ? '<span class="muted">—</span>' : esc(num(v)));
const empty = (ico = '📭') => `<div class="empty"><span class="e-ico">${ico}</span>${t('empty')}</div>`;
const initial = (name) => esc((name || '?').trim().charAt(0));
const avatar = (photo, name, cls = '', color) =>
  photo ? `<img class="avatar ${cls}" src="${esc(photo)}" alt="">`
        : `<span class="avatar ${cls}" style="${color ? `background:${esc(color)}` : ''}">${initial(name)}</span>`;
const patrolById = (id) => D.patrols.find((p) => p.id === id);
const memberById = (id) => D.members.find((m) => m.id === id);

const backPill = () => `<button type="button" class="back-pill" data-back>${ic('arrowLeft')}<span>${t('back')}</span></button>`;
function pageHead(key, sub = '') {
  return `<section class="page-head"><div class="ph-orb"></div><div class="container">
    <div class="ph-top">${backPill()}<div class="crumb"><a href="#home">${t('home')}</a> / ${t(key)}</div></div>
    <h1>${t(key + 'T') !== key + 'T' ? t(key + 'T') : t(key)}</h1>${sub ? `<p>${sub}</p>` : ''}
    ${shareBar()}
  </div></section>`;
}
const secHead = (title, link) => `<div class="sec-head"><h2>${title}</h2>${link ? `<a href="#${link}">${t('viewAll')} →</a>` : ''}</div>`;

// ---------- cards ----------
function patrolCard(p) {
  const leader = memberById(p.leaderId);
  const count = D.members.filter((m) => m.patrolId === p.id).length;
  const motto = L(p, 'motto');
  const bird = birdFor(p);
  return `<div class="patrol-card reveal clickable" style="--pc:${esc(p.color || '#0a6b1f')}" ${goAttr(infoHref('patrol', p.id))}>
    <div class="p-top">${patrolEmblem(p)}
      <h3>${esc(L(p, 'name'))}</h3>${L2(p, 'name') ? `<small>${esc(L2(p, 'name'))}</small>` : ''}</div>
    <div class="p-body">
      ${motto ? `<p class="p-motto">“${esc(motto)}”</p>` : ''}${L(p, 'intro') ? `<p class="p-intro">${esc(cut(L(p, 'intro'), 110))}</p>` : ''}
      <div class="p-leader">${leader ? avatar(leader.photo, L(leader, 'name'), 'sm', p.color) : '<span class="avatar sm">—</span>'}
        <div><small>${t('patrolLeader')}</small><b>${leader ? esc(L(leader, 'name')) : '—'}</b></div></div>
      <a class="p-info" href="${infoHref('patrol', p.id)}">ℹ️ ${bird ? t('aboutBird') : t('readMore')}</a>
      <a class="p-link" href="#members?patrol=${encodeURIComponent(p.id)}">${t('viewMembers')} (${num(count)}) →</a>
    </div></div>`;
}

function personCard(name, sub, role, photo, color, roleClass = '') {
  return `<div class="person reveal">${avatar(photo, name, '', color)}
    <h4>${esc(name || '—')}</h4>${sub ? `<div class="sub">${esc(sub)}</div>` : ''}
    ${role ? `<span class="role ${roleClass}">${esc(role)}</span>` : ''}</div>`;
}

function memberCard(m) {
  const p = patrolById(m.patrolId);
  const pos = L(m, 'position');
  const hon = D.honors.find((h) => h.memberId === m.id);
  return `<div class="person reveal">${hon ? `<span class="hon-badge" title="${hon.type === 'month' ? t('scoutOfMonth') : t('featuredScouts')}">${hon.type === 'month' ? '🏅' : '⭐'}</span>` : ''}${avatar(m.photo, L(m, 'name'), '', p?.color)}
    <h4>${esc(L(m, 'name'))}</h4>${L2(m, 'name') ? `<div class="sub">${esc(L2(m, 'name'))}</div>` : ''}
    ${pos ? `<span class="role">${esc(pos)}</span>` : ''}
    <div class="tags">${p ? `<span class="tag">${esc(p.icon || '')} ${esc(L(p, 'name'))}</span>` : ''}
    ${!blank(m.class) ? `<span class="tag">${t('class')}: ${esc(num(m.class))}</span>` : ''}</div></div>`;
}

function noticeItem(n) {
  const d = n.date ? new Date(n.date + 'T00:00:00') : null;
  const ok = d && !isNaN(d);
  const loc = getLang() === 'bn' ? 'bn-BD' : 'en-GB';
  return `<div class="notice reveal clickable ${n.important ? 'imp' : ''}" ${goAttr(infoHref('notice', n.id))}>
    <div class="n-date">${ok ? `<b>${d.toLocaleDateString(loc, { day: 'numeric' })}</b><small>${d.toLocaleDateString(loc, { month: 'short', year: 'numeric' })}</small>` : '📢'}</div>
    <div><h4>${esc(L(n, 'title'))}${n.important ? `<span class="badge">${t('important')}</span>` : ''}</h4>
    ${L(n, 'body') ? `<p>${nl2br(L(n, 'body'))}</p>` : ''}</div></div>`;
}

function actCard(a, ach = false) {
  const loc = L(a, 'location');
  return `<div class="act-card reveal clickable ${ach ? 'ach' : ''}" ${goAttr(infoHref(ach ? 'achievement' : 'activity', a.id))}>
    <div class="thumb">${a.image ? `<img src="${esc(a.image)}" alt="" loading="lazy">` : (ach ? '🏆' : '🏕️')}</div>
    <div class="ab"><div class="meta">${a.date ? `<span>📅 ${fmtDate(a.date)}</span>` : ''}${loc ? `<span>📍 ${esc(loc)}</span>` : ''}</div>
    <h4>${esc(L(a, 'title'))}</h4>${L(a, 'desc') ? `<p>${nl2br(L(a, 'desc'))}</p>` : ''}</div></div>`;
}

const GL_SETS = [];
function galleryGrid(items) {
  // each grid keeps its own photo list, so the lightbox shows the right set even when a page has several grids
  const set = GL_SETS.push(items) - 1;
  galleryList = items;
  if (!items.length) return empty('🖼️');
  return `<div class="gallery" data-set="${set}">${items.map((g, i) => `<button type="button" class="g-item reveal" data-g="${i}" aria-label="${esc(L(g, 'caption') || t('openPhoto'))}">
    <img src="${esc(g.image)}" alt="${esc(L(g, 'caption') || t('photo'))}" loading="lazy" decoding="async">${L(g, 'caption') ? `<span>${esc(L(g, 'caption'))}</span>` : ''}</button>`).join('')}</div>`;
}

const stat = (v, key, ico, count = true, href = '') => `<${href ? `a href="${href}"` : 'div'} class="stat reveal"><div class="s-ico">${ico}</div><div><b ${count && !blank(v) && !isNaN(+v) ? `data-n="${+v}"` : ''}>${blank(v) ? '—' : esc(num(v))}</b><span>${t(key)}</span></div></${href ? 'a' : 'div'}>`;


// ---------- scouting content (editable in Admin → Scouting) ----------
const lines = (s) => String(s || '').split('\n').map((x) => x.trim()).filter(Boolean);
const SC = () => S().scouting || {};
const FLEUR = ic('fleur');

function splitIcon(line) {
  const m = line.match(/^(\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}]*)\s*(.*)$/u);
  return m ? [m[1], m[2]] : ['⚜️', line];
}

function mottoBand(href) {
  const sc = SC(); if (!L(sc, 'motto')) return '';
  return `<div class="motto-band reveal${href ? ' clickable' : ''}" ${href ? goAttr(href) : ''}><span class="mb-fleur">${FLEUR}</span>
    <div><small>${t('mottoT')}</small><b>${esc(L(sc, 'motto'))}</b>${L2(sc, 'motto') ? `<em>${esc(L2(sc, 'motto'))}</em>` : ''}</div>
    <span class="mb-fleur r">${FLEUR}</span></div>`;
}

// Promise & Law are now shown in full only in "Learn Scouting" — here just the motto + a link
function valuesHTML() {
  const all = lessons();
  const pl = all.find((x) => x.id === 'l06') || all.find((x) => /প্রতিজ্ঞা|promise/i.test(`${x.title_bn} ${x.title_en}`));
  const href = pl ? `#learn?t=${encodeURIComponent(pl.id)}` : '#learn';
  return `<div class="values-duo">${mottoBand(href)}<a class="pl-link reveal" href="${href}">
    <span class="pl-ico">🤝</span><span class="pl-txt"><b>${t('plLinkT')}</b><small>${t('plLinkSub')}</small></span><span class="pl-go">${t('readLesson')} →</span></a></div>`;
}

function badgesHTML() {
  const list = lines(L(SC(), 'badges')); if (!list.length) return '';
  const icons = ['🎗️', '📘', '📗', '🤝', '🏅', '🎖️', '⭐'];
  const bd = infoList().filter((x) => x.group === 'badge');
  const map = [['badge-membership', /সদস্য|membership/i], ['badge-standard', /স্ট্যান্ডার্ড|standard/i], ['badge-progress', /প্রোগ্রেস|progress/i], ['badge-service', /সার্ভিস|service/i], ['badge-ps', /প্রেসিডেন্ট|president/i]];
  const badgeFor = (b) => bd.find((x) => map.some(([id, re]) => x.id === id && re.test(b)));
  return `${secHead(t('badgeJourney'))}<p class="muted" style="margin:-14px 0 8px">${t('badgeSub')}</p>
    ${bd.length ? `<p class="muted" style="margin:0 0 24px;font-size:.9rem">👆 ${t('badgeHint')}</p>` : ''}
    <div class="ladder">${list.map((b, i) => { const inf = badgeFor(b);
      const inner = `<div class="dot ${i === list.length - 1 ? 'top' : ''}">${i === list.length - 1 ? '🏅' : icons[i % icons.length]}</div>
      <div><small>${t('step')} ${num(i + 1)}</small><h5>${esc(b)}</h5>${inf ? `<span class="how">${t('badgeHow')} →</span>` : ''}</div>`;
      return inf ? `<a class="step reveal" href="${infoHref(inf.id)}" style="transition-delay:${i * 80}ms">${inner}</a>`
                 : `<div class="step reveal" style="transition-delay:${i * 80}ms">${inner}</div>`; }).join('')}</div>`;
}

function skillsHTML() {
  const list = lines(L(SC(), 'skills')); if (!list.length) return '';
  return `${secHead(t('skillsT'))}<p class="muted" style="margin:-14px 0 24px">${t('skillsSub')}</p>
    <div class="grid-4 skills">${list.map((x, i) => { const [ic, tx] = splitIcon(x); const inf = skillInfo(tx, i);
      return inf ? `<a class="skill reveal" href="${infoHref(inf.id)}" style="transition-delay:${i * 50}ms"><span>${ic}</span><h4>${esc(tx)}</h4><small class="sk-go">${t('readMore')} →</small></a>`
        : `<div class="skill reveal" style="transition-delay:${i * 50}ms"><span>${ic}</span><h4>${esc(tx)}</h4></div>`; }).join('')}</div>`;
}

function ctaBand() {
  if (SC().joinOpen === false) return '';
  return `<section class="cta-band"><div class="container cta-in">
    <span class="cta-fleur">${FLEUR}</span>
    <div><h2>${t('callToAction')}</h2><p>${t('ctaSub')}</p></div>
    <a class="btn btn-white" href="#join">⚜️ ${t('joinUs')}</a></div></section>`;
}

// ---------- pages ----------
const PAGES = {
  home() {
    const s = S();
    const fa = featuredActivity();
    const hasHon = D.honors.length > 0;
    const notes = sortByDate(D.notices).slice(0, 4), acts = sortByDate(D.activities).filter((a) => a !== fa).slice(0, 3);
    const tl = timelineEntries().slice(0, 3);
    return `
    ${heroV7()}

    <div class="container stats stats7">
      ${stat(s.unit.activeMembers, 'activeMembers', '🧑‍🤝‍🧑', true, infoHref('stat-members'))}
      ${stat(D.patrols.length, 'patrolsCount', '🚩', true, infoHref('stat-patrols'))}
      ${stat(D.team.length, 'leaders', '👥', true, infoHref('stat-leaders'))}
      ${stat(s.school.established, 'estSchool', '🏫', false, infoHref('school'))}
    </div>

    ${fa ? `<section class="section"><div class="container">${featureCard(fa, true)}</div></section>` : ''}

    ${unitIntroHTML()}

    <section class="section white values-sec"><div class="container">${valuesHTML()}</div></section>

    ${homeKnowledgeHTML()}

    ${homeEventsHTML()}

    <section class="section"><div class="container">
      ${secHead(t('ourPatrols'), 'patrols')}
      ${D.patrols.length ? `<div class="grid-4 pat-grid">${D.patrols.map(patrolCard).join('')}</div>` : empty('🚩')}
    </div></section>

    ${hasHon ? `<section class="section white"><div class="container">${spotlightHTML()}</div></section>` : ''}

    ${acts.length || notes.length ? `<section class="section${hasHon ? '' : ' white'}"><div class="container ${acts.length && notes.length ? 'grid-2' : ''}">
      ${notes.length ? `<div>${secHead(t('latestNotices'), 'notices')}<div class="notice-list">${notes.map(noticeItem).join('')}</div></div>` : ''}
      ${acts.length ? `<div>${secHead(t('recentActivities'), 'activities')}<div class="${notes.length ? 'grid-1' : 'grid-3'}">${acts.slice(0, notes.length ? 2 : 3).map((a) => actCardV7(a)).join('')}</div></div>` : ''}
    </div></section>` : ''}

    ${homeAchHTML()}

    <section class="section white"><div class="container">${secHead(t('statsT'))}${statsPanel()}</div></section>

    <section class="section"><div class="container">${skillsHTML()}</div></section>

    ${tl.length ? `<section class="section white tl-teaser"><div class="container" style="max-width:1000px">${secHead('🕰️ ' + t('timeline'), 'timeline')}${tlHTML(tl)}</div></section>` : ''}

    ${D.gallery.length ? `<section class="section"><div class="container">
      ${secHead(t('photoGallery'), 'gallery')}
      ${galleryGrid(D.gallery.slice(0, 8))}
      ${photoOpen() ? `<div class="btns" style="justify-content:center;margin-top:20px"><a class="btn btn-light" href="#photo">📤 ${t('photoSubmit')}</a></div>` : ''}
    </div></section>` : (photoOpen() ? `<section class="section"><div class="container"><div class="ph-cta reveal"><div><b>📸 ${t('photoSubmitT')}</b><small>${t('photoSub')}</small></div><a class="btn btn-red" href="#photo">📤 ${t('photoSubmit')}</a></div></div></section>` : '')}

    ${homeFaqHTML()}`;
  },

  learn(q) {
    const list = lessons();
    const id = q.get('t');
    if (id) {
      const i = list.findIndex((x) => x.id === id);
      if (i >= 0) return lessonPage(list, i);
    }
    return learnHub(q);
  },

  knowledge(q) { return knowledgePage(q); },
  quiz() { return quizPage(); },
  faq(q) { return faqPage(q); },
  glossary(q) { return glossaryPage(q); },
  events() { return eventsPage(); },
  timeline(q) { return timelinePage(q); },

  school() {
    const s = S().school;
    return pageHead('school') + `<section class="section"><div class="container grid-2">
      <div class="card reveal"><h3>🏫 ${t('schoolInfo')}</h3>
        <table class="info">
          <tr><th>${t('schoolName')}</th><td>${val(L(s, 'name'))}</td></tr>
          <tr><th>${t('established')}</th><td>${numVal(s.established)}</td></tr>
          <tr><th>${t('eiin')}</th><td>${numVal(s.eiin)}</td></tr>
          <tr><th>${t('address')}</th><td>${val(L(s, 'address'))}</td></tr>
          <tr><th>${t('headteacher')}</th><td>${val(L(s, 'headteacher'))}</td></tr>
        </table></div>
      <div class="reveal">${s.photo ? `<img src="${esc(s.photo)}" alt="${esc(L(s, 'name'))}" loading="lazy" decoding="async" style="border-radius:16px;box-shadow:var(--shadow);width:100%;margin-bottom:22px">` : ''}
        <div class="card"><h3>📖 ${t('aboutSchool')}</h3>
        ${L(s, 'about') ? `<p class="text-block">${nl2br(L(s, 'about'))}</p>` : `<p class="muted">${t('empty')}</p>`}</div></div>
    </div></section>`;
  },

  unit() {
    const u = S().unit;
    const block = (title, ico, key) => `<div class="card reveal"><h3>${ico} ${title}</h3>
      ${L(u, key) ? `<p class="text-block">${nl2br(L(u, key))}</p>` : `<p class="muted">${t('empty')}</p>`}</div>`;
    return pageHead('unit') + `<section class="section"><div class="container grid-2">
      <div class="card reveal"><h3>⚜️ ${t('scoutUnitInfo')}</h3>
        <table class="info">
          <tr><th>${t('groupName')}</th><td>${val(L(u, 'group'))}</td></tr>
          ${L(u, 'org') && L(u, 'org') !== L(u, 'group') ? `<tr><th>${t('orgName')}</th><td>${val(L(u, 'org'))}</td></tr>` : ''}
          <tr><th>${t('unitType')}</th><td>${val(L(u, 'type'))}</td></tr>
          <tr><th>${t('unitEst')}</th><td>${numVal(u.established)}</td></tr>
          <tr><th>${t('regNo')}</th><td>${numVal(u.regNo)}</td></tr>
          ${D.team.map((m) => `<tr><th>${esc(L(m, 'role'))}</th><td>${val(L(m, 'name'))}</td></tr>`).join('')}
          <tr><th>${t('activeMembers')}</th><td>${numVal(u.activeMembers)}</td></tr>
          <tr><th>${t('patrolsCount')}</th><td>${numVal(D.patrols.length)}</td></tr>
        </table></div>
      <div style="display:grid;gap:22px;align-content:start">
        ${block(t('history'), '📜', 'history')}
        ${block(t('committee'), '🏛️', 'committee')}
        ${L(u, 'additional') ? block(t('additional'), 'ℹ️', 'additional') : ''}
      </div>
    </div></section>
    <section class="section white values-sec"><div class="container">${valuesHTML()}</div></section>
    <section class="section"><div class="container">${badgesHTML()}</div></section>
    <section class="section white"><div class="container">${skillsHTML()}</div></section>
    ${ctaBand()}`;
  },

  team() {
    const s = S().school;
    const leaders = D.patrols.map((p) => ({ p, m: memberById(p.leaderId) })).filter((x) => x.m);
    return pageHead('team') + `<section class="section"><div class="container">
      ${secHead(t('unitLeaders'))}
      <div class="grid-4" style="margin-bottom:46px">
        ${!blank(L(s, 'headteacher')) ? personCard(L(s, 'headteacher'), L2(s, 'headteacher'), t('headteacher'), '', '#06521a', 'g') : ''}
        ${D.team.map((m) => personCard(L(m, 'name'), L2(m, 'name'), L(m, 'role'), m.photo)).join('')}
      </div>
      ${secHead(t('patrolLeaders'), 'patrols')}
      ${leaders.length ? `<div class="grid-4">${leaders.map(({ p, m }) =>
        personCard(L(m, 'name'), `${p.icon || ''} ${L(p, 'name')}`, t('patrolLeader'), m.photo, p.color)).join('')}</div>` : empty('🚩')}
    </div></section>`;
  },

  patrols() {
    return pageHead('patrols', t('patrolsSub')) + `<section class="section"><div class="container">
      ${D.patrols.length ? `<div class="grid-4 pat-grid">${D.patrols.map(patrolCard).join('')}</div>` : empty('🚩')}
      ${infoById('stat-patrols') ? `<div class="info-note reveal" style="margin-top:30px"><b>⚜️ ${esc(L(infoById('stat-patrols'), 'title'))}</b><p>${t('patrolTradition')}</p><a href="${infoHref('stat-patrols')}">${t('readMore')} →</a></div>` : ''}
    </div></section>`;
  },

  members(q) {
    const sel = q.get('patrol') || '';
    return pageHead('members', `${t('activeMembers')}: ${numVal(S().unit.activeMembers)}`) + `<section class="section"><div class="container">
      <div class="toolbar">
        <input id="mSearch" type="search" placeholder="${t('search')}" value="${esc(q.get('q') || '')}">
        <select id="mPatrol"><option value="">${t('allPatrols')}</option>
          ${D.patrols.map((p) => `<option value="${esc(p.id)}" ${p.id === sel ? 'selected' : ''}>${esc(L(p, 'name'))}</option>`).join('')}</select>
      </div>
      <div id="mList"></div>
    </div></section>`;
  },

  activities(q) { return activitiesPage(q); },
  achievements(q) { return achievementsPage(q); },
  gallery(q) { return galleryPage(q); },

  downloads(q) {
    const cats = [...new Set(D.downloads.map((d) => L(d, 'category')).filter(Boolean))];
    return pageHead('downloads') + `<section class="section"><div class="container" style="max-width:1000px">
      ${D.downloads.length ? `<div class="toolbar">
        <input id="dSearch" type="search" placeholder="${t('search')}" value="${esc(q.get('q') || '')}">
        ${cats.length ? `<select id="dCat"><option value="">${t('allCats')}</option>${cats.map((c) => `<option>${esc(c)}</option>`).join('')}</select>` : ''}
      </div><div id="dList"></div>` : empty('📥')}
    </div></section>`;
  },

  feedback() {
    const head = pageHead('feedback', t('feedbackSub'));
    if (SC().feedbackOpen === false) return head + `<section class="section"><div class="container">${empty('🔒').replace(t('empty'), t('fbClosed'))}</div></section>`;
    return head + `<section class="section"><div class="container" style="max-width:760px">
      <form class="card join-form reveal" id="fbForm" novalidate>
        <div class="field full"><label>${t('fbRating')}</label>
          <div class="stars" role="radiogroup">${[5, 4, 3, 2, 1].map((n) => `<input type="radio" name="rating" id="st${n}" value="${n}"><label for="st${n}" title="${num(n)}">★</label>`).join('')}</div></div>
        <div class="field"><label>${t('fbName')}</label><input name="name" maxlength="100"></div>
        <div class="field"><label>${t('fbContact')}</label><input name="contact" maxlength="100"></div>
        <div class="field full"><label>${t('fbMsg')} <span class="req">*</span></label><textarea name="message" maxlength="1500" rows="5" required></textarea></div>
        <input type="text" name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
        <div class="full"><p class="muted" style="font-size:.85rem;margin-bottom:10px">🔒 ${t('sec3')}</p>
          <button class="btn btn-green" type="submit" style="width:100%">💬 ${t('sendFb')}</button></div>
        <div class="full" id="fbMsg"></div>
      </form></div></section>`;
  },

  privacy() {
    const pol = L(S().privacy || {}, 'policy');
    return pageHead('privacy') + `<section class="section"><div class="container grid-2">
      <div class="card reveal"><h3>🔒 ${t('privacyT')}</h3>${pol ? `<p class="text-block">${nl2br(pol)}</p>` : `<p class="muted">${t('empty')}</p>`}</div>
      <div class="card reveal"><h3>🛡️ ${t('securityT')}</h3><ul class="sec-list">${['sec1', 'sec2', 'sec3', 'sec4', 'sec5'].map((k) => `<li>${t(k)}</li>`).join('')}</ul></div>
    </div></section>`;
  },

  info(q) { return infoRoute(q) || PAGES.notfound(); },
  photo() { return photoPage(); },

  notfound() {
    return `<section class="nf"><div class="container nf-in">
      <div class="nf-code"><span>4</span><span class="nf-logo">${logoHTML(S())}</span><span>4</span></div>
      <h1>${t('notFound')}</h1><p>${t('notFoundSub')}</p>
      <div class="btns" style="justify-content:center"><a class="btn btn-green" href="#home">🏠 ${t('goHome')}</a><button class="btn btn-light" type="button" data-open-search>🔍 ${t('searchSite').replace('...', '')}</button></div>
    </div></section>`;
  },

  notices() {
    const list = sortByDate(D.notices).sort((a, b) => (b.important ? 1 : 0) - (a.important ? 1 : 0));
    return pageHead('notices') + `<section class="section"><div class="container" style="max-width:900px">
      ${list.length ? `<div class="notice-list">${list.map(noticeItem).join('')}</div>` : empty('📢')}</div></section>`;
  },

  contact() {
    const c = S().contact, s = S().school;
    const fb = c.facebook ? `<a href="${esc(c.facebook)}" target="_blank" rel="noopener">${esc(c.facebook)}</a>` : '—';
    return pageHead('contact') + `<section class="section"><div class="container grid-2">
      <div class="card c-card reveal"><div class="c-ico">📍</div><div><h4>${t('address')}</h4><p>${esc(L(s, 'name'))}<br>${val(L(s, 'address'))}</p></div></div>
      <div class="card c-card reveal"><div class="c-ico">✉️</div><div><h4>${t('email')}</h4><p>${c.email ? `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : '—'}</p></div></div>
      <div class="card c-card reveal"><div class="c-ico">📞</div><div><h4>${t('phone')}</h4><p>${c.phone ? `<a href="tel:${esc(c.phone)}">${esc(num(c.phone))}</a>` : '—'}</p></div></div>
      <div class="card c-card reveal"><div class="c-ico">📘</div><div><h4>${t('facebook')}</h4><p>${fb}</p></div></div>
      ${L(c, 'meeting') ? `<div class="card c-card reveal"><div class="c-ico">🗓️</div><div><h4>${t('meeting')}</h4><p>${esc(L(c, 'meeting'))}</p></div></div>` : ''}
    </div>
    <div class="container" style="margin-top:22px">${socialHTML(true)}
      ${SC().feedbackOpen !== false ? `<div class="card fb-cta reveal"><div><h3>💬 ${t('feedbackT')}</h3><p>${t('feedbackSub')}</p></div><a class="btn btn-green" href="#feedback">${t('feedback')} →</a></div>` : ''}
    </div></section>${ctaBand()}`;
  },

  join() {
    const head = `<section class="page-head"><div class="container"><div class="crumb"><a href="#home">${t('home')}</a> / ${t('joinUs')}</div><h1>${t('joinT')}</h1><p>${t('joinSub')}</p></div></section>`;
    if (SC().joinOpen === false) return head + `<section class="section"><div class="container">${empty('🔒').replace(t('empty'), t('joinClosed'))}</div></section>`;
    return head + `<section class="section"><div class="container join-wrap">
      <div class="join-side reveal">
        <div class="logo-ring sm">${logoHTML(S())}</div>
        <h3>${esc(L(S().unit, 'group'))}</h3>
        ${L(S().site, 'tagline') ? `<p class="tagline-s">“${esc(L(S().site, 'tagline'))}”</p>` : ''}
        ${L(SC(), 'motto') ? `<p class="j-motto">⚜️ ${esc(L(SC(), 'motto'))}</p>` : ''}
        <ul>${lines(L(SC(), 'skills')).slice(0, 4).map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      </div>
      <form class="card join-form reveal" id="joinForm" novalidate>
        <div class="field full"><label>${t('fName')} <span class="req">*</span></label><input name="name" required maxlength="100"></div>
        <div class="field"><label>${t('fClass')} <span class="req">*</span></label><input name="cls" required maxlength="40"></div>
        <div class="field"><label>${t('fRoll')}</label><input name="roll" maxlength="20"></div>
        <div class="field"><label>${t('fGuardian')}</label><input name="guardian" maxlength="100"></div>
        <div class="field"><label>${t('fPhone')} <span class="req">*</span></label><input name="phone" required inputmode="tel" maxlength="14" placeholder="01XXXXXXXXX"><div class="hint">${t('phoneHint')}</div></div>
        <div class="field full"><label>${t('fPatrol')}</label><select name="patrol"><option value="">${t('any')}</option>
          ${D.patrols.map((p) => `<option value="${esc(p.name_en || p.name_bn)}">${esc(p.icon || '')} ${esc(L(p, 'name'))}</option>`).join('')}</select></div>
        <div class="field full"><label>${t('fMsg')}</label><textarea name="message" maxlength="1000" rows="4"></textarea></div>
        <input type="text" name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
        <div class="full"><p class="muted" style="font-size:.85rem;margin-bottom:10px">${t('privacyNote')}</p>
          <button class="btn btn-green" type="submit" style="width:100%">⚜️ ${t('submit')}</button></div>
        <div class="full" id="joinMsg"></div>
      </form>
    </div></section>`;
  }
};

function sortByDate(arr) { return [...arr].sort((a, b) => String(b.date || '').localeCompare(String(a.date || ''))); }

// ---------- Learn Scouting ----------
const READ_KEY = 'gkui_read_lessons';
function lessons() {
  const own = Array.isArray(D.lessons) ? D.lessons : [];
  return own.length ? own : LESSONS; // built-in lessons until the admin adds/uploads their own
}
function readSet() { try { return new Set(JSON.parse(localStorage.getItem(READ_KEY) || '[]')); } catch (e) { return new Set(); } }
function markRead(id) { const r = readSet(); if (r.has(id)) return; r.add(id); try { localStorage.setItem(READ_KEY, JSON.stringify([...r])); } catch (e) { /* ignore */ } }
const lessonNo = (i) => num(String(i + 1).padStart(2, '0'));
function readMins(x) {
  const words = String(L(x, 'body') || '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 110));
}
function inlineMd(s) { return esc(s).replace(/\[([^\]]+)\]\((#[^)\s]*|https?:\/\/[^)\s]+)\)/g, (m, tx, h) => `<a href="${h}"${h[0] === '#' ? '' : ' target="_blank" rel="noopener"'}>${tx}</a>`).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g, '$1<em>$2</em>'); }
function lessonBody(txt) {
  const out = []; let list = null, para = [], hn = 0;
  const flushP = () => { if (para.length) { out.push(`<p>${para.map(inlineMd).join('<br>')}</p>`); para = []; } };
  const flushL = () => { if (list) { out.push(`<ul>${list.map((li) => `<li>${inlineMd(li)}</li>`).join('')}</ul>`); list = null; } };
  String(txt || '').split(/\r?\n/).forEach((raw) => {
    const ln = raw.trim();
    if (!ln) { flushP(); flushL(); return; }
    if (ln.startsWith('## ')) { flushP(); flushL(); out.push(`<h2 id="sec-${++hn}">${inlineMd(ln.slice(3))}</h2>`); return; }
    if (/^[-•] /.test(ln)) { flushP(); (list = list || []).push(ln.slice(2)); return; }
    if (ln.startsWith('> ')) { flushP(); flushL(); out.push(`<blockquote>${inlineMd(ln.slice(2))}</blockquote>`); return; }
    flushL(); para.push(ln);
  });
  flushP(); flushL();
  return out.join('');
}
function learnProgress(done, total) {
  const pct = total ? Math.round((done / total) * 100) : 0;
  return `<div class="learn-prog reveal"><div class="lp-txt">📖 ${t('readProgress')} <b>${num(done)}/${num(total)}</b>${t('topics')}</div>
    <div class="lp-bar"><span style="width:${pct}%"></span></div><b class="lp-pct">${num(pct)}%</b></div>`;
}
function lessonCard(x, i, isRead) {
  return `<a class="lesson-card reveal${isRead ? ' read' : ''}" href="#learn?t=${encodeURIComponent(x.id)}">
    <div class="lc-top"><span class="lc-ico">${esc(x.icon || '📘')}</span><span class="lc-no">${lessonNo(i)}</span></div>
    <h3>${esc(L(x, 'title'))}</h3>
    ${L(x, 'summary') ? `<p>${esc(L(x, 'summary'))}</p>` : ''}
    <div class="lc-foot"><span>⏱️ ${num(readMins(x))} ${t('minRead')}</span><span class="lc-go">${isRead ? `✓ ${t('readDone')}` : `${t('readLesson')} →`}</span></div>
  </a>`;
}
function lessonPage(list, i) {
  const x = list[i], read = readSet(), c = LCat(x.cat || DEFAULT_CAT[x.id] || 'fundamentals');
  const kn = KNOWLEDGE.find((k) => k.ref === x.id);
  const quizN = QUIZ.filter((qq) => qq.ref === x.id).length;
  return readerPage(x, { crumbs: [[t('learn'), '#learn'], [catLabel(c), `#learn?c=${c.id}`]], kicker: `${c.icon} ${catLabel(c)} · ${lessonNo(i)}/${num(list.length)}`,
    seq: list.map((y, j) => ({ href: `#learn?t=${encodeURIComponent(y.id)}`, title: L(y, 'title'), read: read.has(y.id), no: lessonNo(j) })), idx: i,
    asideTitle: `📘 ${t('allTopics')}`, asideTop: kn ? `<a class="toc-kn" href="#knowledge">📜 ${t('knowledge')}</a>` : '',
    after: quizN ? `<a class="quiz-cta reveal" href="#quiz" style="margin-top:22px"><span class="qc-ico">🧠</span><span><b>${t('testYourself')}</b><small>${t('quizSub')}</small></span><span class="btn btn-white btn-sm">${t('takeQuiz')} →</span></a>` : '',
    endLink: [t('learnHubT'), '#learn'] });
}
function learnSkillsHTML() {
  const sk = infoList().filter((x) => x.group === 'skills'); if (!sk.length) return '';
  return `<div class="sec-head" style="margin-top:44px"><h2>🛠️ ${t('skillsT')}</h2><a href="#info">${t('details')} →</a></div>
    <p class="muted" style="margin:-14px 0 22px">${t('skillsSub')}</p>
    <div class="learn-grid">${sk.map((x) => `<a class="lesson-card reveal" href="${infoHref(x.id)}"><div class="lc-top"><span class="lc-ico">${esc(x.icon || '🛠️')}</span></div>
      <h3>${esc(L(x, 'title'))}</h3>${L(x, 'summary') ? `<p>${esc(L(x, 'summary'))}</p>` : ''}
      <div class="lc-foot"><span>⏱️ ${num(readMins(x))} ${t('minRead')}</span><span class="lc-go">${t('readLesson')} →</span></div></a>`).join('')}</div>`;
}
function learnHomeHTML() {
  const list = lessons().filter((x) => x.featured !== false);
  if (!list.length) return '';
  const all = lessons(), read = readSet();
  return `<section class="section learn-home"><div class="container">
    <div class="lh-intro reveal"><span class="lh-chip">⚜️ ${t('learnHint')}</span>
      <h2>📘 ${t('learn')}</h2><p>${t('learnSub')}</p></div>
    <div class="learn-tiles">${list.map((x) => { const i = all.indexOf(x); return `<a class="learn-tile reveal${read.has(x.id) ? ' read' : ''}" href="#learn?t=${encodeURIComponent(x.id)}">
      <span class="lt-no">${lessonNo(i)}</span><span class="lt-ico">${esc(x.icon || '📘')}</span><b>${esc(L(x, 'title'))}</b>${read.has(x.id) ? '<span class="lt-ok">✓</span>' : ''}</a>`; }).join('')}</div>
    <div class="btns" style="justify-content:center;margin-top:22px"><a class="btn btn-red" href="#learn">📘 ${t('learnAll')} →</a></div>
  </div></section>`;
}


// ============================================================
//  v7 — PORTAL: Knowledge, Learning Hub, Quiz, Activity archive,
//  Events, Timeline, Achievements, Patrols, Gallery, FAQ, Glossary
// ============================================================
const enc = encodeURIComponent;
const yearOf = (d) => (String(d || '').match(/^\d{4}/) || [''])[0];
const todayISO = () => { const d = new Date(); return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
const cut = (s, n = 160) => { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1).replace(/\s\S*$/, '') + '…' : s; };
const plain = (s) => String(s || '').replace(/^#+\s*|^[-•>]\s*/gm, '').replace(/\*\*?|\[([^\]]+)\]\([^)]*\)/g, (m, a) => a || '');
const LCat = (id) => LEARN_CATS.find((c) => c.id === id) || LEARN_CATS[0];
const catLabel = (c) => (getLang() === 'bn' ? c.bn : c.en);
function mergedList(builtIn, own) {
  const byId = new Map(builtIn.map((x) => [x.id, x]));
  (Array.isArray(own) ? own : []).forEach((x) => byId.set(x.id, { ...(byId.get(x.id) || {}), ...x }));
  return [...byId.values()].filter((x) => !x.hidden).sort((a, b) => (+a.order || 0) - (+b.order || 0));
}
const faqList = () => mergedList(FAQ, D.faq);
const glossList = () => mergedList(GLOSSARY, D.glossary).sort((a, b) => String(L(a, 'term')).localeCompare(String(L(b, 'term')), getLang() === 'bn' ? 'bn' : 'en'));
const milestoneList = () => mergedList(MILESTONES, D.timeline);
const photosFor = (key, id) => D.gallery.filter((g) => g[key] && g[key] === id);
function leaderBy(re, idx) { return D.team.find((m) => re.test(`${m.role_en || ''} ${m.role_bn || ''}`)) || D.team[idx]; }
function unitLeaders() {
  const ul = D.team.find((m) => /unit leader|ইউনিট লিডার/i.test(`${m.role_en || ''} ${m.role_bn || ''}`) && !/assist|সহকারী/i.test(`${m.role_en || ''} ${m.role_bn || ''}`)) || D.team[0];
  const al = leaderBy(/assist|সহকারী/i, 1);
  return { ul, al: al === ul ? null : al };
}
// live tokens used by FAQ answers and composed pages — always the admin's data
function fillTokens(s) {
  const st = S(), { ul, al } = unitLeaders();
  const list = D.patrols.map((p) => L(p, 'name')).filter(Boolean);
  const map = {
    group: L(st.unit, 'group') || L(st.unit, 'org') || '—', school: L(st.school, 'name') || '—',
    members: blank(st.unit.activeMembers) ? '—' : num(st.unit.activeMembers), patrolCount: num(D.patrols.length),
    patrolNames: list.length ? list.join(getLang() === 'bn' ? ', ' : ', ') : '—',
    patrolLeaders: D.patrols.length ? '\n' + D.patrols.map((p) => { const m = memberById(p.leaderId); return `- **${L(p, 'name')}:** ${m ? L(m, 'name') : '—'}`; }).join('\n') : '—',
    unitLeader: ul ? L(ul, 'name') || '—' : '—', asstLeader: al ? L(al, 'name') || '—' : '—',
    headteacher: L(st.school, 'headteacher') || '—'
  };
  return String(s || '').replace(/\{(\w+)\}/g, (m, k) => (k in map ? map[k] : m));
}

// ---------- article tools: table of contents + font size ----------
const FS_KEY = 'gkui_fs';
const fsLevel = () => { try { return Math.max(0, Math.min(3, +localStorage.getItem(FS_KEY) || 0)); } catch (e) { return 0; } };
function tocFrom(html) {
  const hs = [...html.matchAll(/<h2 id="(sec-\d+)">(.*?)<\/h2>/g)];
  return hs.length > 1 ? `<nav class="art-toc" aria-label="${t('inThisLesson')}"><b>${t('inThisLesson')}</b>${hs.map(([, id, tx]) => `<button type="button" data-jump="${id}">${tx}</button>`).join('')}</nav>` : '';
}
const artTools = (mins) => `<div class="art-tools">${mins ? `<span class="at-time">${ic('clock')} ${num(mins)} ${t('minRead')}</span>` : '<span></span>'}
  <span class="at-fs" role="group" aria-label="${t('textSize')}"><button type="button" data-fs="-1" aria-label="${t('smaller')}">A−</button><button type="button" data-fs="1" aria-label="${t('larger')}">A+</button></span></div>`;

// ============ LEARNING HUB ============
function hubItems() {
  const ls = lessons().map((x) => ({ kind: 'lesson', id: x.id, x, cat: x.cat || DEFAULT_CAT[x.id] || 'fundamentals', href: `#learn?t=${enc(x.id)}` }));
  const inf = infoList().filter((x) => x.group === 'skills' || x.cat || DEFAULT_CAT[x.id]).map((x) => ({ kind: 'info', id: x.id, x, cat: x.cat || DEFAULT_CAT[x.id] || 'skills', href: infoHref(x.id) }));
  const order = LEARN_CATS.map((c) => c.id);
  return [...ls, ...inf].sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat) || (+a.x.order || 0) - (+b.x.order || 0));
}
function hubCard(it, read) {
  const x = it.x, c = LCat(it.cat), done = read.has(it.id);
  return `<a class="lesson-card hub-card reveal${done ? ' read' : ''}" href="${it.href}">
    <div class="lc-top"><span class="lc-ico">${esc(x.icon || c.icon)}</span><span class="lc-cat">${esc(catLabel(c))}</span></div>
    <h3>${esc(L(x, 'title'))}</h3>${L(x, 'summary') ? `<p>${esc(cut(L(x, 'summary'), 120))}</p>` : ''}
    <div class="lc-foot"><span>⏱️ ${num(readMins(x))} ${t('minRead')}</span><span class="lc-go">${done ? `✓ ${t('readDone')}` : `${t('readLesson')} →`}</span></div></a>`;
}
function progressRing(done, total, size = 'lg') {
  const pct = total ? Math.round(done / total * 100) : 0;
  return `<div class="pring ${size}" style="--p:${pct}" role="img" aria-label="${num(pct)}%"><span><b>${num(pct)}%</b><small>${num(done)}/${num(total)}</small></span></div>`;
}
function learnHub(q) {
  const items = hubItems(), read = readSet();
  const done = items.filter((it) => read.has(it.id)).length;
  const sel = LEARN_CATS.some((c) => c.id === q.get('c')) ? q.get('c') : '';
  const featured = []; LEARN_CATS.forEach((c) => { const f = items.find((it) => it.cat === c.id && it.x.featured !== false); if (f && featured.length < 4) featured.push(f); });
  const recos = items.filter((it) => !read.has(it.id)).slice(0, 3);
  return `<section class="page-head hub-head"><div class="ph-orb"></div><div class="container">
      <div class="ph-top">${backPill()}<div class="crumb"><a href="#home">${t('home')}</a> / ${t('learn')}</div></div>
      <div class="hub-hero"><div><span class="lh-no">⚜️ ${t('learnHubKicker')}</span><h1>${t('learnHubT')}</h1><p>${t('learnSub')}</p>
        <div class="hub-search"><span>${ic('search')}</span><input id="lSearch" type="search" placeholder="${t('searchLessons')}" value="${esc(q.get('q') || '')}" aria-label="${t('searchLessons')}"></div></div>
        <div class="hub-prog">${progressRing(done, items.length)}<p>${t('yourProgress')}<small>${t('progressLocal')}</small></p></div></div>
      ${shareBar()}
    </div></section>
    <section class="section"><div class="container">
      <div class="chips hub-cats" role="tablist">${[{ id: '', icon: '📚', bn: 'সব', en: 'All' }, ...LEARN_CATS].map((c) => {
        const n = c.id === 'resources' ? RESOURCES.length : c.id ? items.filter((it) => it.cat === c.id).length : items.length;
        return `<button type="button" class="chip-f${c.id === sel ? ' on' : ''}" data-lcat="${c.id}" role="tab" aria-selected="${c.id === sel}">${esc(c.icon)} ${esc(catLabel(c))} <small>${num(n)}</small></button>`; }).join('')}</div>
      <div id="hubTop"${sel || q.get('q') ? ' hidden' : ''}>
        ${recos.length ? `<div class="sec-head"><h2>🎯 ${t('recommended')}</h2></div><div class="learn-grid reco">${recos.map((it) => hubCard(it, read)).join('')}</div>`
          : `<div class="hub-done reveal"><span>🏆</span><div><b>${t('allReadT')}</b><p>${t('allRead')}</p></div><a class="btn btn-red" href="#quiz">🧠 ${t('takeQuiz')}</a></div>`}
        <div class="sec-head" style="margin-top:34px"><h2>⭐ ${t('featuredLessons')}</h2></div>
        <div class="feat-lessons">${featured.map((it, i) => `<a class="fl-card reveal${i === 0 ? ' big' : ''}" href="${it.href}" style="transition-delay:${i * 60}ms">
          <span class="fl-ico">${esc(it.x.icon || LCat(it.cat).icon)}</span><small>${esc(catLabel(LCat(it.cat)))}</small><b>${esc(L(it.x, 'title'))}</b>
          ${i === 0 && L(it.x, 'summary') ? `<p>${esc(cut(L(it.x, 'summary'), 150))}</p>` : ''}<span class="fl-go">${read.has(it.id) ? '✓ ' + t('readDone') : t('readLesson') + ' →'}</span></a>`).join('')}</div>
      </div>
      <div id="lList"></div>
    </div></section>`;
}
function renderHub() {
  const box = $('#lList'); if (!box) return;
  const qv = ($('#lSearch')?.value || '').trim().toLowerCase();
  const sel = $('.hub-cats .chip-f.on')?.dataset.lcat || '';
  const top = $('#hubTop'); if (top) top.hidden = !!(qv || sel);
  const read = readSet(), items = hubItems();
  const match = (it) => !qv || bnToEn(`${it.x.title_bn || ''} ${it.x.title_en || ''} ${it.x.summary_bn || ''} ${it.x.summary_en || ''} ${it.x.body_bn || ''} ${it.x.body_en || ''}`.toLowerCase()).includes(bnToEn(qv));
  const resources = () => `<div class="res-grid">${RESOURCES.map((r) => `<a class="res reveal" href="${esc(r.url)}" target="_blank" rel="noopener"><span class="res-ico">${esc(r.icon)}</span><span><b>${esc(getLang() === 'bn' ? r.bn : r.en)}</b><small>${esc(getLang() === 'bn' ? r.d_bn : r.d_en)}</small></span><span class="res-go">↗</span></a>`).join('')}
    ${[['#knowledge', '📜', 'knowledge', 'knowledgeSub'], ['#glossary', '🔤', 'glossary', 'glossarySub'], ['#faq', '❓', 'faq', 'faqSub'], ['#downloads', '📥', 'downloads', 'dlSub']].map(([h, i, k, sk]) => `<a class="res reveal" href="${h}"><span class="res-ico">${i}</span><span><b>${t(k)}</b><small>${t(sk)}</small></span><span class="res-go">→</span></a>`).join('')}</div>`;
  const quizCard = () => `<a class="quiz-cta reveal" href="#quiz"><span class="qc-ico">🧠</span><span><b>${t('quizT')}</b><small>${t('quizSub')} · ${num(QUIZ.length)} ${t('questions')}</small></span><span class="btn btn-white btn-sm">${t('takeQuiz')} →</span></a>`;
  const cats = sel ? [LCat(sel)] : LEARN_CATS;
  let html = '', total = 0;
  cats.forEach((c) => {
    const list = items.filter((it) => it.cat === c.id && match(it)); total += list.length;
    const extra = c.id === 'resources' && !qv ? resources() : c.id === 'knowledge' && !qv ? quizCard() : '';
    if (!list.length && !extra) return;
    html += `<div class="hub-sec"><div class="sec-head"><h2>${esc(c.icon)} ${esc(catLabel(c))}</h2>${!sel ? `<button type="button" class="link-btn" data-lcat-go="${c.id}">${t('viewAll')} →</button>` : ''}</div>
      <p class="muted hub-sub">${esc(getLang() === 'bn' ? c.sub_bn : c.sub_en)}</p>${extra}
      ${list.length ? `<div class="learn-grid">${list.map((it) => hubCard(it, read)).join('')}</div>` : ''}</div>`;
  });
  box.innerHTML = qv && !total ? `<div class="empty"><span class="e-ico">🔎</span>${t('noResults')}</div>` : (qv ? `<p class="count-note">${num(total)} ${t('showing')}</p>` : '') + html;
  observeReveals(); autoIconize(box);
}
function bindHub() {
  if (!$('#lList')) return;
  renderHub();
  $('#lSearch')?.addEventListener('input', renderHub);
}
// one delegated handler for all v7 page controls (no listener build-up across renders)
document.addEventListener('click', (e) => {
  const lc = e.target.closest('[data-lcat],[data-lcat-go]');
  if (lc) {
    const id = lc.dataset.lcat ?? lc.dataset.lcatGo;
    document.querySelectorAll('.hub-cats .chip-f').forEach((x) => { const on = x.dataset.lcat === id; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); });
    renderHub();
    if (lc.dataset.lcatGo !== undefined) $('.hub-cats')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  const fq = e.target.closest('.fq-cats [data-fqc]');
  if (fq) { document.querySelectorAll('.fq-cats .chip-f').forEach((x) => x.classList.toggle('on', x === fq)); return renderFaq(); }
  const gl = e.target.closest('.gl-cats [data-glc]');
  if (gl) { document.querySelectorAll('.gl-cats .chip-f').forEach((x) => x.classList.toggle('on', x === gl)); return renderGloss(); }
  const fs = e.target.closest('[data-fs]');
  if (fs) {
    const v = Math.max(0, Math.min(3, fsLevel() + +fs.dataset.fs));
    try { localStorage.setItem(FS_KEY, v); } catch (er) { /* ignore */ }
    const art = $('.lesson-body.card'); if (art) art.className = art.className.replace(/\bfs-\d\b/, 'fs-' + v);
    return;
  }
  const jp = e.target.closest('[data-jump]');
  if (jp) { document.getElementById(jp.dataset.jump)?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }
});
document.addEventListener('change', (e) => {
  if (e.target.id === 'gYear') { const c = e.target.dataset.cat, y = e.target.value; location.hash = '#gallery' + (c || y ? '?' + [c ? 'cat=' + enc(c) : '', y ? 'y=' + y : ''].filter(Boolean).join('&') : ''); }
});

// ============ READER (lessons, knowledge chapters) ============
function readerPage(x, o) {
  const body = lessonBody(L(x, 'body'));
  const seq = o.seq || [], i = o.idx ?? -1, prev = seq[i - 1], next = seq[i + 1];
  return `<section class="page-head lesson-head"><div class="ph-orb"></div><div class="container">
      <div class="ph-top">${backPill()}<div class="crumb"><a href="#home">${t('home')}</a>${(o.crumbs || []).map(([l, h]) => ` / <a href="${h}">${esc(l)}</a>`).join('')} / ${esc(L(x, 'title'))}</div></div>
      <div class="lh-row"><span class="lh-ico">${esc(x.icon || '📘')}</span><div>
        <span class="lh-no">${esc(o.kicker || '')}</span>
        <h1>${esc(L(x, 'title'))}</h1>${L(x, 'summary') ? `<p>${esc(L(x, 'summary'))}</p>` : ''}</div></div>
      ${shareBar()}
    </div></section>
    <section class="section"><div class="container lesson-wrap">
      <article class="lesson-body card fs-${fsLevel()}">
        ${artTools(readMins(x))}${tocFrom(body)}
        ${o.before || ''}${body || `<p class="muted">${t('empty')}</p>`}${o.after || ''}
        ${srcHTML(x.sources)}
        <div class="lesson-nav">
          ${prev ? `<a class="ln-btn" href="${prev.href}"><small>← ${t('prevLesson')}</small><b>${esc(prev.title)}</b></a>` : '<span></span>'}
          ${next ? `<a class="ln-btn nx" href="${next.href}"><small>${t('nextLesson')} →</small><b>${esc(next.title)}</b></a>` : (o.endLink ? `<a class="ln-btn nx" href="${o.endLink[1]}"><small>${t('allTopics')} →</small><b>${esc(o.endLink[0])}</b></a>` : '<span></span>')}
        </div>
      </article>
      ${seq.length ? `<aside class="lesson-toc card"><h4>${esc(o.asideTitle || t('allTopics'))}</h4>${o.asideTop || ''}<ol>
        ${seq.map((y, j) => `<li><a href="${y.href}" class="${j === i ? 'on' : ''}${y.read || j === i ? ' rd' : ''}"><span>${y.no || num(j + 1)}</span>${esc(y.title)}</a></li>`).join('')}
      </ol></aside>` : ''}
    </div></section>`;
}

// ============ SCOUT KNOWLEDGE & HISTORY ============
const lessonById = (id) => lessons().find((x) => x.id === id) || LESSONS.find((x) => x.id === id);
function sectionOf(body, re) { // a "## heading" section from a researched lesson
  const parts = String(body || '').split(/\n(?=## )/);
  const p = parts.find((s) => re.test(s.split('\n')[0])); return p ? p.trim() : '';
}
function chapterItem(ch) {
  if (ch.type === 'lesson') return lessonById(ch.ref);
  if (ch.type === 'motto') {
    const l = lessonById('l06') || {}, sc = SC(), st = S();
    const bn = [sectionOf(l.body_bn, /মূলমন্ত্র/), sectionOf(l.body_bn, /সালাম/)].filter(Boolean).join('\n\n');
    const en = [sectionOf(l.body_en, /motto/i), sectionOf(l.body_en, /salute/i)].filter(Boolean).join('\n\n');
    const tag = (lng) => (st.site['tagline_' + lng] ? `\n\n## ${lng === 'bn' ? 'আমাদের ইউনিটের ব্রত' : 'Our unit’s watchword'}\n**“${st.site['tagline_' + lng]}”** — ${lng === 'bn' ? 'এটি আমাদের ইউনিটের লোগোতেও লেখা আছে।' : 'it is also written on our unit logo.'}` : '');
    return { icon: '⚜️', title_bn: ch.bn, title_en: ch.en,
      summary_bn: sc.motto_bn ? `“${sc.motto_bn}” — ${sc.motto_en || ''}` : '', summary_en: sc.motto_en ? `“${sc.motto_en}”` : '',
      body_bn: bn + tag('bn'), body_en: en + tag('en'), sources: l.sources || '' };
  }
  return gkuiHistoryItem(ch);
}
function gkuiHistoryItem(ch) {
  const st = S(), sc = st.school, u = st.unit, { ul, al } = unitLeaders();
  const mk = (lng) => {
    const bn = lng === 'bn', g = (o, k) => o[`${k}_${lng}`] || o[`${k}_${bn ? 'en' : 'bn'}`] || '';
    const n = (v) => (bn ? String(v).replace(/[0-9]/g, (d) => '০১২৩৪৫৬৭৮৯'[d]) : String(v));
    const out = [];
    out.push(bn ? `**${g(u, 'group')}** হলো **${g(sc, 'name')}**-এর স্কাউট গ্রুপ (${g(u, 'type')})।${sc.established ? ` বিদ্যালয়টি ${n(sc.established)} সালে প্রতিষ্ঠিত` : ''}${sc.eiin ? ` (EIIN ${n(sc.eiin)})` : ''}${g(sc, 'address') ? ` এবং ${g(sc, 'address')}-এ অবস্থিত।` : '।'}`
      : `**${g(u, 'group')}** is the Scout Group (${g(u, 'type')}) of **${g(sc, 'name')}**.${sc.established ? ` The school was established in ${sc.established}` : ''}${sc.eiin ? ` (EIIN ${sc.eiin})` : ''}${g(sc, 'address') ? ` and is located in ${g(sc, 'address')}.` : '.'}`);
    if (u.established) out.push(bn ? `স্কাউট গ্রুপটির প্রতিষ্ঠাকাল: **${n(u.established)}**।` : `The Scout Group was established in **${u.established}**.`);
    if (g(u, 'history')) out.push(`## ${bn ? 'ইতিহাস' : 'History'}\n${g(u, 'history')}`);
    out.push(bn ? '## সাংগঠনিক অবস্থান\n- স্কাউট গ্রুপ (বিদ্যালয়)\n- বাংলাদেশ স্কাউটস, কোটালীপাড়া উপজেলা\n- বাংলাদেশ স্কাউটস, গোপালগঞ্জ জেলা\n- বাংলাদেশ স্কাউটস, ঢাকা অঞ্চল\n- বাংলাদেশ স্কাউটস, জাতীয় সদর দপ্তর — বিশ্ব স্কাউট সংস্থার (WOSM) সদস্য'
      : '## Where we belong\n- Scout Group (school)\n- Bangladesh Scouts, Kotalipara Upazila\n- Bangladesh Scouts, Gopalganj District\n- Bangladesh Scouts, Dhaka Region\n- Bangladesh Scouts, National Headquarters — a member of WOSM');
    const lead = [ul && `- **${g(ul, 'role') || (bn ? 'ইউনিট লিডার' : 'Unit Leader')}:** ${g(ul, 'name')}`, al && `- **${g(al, 'role') || (bn ? 'সহকারী ইউনিট লিডার' : 'Assistant Unit Leader')}:** ${g(al, 'name')}`,
      g(sc, 'headteacher') && `- **${bn ? 'প্রধান শিক্ষক' : 'Headteacher'}:** ${g(sc, 'headteacher')}`].filter(Boolean);
    if (lead.length) out.push(`## ${bn ? 'নেতৃত্ব' : 'Leadership'}\n${lead.join('\n')}`);
    if (D.patrols.length) out.push(`## ${bn ? 'উপদলসমূহ' : 'Patrols'}\n${bn ? `${blank(u.activeMembers) ? '' : `${n(u.activeMembers)} জন সক্রিয় সদস্য `}${n(D.patrols.length)}টি উপদলে সংগঠিত। ব্যাডেন-পাওয়েলের ঐতিহ্য অনুসারে উপদলগুলোর নাম বাংলাদেশের পরিচিত পাখির নামে:` : `${blank(u.activeMembers) ? 'Members are' : `${u.activeMembers} active members are`} organised in ${D.patrols.length} patrols, named after familiar birds of Bangladesh in Baden-Powell's tradition:`}\n${D.patrols.map((p) => { const m = memberById(p.leaderId); return `- **${g(p, 'name')}** — ${bn ? 'উপদল নেতা' : 'Patrol Leader'}: ${m ? g(m, 'name') : '—'}`; }).join('\n')}`);
    const ms = timelineEntries().slice(0, 6);
    if (ms.length) out.push(`## ${bn ? 'উল্লেখযোগ্য ঘটনা' : 'Notable events'}\n${ms.map((e) => `- **${n(e.year)}:** ${bn ? e.title_bn || e.title_en : e.title_en || e.title_bn}`).join('\n')}\n\n[${bn ? 'পূর্ণ টাইমলাইন দেখুন' : 'See the full timeline'}](#timeline)`);
    if (g(u, 'committee')) out.push(`## ${bn ? 'কমিটি' : 'Committee'}\n${g(u, 'committee')}`);
    return out.join('\n\n');
  };
  return { icon: '🏫', title_bn: ch.bn, title_en: ch.en,
    summary_bn: `${u.group_bn || u.group_en || ''}${S().site.tagline_bn ? ' — “' + S().site.tagline_bn + '”' : ''}`,
    summary_en: `${u.group_en || u.group_bn || ''}${S().site.tagline_en ? ' — “' + S().site.tagline_en + '”' : ''}`,
    body_bn: mk('bn'), body_en: mk('en'),
    sources: 'https://service.scouts.gov.bd/edirectory-region/1\nhttps://service.scouts.gov.bd/organogram' };
}
const chKey = (ch) => (ch.type === 'lesson' ? ch.ref : 'k-' + ch.id);
function knowledgeSeq(read) {
  return KNOWLEDGE.map((ch, j) => ({ href: `#knowledge?c=${ch.id}`, title: getLang() === 'bn' ? ch.bn : ch.en, read: read.has(chKey(ch)), no: num(j + 1) }));
}
function knowledgePage(q) {
  const read = readSet(), c = q.get('c');
  const idx = KNOWLEDGE.findIndex((ch) => ch.id === c);
  if (idx >= 0) {
    const ch = KNOWLEDGE[idx], x = chapterItem(ch); if (!x) return PAGES.notfound();
    const more = (ch.more || []).map(lessonById).filter(Boolean);
    const after = more.length ? `<h2>${t('furtherReading')}</h2><div class="info-chips">${more.map((m) => `<a class="info-chip" href="#learn?t=${enc(m.id)}"><span class="ic-ico">${esc(m.icon || '📘')}</span><span><b>${esc(L(m, 'title'))}</b><small>${esc(cut(L(m, 'summary'), 70))}</small></span></a>`).join('')}</div>` : '';
    const before = ch.type === 'motto' ? `<div class="motto-hero"><span class="mb-fleur">${FLEUR}</span><div><small>${t('mottoT')}</small><b>${esc(L(SC(), 'motto') || '')}</b>${L2(SC(), 'motto') ? `<em>${esc(L2(SC(), 'motto'))}</em>` : ''}</div></div>`
      : ch.type === 'gkui' ? factsBox([[t('groupName'), L(S().unit, 'group')], [t('unitType'), L(S().unit, 'type')], [t('unitEst'), S().unit.established ? num(S().unit.established) : ''], [t('regNo'), S().unit.regNo ? num(S().unit.regNo) : ''], [t('activeMembers'), blank(S().unit.activeMembers) ? '' : num(S().unit.activeMembers)], [t('patrolsCount'), D.patrols.length ? num(D.patrols.length) : '']]) : '';
    return readerPage(x, { crumbs: [[t('knowledge'), '#knowledge']], kicker: `${t('knowledge')} · ${t('chapter')} ${num(idx + 1)}/${num(KNOWLEDGE.length)}`,
      seq: knowledgeSeq(read), idx, before, after, asideTitle: `📜 ${t('chapters')}`, endLink: [t('takeQuiz'), '#quiz'] });
  }
  const done = KNOWLEDGE.filter((ch) => read.has(chKey(ch))).length;
  const extra = ['l03', 'l05', 'l07', 'l08'].map(lessonById).filter(Boolean);
  return pageHead('knowledge', t('knowledgeSub')) + `<section class="section"><div class="container">
    <div class="kn-wrap">
      <ol class="kn-list">${KNOWLEDGE.map((ch, j) => { const x = chapterItem(ch) || {}; const rd = read.has(chKey(ch));
        return `<li class="reveal" style="transition-delay:${j * 50}ms"><a class="kn-item${rd ? ' read' : ''}" href="#knowledge?c=${ch.id}">
          <span class="kn-no">${num(j + 1)}</span><span class="kn-ico">${esc(ch.icon)}</span>
          <span class="kn-txt"><b>${esc(getLang() === 'bn' ? ch.bn : ch.en)}</b><small>${esc(cut(plain(L(x, 'summary')), 110))}</small></span>
          <span class="kn-go">${rd ? '✓' : '→'}</span></a></li>`; }).join('')}</ol>
      <aside class="kn-side">
        <div class="card kn-prog reveal">${progressRing(done, KNOWLEDGE.length, 'md')}<div><b>${t('yourProgress')}</b><small>${t('progressLocal')}</small></div></div>
        <a class="quiz-cta reveal" href="#quiz"><span class="qc-ico">🧠</span><span><b>${t('quizT')}</b><small>${t('quizSub')}</small></span></a>
        ${extra.length ? `<div class="card reveal"><h3>📚 ${t('furtherReading')}</h3><div class="kn-more">${extra.map((m) => `<a href="#learn?t=${enc(m.id)}"><span>${esc(m.icon || '📘')}</span>${esc(L(m, 'title'))}</a>`).join('')}</div></div>` : ''}
        <a class="card kn-gl reveal" href="#glossary"><b>🔤 ${t('glossary')}</b><small>${t('glossarySub')}</small></a>
      </aside>
    </div></div></section>`;
}

// ============ QUIZ ============
const QUIZ_KEY = 'gkui_quiz_best';
let QZ = null;
function quizPage() {
  let best = 0; try { best = +localStorage.getItem(QUIZ_KEY) || 0; } catch (e) { /* ignore */ }
  return pageHead('quiz', t('quizSub')) + `<section class="section"><div class="container" style="max-width:820px">
    <div class="card quiz-box reveal" id="quizBox">
      <div class="qz-start"><span class="qz-big">🧠</span><h2>${t('quizT')}</h2>
        <p>${t('quizIntro').replace('{n}', num(Math.min(10, QUIZ.length)))}</p>
        ${best ? `<p class="qz-best">🏅 ${t('bestScore')}: <b>${num(best)}/${num(Math.min(10, QUIZ.length))}</b></p>` : ''}
        <button class="btn btn-green" type="button" data-qz="start">▶ ${t('startQuiz')}</button>
        <p class="muted small-note">🔒 ${t('progressLocal')}</p></div>
    </div></div></section>`;
}
function qzRender() {
  const box = $('#quizBox'); if (!box || !QZ) return;
  const bn = getLang() === 'bn';
  if (QZ.i >= QZ.list.length) {
    const n = QZ.list.length, sc = QZ.score;
    let best = 0; try { best = +localStorage.getItem(QUIZ_KEY) || 0; if (sc > best) localStorage.setItem(QUIZ_KEY, sc); } catch (e) { /* ignore */ }
    const msg = sc === n ? t('qzPerfect') : sc >= n * 0.7 ? t('qzGreat') : t('qzKeep');
    box.innerHTML = `<div class="qz-start"><span class="qz-big">${sc === n ? '🏆' : sc >= n * 0.7 ? '🎉' : '📘'}</span><h2>${num(sc)} / ${num(n)}</h2><p>${msg}</p>
      <div class="qz-review">${QZ.list.map((x, k) => `<div class="${QZ.ans[k] === x.a ? 'ok' : 'no'}"><b>${num(k + 1)}. ${esc(bn ? x.q_bn : x.q_en)}</b><small>✔ ${esc((bn ? x.opts_bn : x.opts_en)[x.a])} — <a href="${/^s\d/.test(x.ref) ? infoHref(x.ref) : '#learn?t=' + enc(x.ref)}">${t('readLesson')} →</a></small></div>`).join('')}</div>
      <div class="btns" style="justify-content:center"><button class="btn btn-green" type="button" data-qz="start">🔁 ${t('tryAgain')}</button><a class="btn btn-light" href="#learn">📘 ${t('learn')}</a></div></div>`;
    return;
  }
  const x = QZ.list[QZ.i], opts = bn ? x.opts_bn : x.opts_en, picked = QZ.ans[QZ.i];
  box.innerHTML = `<div class="qz-top"><span>${t('question')} ${num(QZ.i + 1)}/${num(QZ.list.length)}</span><span>✔ ${num(QZ.score)}</span></div>
    <div class="lp-bar qz-bar"><span style="width:${(QZ.i / QZ.list.length) * 100}%"></span></div>
    <h2 class="qz-q">${esc(bn ? x.q_bn : x.q_en)}</h2>
    <div class="qz-opts" role="radiogroup">${opts.map((o, k) => `<button type="button" class="qz-opt${picked != null ? (k === x.a ? ' right' : k === picked ? ' wrong' : '') : ''}" data-qa="${k}" ${picked != null ? 'disabled' : ''} role="radio" aria-checked="${picked === k}"><span>${'কখগঘ'[k] && bn ? 'কখগঘ'[k] : 'ABCD'[k]}</span>${esc(o)}</button>`).join('')}</div>
    ${picked != null ? `<div class="qz-exp ${picked === x.a ? 'ok' : 'no'}">${picked === x.a ? '✅ ' + t('correct') : '❌ ' + t('wrongAns')} — ${esc(bn ? x.x_bn : x.x_en)}</div>
      <div class="btns" style="justify-content:flex-end"><button class="btn btn-green" type="button" data-qz="next">${QZ.i + 1 < QZ.list.length ? t('nextQ') + ' →' : t('seeResult') + ' →'}</button></div>` : ''}`;
  box.querySelector(picked != null ? '[data-qz="next"]' : '.qz-opt')?.focus({ preventScroll: true });
}
document.addEventListener('click', (e) => {
  const st = e.target.closest('[data-qz]'), a = e.target.closest('[data-qa]');
  if (st && st.dataset.qz === 'start') { const pool = [...QUIZ].sort(() => Math.random() - 0.5).slice(0, Math.min(10, QUIZ.length)); QZ = { list: pool, i: 0, score: 0, ans: [] }; qzRender(); }
  else if (st && st.dataset.qz === 'next' && QZ) { QZ.i++; qzRender(); $('#quizBox')?.scrollIntoView({ block: 'nearest' }); }
  else if (a && QZ && QZ.ans[QZ.i] == null) { const k = +a.dataset.qa; QZ.ans[QZ.i] = k; if (k === QZ.list[QZ.i].a) QZ.score++; qzRender(); }
});

// ============ ACTIVITIES ARCHIVE ============
function actCardV7(a, kind = 'activity') {
  const ach = kind === 'achievement', loc = L(a, 'location'), cat = L(a, 'category');
  const nPh = photosFor(ach ? 'achievementId' : 'activityId', a.id).length;
  return `<article class="act-card act7 reveal clickable ${ach ? 'ach' : ''}" ${goAttr(infoHref(kind, a.id))}>
    <div class="thumb">${a.image ? `<img src="${esc(a.image)}" alt="${esc(L(a, 'title'))}" loading="lazy" decoding="async">` : `<span class="th-ph">${ach ? '🏆' : '🏕️'}</span>`}
      ${cat ? `<span class="th-cat">${esc(cat)}</span>` : ''}${nPh ? `<span class="th-ph-n">🖼️ ${num(nPh)}</span>` : ''}</div>
    <div class="ab"><div class="meta">${a.date ? `<span>📅 ${fmtDate(a.date)}</span>` : ''}${loc ? `<span>📍 ${esc(loc)}</span>` : ''}</div>
    <h4>${esc(L(a, 'title'))}</h4>
    ${ach && (L(a, 'award') || L(a, 'level')) ? `<div class="ach-badges">${L(a, 'award') ? `<span class="tag t-red">🏅 ${esc(L(a, 'award'))}</span>` : ''}${L(a, 'level') ? `<span class="tag">${esc(L(a, 'level'))}</span>` : ''}</div>` : ''}
    ${L(a, 'desc') ? `<p>${esc(cut(plain(L(a, 'desc')), 140))}</p>` : ''}
    <a class="more-link" href="${infoHref(kind, a.id)}">${t('details')} →</a></div></article>`;
}
function filterBar(prefix, list, q, withCat = true) {
  const cats = [...new Set(list.map((a) => L(a, 'category')).filter(Boolean))];
  const years = [...new Set(list.map((a) => yearOf(a.date)).filter(Boolean))].sort().reverse();
  return `<div class="toolbar f-bar">
    <input id="${prefix}Search" type="search" placeholder="${t('search')}" value="${esc(q.get('q') || '')}" aria-label="${t('search')}">
    ${withCat && cats.length ? `<select id="${prefix}Cat" aria-label="${t('category')}"><option value="">${t('allCats')}</option>${cats.map((c) => `<option ${c === q.get('cat') ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select>` : ''}
    ${years.length ? `<select id="${prefix}Year" aria-label="${t('year')}"><option value="">${t('allYears')}</option>${years.map((y) => `<option value="${y}" ${y === q.get('y') ? 'selected' : ''}>${num(y)}</option>`).join('')}</select>` : ''}
  </div>`;
}
function filterList(prefix, list) {
  const qv = bnToEn(($(`#${prefix}Search`)?.value || '').trim().toLowerCase()), c = $(`#${prefix}Cat`)?.value || '', y = $(`#${prefix}Year`)?.value || '';
  return list.filter((a) => (!c || L(a, 'category') === c) && (!y || yearOf(a.date) === y) &&
    (!qv || bnToEn(`${a.title_bn || ''} ${a.title_en || ''} ${a.desc_bn || ''} ${a.desc_en || ''} ${a.location_bn || ''} ${a.location_en || ''} ${a.category_bn || ''} ${a.category_en || ''} ${a.award_bn || ''} ${a.award_en || ''}`.toLowerCase()).includes(qv)));
}
function featuredActivity() { const list = sortByDate(D.activities); return list.find((a) => a.featured) || list[0]; }
function featureCard(a, home = false) {
  if (!a) return '';
  return `<div class="feat-act reveal${home ? '' : ' in-page'}">
    <div class="fa-img">${a.image ? `<img src="${esc(a.image)}" alt="${esc(L(a, 'title'))}" loading="lazy" decoding="async">` : `<span class="fa-ph">${FLEUR}</span>`}<span class="fa-kicker">⭐ ${t('featuredActivity')}</span></div>
    <div class="fa-body"><div class="meta">${a.date ? `<span>📅 ${fmtDate(a.date)}</span>` : ''}${L(a, 'location') ? `<span>📍 ${esc(L(a, 'location'))}</span>` : ''}${L(a, 'category') ? `<span class="tag">${esc(L(a, 'category'))}</span>` : ''}</div>
      <h3>${esc(L(a, 'title'))}</h3>${L(a, 'desc') ? `<p>${esc(cut(plain(L(a, 'desc')), 260))}</p>` : ''}
      <div class="btns"><a class="btn btn-green" href="${infoHref('activity', a.id)}">${t('details')} →</a>${home ? `<a class="btn btn-light" href="#activities">${t('allActivities')}</a>` : ''}</div></div></div>`;
}
function emptyState(ico, title, sub, links = []) {
  return `<div class="empty empty7 reveal"><span class="e-ico">${ico}</span><b>${title}</b>${sub ? `<p>${sub}</p>` : ''}${links.length ? `<div class="btns" style="justify-content:center">${links.map(([h, l]) => `<a class="btn btn-light btn-sm" href="${h}">${l}</a>`).join('')}</div>` : ''}</div>`;
}
function activitiesPage(q) {
  const list = sortByDate(D.activities);
  const head = pageHead('activities', t('activitiesSub'));
  if (!list.length) return head + `<section class="section"><div class="container">${emptyState('🏕️', t('noActivitiesT'), t('noActivities'), [['#timeline', '🕰️ ' + t('timeline')], ['#events', '📅 ' + t('events')], ['#gallery', '🖼️ ' + t('gallery')]])}</div></section>`;
  const fa = featuredActivity();
  return head + `<section class="section"><div class="container">
    ${q.get('q') || q.get('cat') || q.get('y') ? '' : featureCard(fa)}
    <div class="sec-head" style="margin-top:28px"><h2>🗂️ ${t('activityArchive')}</h2></div>
    ${filterBar('a', list, q)}<div id="aList"></div></div></section>`;
}
function renderActs() {
  const box = $('#aList'); if (!box) return;
  const list = filterList('a', sortByDate(D.activities));
  box.innerHTML = list.length ? `<p class="count-note">${num(list.length)} ${t('showing')}</p><div class="grid-3">${list.map((a) => actCardV7(a)).join('')}</div>` : `<div class="empty"><span class="e-ico">🔎</span>${t('noResults')}</div>`;
  observeReveals(); autoIconize(box);
}

// ============ ACHIEVEMENTS ============
function achievementsPage(q) {
  const list = sortByDate(D.achievements), head = pageHead('achievements', t('achievementsSub'));
  if (!list.length) return head + `<section class="section"><div class="container">${emptyState('🏆', t('noAchT'), t('noAch'), [['#timeline', '🕰️ ' + t('timeline')], ['#activities', '🏕️ ' + t('activities')]])}</div></section>`;
  const view = q.get('view') === 'timeline' ? 'timeline' : 'grid';
  const awards = list.filter((a) => L(a, 'award')).length;
  return head + `<section class="section"><div class="container">
    <div class="ach-stats">${[[list.length, t('achievements'), '🏆'], [awards, t('awardsRec'), '🏅'], [new Set(list.map((a) => yearOf(a.date)).filter(Boolean)).size, t('years'), '📅']].map(([n, l, i]) => `<div class="stat reveal"><div class="s-ico">${i}</div><div><b data-n="${n}">${num(n)}</b><span>${l}</span></div></div>`).join('')}</div>
    <div class="view-switch"><a class="chip-f ${view === 'grid' ? 'on' : ''}" href="#achievements">▦ ${t('gridView')}</a><a class="chip-f ${view === 'timeline' ? 'on' : ''}" href="#achievements?view=timeline">🕰️ ${t('timelineView')}</a></div>
    ${filterBar('h', list, q)}<div id="hList" data-view="${view}"></div></div></section>`;
}
function renderAch() {
  const box = $('#hList'); if (!box) return;
  const list = filterList('h', sortByDate(D.achievements));
  if (!list.length) { box.innerHTML = `<div class="empty"><span class="e-ico">🔎</span>${t('noResults')}</div>`; return; }
  box.innerHTML = box.dataset.view === 'timeline'
    ? tlHTML(list.map((a) => ({ date: a.date, year: yearOf(a.date), icon: '🏆', title_bn: a.title_bn, title_en: a.title_en, desc_bn: a.desc_bn, desc_en: a.desc_en, href: infoHref('achievement', a.id), tag: L(a, 'award') || L(a, 'category'), image: a.image })))
    : `<div class="grid-3">${list.map((a) => actCardV7(a, 'achievement')).join('')}</div>`;
  observeReveals(); autoIconize(box);
}

// ============ UPCOMING EVENTS ============
function eventStatus(e) {
  const man = e.status || 'auto';
  if (man === 'postponed' || man === 'cancelled' || man === 'completed') return man;
  const today = todayISO(), s = e.date || '', en = e.endDate || e.date || '';
  if (!s) return 'upcoming';
  if (en < today) return 'completed';
  if (s <= today && today <= en) return 'ongoing';
  return 'upcoming';
}
const ST_ICON = { upcoming: '🟢', ongoing: '🔴', completed: '✔️', postponed: '⏸️', cancelled: '✖️' };
const dateRange = (e) => (e.date ? fmtDate(e.date) + (e.endDate && e.endDate !== e.date ? ' – ' + fmtDate(e.endDate) : '') : '');
function daysLeft(e) { if (!e.date) return null; const d = Math.round((new Date(e.date + 'T00:00:00') - new Date(todayISO() + 'T00:00:00')) / 86400000); return d > 0 ? d : null; }
function eventCard(e) {
  const st = eventStatus(e), dl = st === 'upcoming' ? daysLeft(e) : null;
  const d = e.date ? new Date(e.date + 'T00:00:00') : null, loc = getLang() === 'bn' ? 'bn-BD' : 'en-GB';
  return `<article class="ev-card reveal clickable st-${st}" ${goAttr(infoHref('event', e.id))}>
    <div class="ev-media">${e.poster ? `<img src="${esc(e.poster)}" alt="${esc(L(e, 'title'))}" loading="lazy" decoding="async">` : `<div class="ev-date">${d && !isNaN(d) ? `<b>${d.toLocaleDateString(loc, { day: 'numeric' })}</b><small>${d.toLocaleDateString(loc, { month: 'short', year: 'numeric' })}</small>` : '📅'}</div>`}
      <span class="ev-st">${ST_ICON[st]} ${t('st_' + st)}</span></div>
    <div class="ev-body"><h4>${esc(L(e, 'title'))}</h4>
      <div class="meta">${e.date ? `<span>📅 ${dateRange(e)}</span>` : ''}${L(e, 'time') ? `<span>🕒 ${esc(L(e, 'time'))}</span>` : ''}${L(e, 'location') ? `<span>📍 ${esc(L(e, 'location'))}</span>` : ''}</div>
      ${L(e, 'desc') ? `<p>${esc(cut(plain(L(e, 'desc')), 150))}</p>` : ''}
      <div class="ev-foot">${dl ? `<span class="ev-left">⏳ ${t('daysLeft').replace('{n}', num(dl))}</span>` : '<span></span>'}<a class="more-link" href="${infoHref('event', e.id)}">${t('details')} →</a></div></div></article>`;
}
const upcomingEvents = () => sortByDate(D.events).reverse().filter((e) => ['upcoming', 'ongoing', 'postponed'].includes(eventStatus(e)));
function eventsPage() {
  const head = pageHead('events', t('eventsSub'));
  const up = upcomingEvents(), past = sortByDate(D.events).filter((e) => !up.includes(e));
  if (!D.events.length) return head + `<section class="section"><div class="container">${emptyState('📅', t('noEventsT'), t('noEvents'), [['#notices', '📢 ' + t('notices')], ['#activities', '🏕️ ' + t('activities')]])}</div></section>`;
  return head + `<section class="section"><div class="container">
    <div class="sec-head"><h2>🟢 ${t('upcomingEvents')}</h2></div>
    ${up.length ? `<div class="ev-grid">${up.map(eventCard).join('')}</div>` : `<div class="empty"><span class="e-ico">📅</span>${t('noUpcoming')}</div>`}
    ${past.length ? `<div class="sec-head" style="margin-top:40px"><h2>✔️ ${t('pastEvents')}</h2></div><div class="ev-grid past">${past.map(eventCard).join('')}</div>` : ''}
  </div></section>`;
}

// ============ TIMELINE ============
function timelineEntries() {
  const st = S(), out = [];
  if (!blank(st.school.established)) out.push({ date: `${st.school.established}-01-01`, year: String(st.school.established), icon: '🏫', title_bn: `${st.school.name_bn || ''} প্রতিষ্ঠিত`, title_en: `${st.school.name_en || st.school.name_bn || ''} established`, href: '#school', kind: 'milestone' });
  if (!blank(st.unit.established)) out.push({ date: `${st.unit.established}-01-01`, year: String(st.unit.established), icon: '⚜️', title_bn: `${st.unit.group_bn || 'স্কাউট গ্রুপ'} প্রতিষ্ঠিত`, title_en: `${st.unit.group_en || 'Scout Group'} established`, href: '#unit', kind: 'milestone' });
  milestoneList().forEach((m) => out.push({ ...m, year: m.year || yearOf(m.date), icon: m.icon || '📌', href: infoHref('milestone', m.id), kind: m.type || 'milestone' }));
  D.activities.forEach((a) => out.push({ date: a.date, year: yearOf(a.date), icon: '🏕️', title_bn: a.title_bn, title_en: a.title_en, desc_bn: a.desc_bn, desc_en: a.desc_en, href: infoHref('activity', a.id), kind: 'activity', image: a.image, tag: L(a, 'category') }));
  D.achievements.forEach((a) => out.push({ date: a.date, year: yearOf(a.date), icon: '🏆', title_bn: a.title_bn, title_en: a.title_en, desc_bn: a.desc_bn, desc_en: a.desc_en, href: infoHref('achievement', a.id), kind: 'achievement', image: a.image, tag: L(a, 'award') }));
  D.events.filter((e) => ['completed', 'ongoing'].includes(eventStatus(e))).forEach((e) => out.push({ date: e.date, year: yearOf(e.date), icon: '📅', title_bn: e.title_bn, title_en: e.title_en, desc_bn: e.desc_bn, desc_en: e.desc_en, href: infoHref('event', e.id), kind: 'event', image: e.poster }));
  return out.filter((e) => e.year).sort((a, b) => String(b.date || b.year).localeCompare(String(a.date || a.year)));
}
const KIND_L = () => ({ milestone: t('milestone'), activity: t('activity'), achievement: t('achievement'), event: t('event') });
function tlHTML(list) {
  let y = '';
  return `<ol class="tl">${list.map((e, i) => { const yh = e.year !== y ? (y = e.year, `<li class="tl-year" id="y${e.year}"><span>${num(e.year)}</span></li>`) : '';
    return `${yh}<li class="tl-item reveal ${i % 2 ? 'r' : 'l'} k-${e.kind || 'milestone'}"><span class="tl-dot">${esc(e.icon || '📌')}</span>
      <a class="tl-card" href="${esc(e.href || '#timeline')}">${e.image ? `<img src="${esc(e.image)}" alt="" loading="lazy" decoding="async">` : ''}
        <span class="tl-meta">${e.date && !/-01-01$/.test(e.date) ? fmtDate(e.date) : num(e.year)}${e.kind ? ` · ${KIND_L()[e.kind] || ''}` : ''}${e.tag ? ` · ${esc(e.tag)}` : ''}</span>
        <b>${esc(L(e, 'title'))}</b>${L(e, 'desc') ? `<p>${esc(cut(plain(L(e, 'desc')), 170))}</p>` : ''}</a></li>`; }).join('')}</ol>`;
}
function timelinePage(q) {
  const all = timelineEntries(), years = [...new Set(all.map((e) => e.year))];
  const sel = years.includes(q.get('y')) ? q.get('y') : '';
  const list = sel ? all.filter((e) => e.year === sel) : all;
  return pageHead('timeline', t('timelineSub')) + `<section class="section"><div class="container" style="max-width:1000px">
    ${years.length > 1 ? `<div class="chips tl-years"><a class="chip-f ${!sel ? 'on' : ''}" href="#timeline">${t('allYears')} (${num(all.length)})</a>${years.map((y) => `<a class="chip-f ${y === sel ? 'on' : ''}" href="#timeline?y=${y}">${num(y)} (${num(all.filter((e) => e.year === y).length)})</a>`).join('')}</div>` : ''}
    ${list.length ? tlHTML(list) : empty('🕰️')}
    <p class="muted small-note tl-note">ℹ️ ${t('timelineNote')}</p>
  </div></section>`;
}

// ============ PATROL EMBLEMS ============
function patrolEmblem(p, size = '') {
  if (p.emblem) return `<span class="pemb ${size}"><img src="${esc(p.emblem)}" alt="${esc(L(p, 'name'))}"></span>`;
  const c = esc(p.color || '#0a6b1f');
  return `<span class="pemb ${size}" style="--pc:${c}" aria-hidden="true"><svg viewBox="0 0 64 72"><path d="M32 2 60 12v22c0 18-12 30-28 36C16 64 4 52 4 34V12Z" fill="${c}"/><path d="M32 7 55 15.5V34c0 15-9.6 25-23 30.5C18.6 59 9 49 9 34V15.5Z" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.6" stroke-dasharray="3 3"/>
    <circle cx="32" cy="34" r="17" fill="#fff"/><g transform="translate(19.5 21.5) scale(1.05)" fill="none" stroke="${c}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">${'<path d="M16 7h.01"/><path d="M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20"/><path d="m20 7 2 .5-2 .5"/><path d="M10 18v3"/><path d="M14 17.75V21"/><path d="M7 18a6 6 0 0 0 3.84-10.61"/>'}</g>
</svg></span>`;
}

// ============ FAQ ============
function faqItem(x, open = false) {
  return `<details class="faq-it reveal"${open ? ' open' : ''}><summary><span class="fq-q">${esc(fillTokens(L(x, 'q')))}</span><span class="fq-pm" aria-hidden="true"></span></summary><div class="fq-a lesson-body">${lessonBody(fillTokens(L(x, 'a')))}</div></details>`;
}
function faqPage(q) {
  const list = faqList(), cats = FAQ_CATS.filter((c) => list.some((x) => x.cat === c.id));
  return pageHead('faq', t('faqSub')) + `<section class="section"><div class="container" style="max-width:900px">
    <div class="toolbar"><input id="fqSearch" type="search" placeholder="${t('searchFaq')}" value="${esc(q.get('q') || '')}" aria-label="${t('searchFaq')}"></div>
    <div class="chips fq-cats">${[{ id: '', icon: '❓', bn: 'সব', en: 'All' }, ...cats].map((c) => `<button type="button" class="chip-f${(q.get('c') || '') === c.id ? ' on' : ''}" data-fqc="${c.id}">${esc(c.icon)} ${esc(catLabel(c))}</button>`).join('')}</div>
    <div id="fqList"></div>
    <div class="card fb-cta reveal" style="margin-top:26px"><div><h3>💬 ${t('faqMore')}</h3><p>${t('faqMoreSub')}</p></div><a class="btn btn-green" href="#contact">${t('contact')} →</a></div>
  </div></section>`;
}
function renderFaq() {
  const box = $('#fqList'); if (!box) return;
  const qv = bnToEn(($('#fqSearch')?.value || '').trim().toLowerCase()), c = $('.fq-cats .chip-f.on')?.dataset.fqc || '';
  const list = faqList().filter((x) => (!c || x.cat === c) && (!qv || bnToEn(fillTokens(`${x.q_bn} ${x.q_en} ${x.a_bn} ${x.a_en}`).toLowerCase()).includes(qv)));
  const groups = c || qv ? [{ id: '', list }] : FAQ_CATS.map((g) => ({ ...g, list: list.filter((x) => x.cat === g.id) })).filter((g) => g.list.length);
  box.innerHTML = list.length ? groups.map((g) => `${g.id ? `<h2 class="sub-h">${esc(g.icon)} ${esc(catLabel(g))}</h2>` : ''}<div class="faq-list">${g.list.map((x) => faqItem(x, !!qv)).join('')}</div>`).join('')
    : `<div class="empty"><span class="e-ico">🔎</span>${t('noResults')}</div>`;
  observeReveals(); autoIconize(box);
}

// ============ GLOSSARY ============
function glossRefHref(ref) { if (!ref) return ''; if (/^l\d/.test(ref)) return '#learn?t=' + enc(ref); return infoHref(ref); }
function glossaryPage(q) {
  const list = glossList();
  return pageHead('glossary', t('glossarySub')) + `<section class="section"><div class="container">
    <div class="toolbar"><input id="glSearch" type="search" placeholder="${t('searchGlossary')}" value="${esc(q.get('q') || '')}" aria-label="${t('searchGlossary')}"></div>
    <div class="chips gl-cats">${[{ id: '', icon: '🔤', bn: 'সব', en: 'All' }, ...GLOSS_CATS].map((c) => `<button type="button" class="chip-f${(q.get('c') || '') === c.id ? ' on' : ''}" data-glc="${c.id}">${esc(c.icon)} ${esc(catLabel(c))} <small>${num(c.id ? list.filter((x) => x.cat === c.id).length : list.length)}</small></button>`).join('')}</div>
    <div id="glList"></div></div></section>`;
}
function renderGloss() {
  const box = $('#glList'); if (!box) return;
  const qv = bnToEn(($('#glSearch')?.value || '').trim().toLowerCase()), c = $('.gl-cats .chip-f.on')?.dataset.glc || '';
  const list = glossList().filter((x) => (!c || x.cat === c) && (!qv || bnToEn(`${x.term_bn} ${x.term_en} ${x.abbr || ''} ${x.def_bn} ${x.def_en}`.toLowerCase()).includes(qv)));
  const other = getLang() === 'bn' ? 'en' : 'bn';
  box.innerHTML = list.length ? `<p class="count-note">${num(list.length)} ${t('terms')}</p><div class="gl-grid">${list.map((x) => { const h = glossRefHref(x.ref); const cat = GLOSS_CATS.find((y) => y.id === x.cat);
    return `<div class="gl-card reveal"><div class="gl-top"><dfn>${esc(L(x, 'term'))}</dfn>${x.abbr ? `<abbr class="gl-abbr">${esc(x.abbr)}</abbr>` : ''}</div>
      ${x['term_' + other] && x['term_' + other] !== L(x, 'term') ? `<small class="gl-alt">${esc(x['term_' + other])}</small>` : ''}
      <p>${esc(L(x, 'def'))}</p><div class="gl-foot">${cat ? `<span class="tag">${esc(cat.icon)} ${esc(catLabel(cat))}</span>` : '<span></span>'}${h ? `<a href="${h}">${t('readMore')} →</a>` : ''}</div></div>`; }).join('')}</div>`
    : `<div class="empty"><span class="e-ico">🔎</span>${t('noResults')}</div>`;
  observeReveals(); autoIconize(box);
}

// ============ GALLERY (filters + masonry) ============
function galleryPage(q) {
  const cats = [...new Set(D.gallery.map((g) => L(g, 'category')).filter(Boolean))];
  const years = [...new Set(D.gallery.map((g) => yearOf(g.date)).filter(Boolean))].sort().reverse();
  const sel = q.get('cat') || '', y = q.get('y') || '';
  const items = D.gallery.filter((g) => (!sel || L(g, 'category') === sel) && (!y || yearOf(g.date) === y));
  const link = (c, yy) => `#gallery${c || yy ? '?' + [c ? 'cat=' + enc(c) : '', yy ? 'y=' + yy : ''].filter(Boolean).join('&') : ''}`;
  return pageHead('gallery', t('gallerySub')) + `<section class="section"><div class="container">
    ${photoOpen() ? `<div class="ph-cta reveal"><div><b>📸 ${t('photoSubmitT')}</b><small>${t('photoSub')}</small></div><a class="btn btn-red" href="#photo">📤 ${t('photoSubmit')}</a></div>` : ''}
    ${D.gallery.length ? `<div class="g-filters">
      ${cats.length ? `<div class="chips"><a class="chip-f ${!sel ? 'on' : ''}" href="${link('', y)}">${t('all')} (${num(D.gallery.length)})</a>
        ${cats.map((c) => `<a class="chip-f ${c === sel ? 'on' : ''}" href="${link(c, y)}">${esc(c)} (${num(D.gallery.filter((g) => L(g, 'category') === c).length)})</a>`).join('')}</div>` : ''}
      ${years.length ? `<select id="gYear" aria-label="${t('year')}" data-cat="${esc(sel)}"><option value="">${t('allYears')}</option>${years.map((yy) => `<option value="${yy}" ${yy === y ? 'selected' : ''}>${num(yy)}</option>`).join('')}</select>` : ''}
    </div><p class="count-note">${num(items.length)} ${t('photos')}</p>` : ''}
    ${D.gallery.length ? galleryGrid(items) : emptyState('🖼️', t('noPhotosT'), t('noPhotos'), photoOpen() ? [['#photo', '📤 ' + t('photoSubmit')]] : [])}
  </div></section>`;
}

// ============ HOMEPAGE SECTIONS ============
function heroV7() {
  const s = S(), sc = SC();
  return `<section class="hero hero7"><div class="hero-pattern"></div><div class="container hero-in">
    <div class="hero-copy">
      <span class="chip">⚜️ ${esc(L(s.unit, 'type'))}${!blank(s.school.established) ? ` · ${t('estSchool')} ${esc(num(s.school.established))}` : ''}</span>
      <h1>${esc(L(s.site, 'name'))}</h1>
      <p class="org">${esc(L(s.unit, 'group') || L(s.unit, 'org'))}</p>
      <div class="hero-motto">
        ${L(sc, 'motto') ? `<a href="#knowledge?c=motto"><small>${t('mottoT')}</small><b>${esc(L(sc, 'motto'))}</b></a>` : ''}
        ${L(s.site, 'tagline') ? `<a href="#knowledge?c=gkui"><small>${t('ourWatchword')}</small><b class="tagline">${esc(L(s.site, 'tagline'))}</b></a>` : ''}
      </div>
      <div class="btns">${sc.joinOpen !== false ? `<a class="btn btn-red-w" href="#join">⚜️ ${t('joinUs')}</a>` : ''}<a class="btn btn-white" href="#learn">📘 ${t('learn')}</a><a class="btn btn-outline" href="#unit">${t('learnUnit')}</a></div>
      ${L(s.school, 'address') ? `<p class="hero-meta">📍 ${esc(L(s.school, 'address'))}${s.school.eiin ? ` · EIIN ${esc(num(s.school.eiin))}` : ''}</p>` : ''}
    </div>
    <div class="hero-logo"><div class="logo-ring">${logoHTML(s)}</div><span class="hl-badge">${t('bdScouts')}</span></div>
  </div></section>`;
}
function unitIntroHTML() {
  const s = S(), u = s.unit, sc = s.school, { ul, al } = unitLeaders();
  const names = D.patrols.map((p) => L(p, 'name')).filter(Boolean);
  const lead = L(u, 'history') ? cut(L(u, 'history'), 260) : getLang() === 'bn'
    ? `${L(u, 'group')} — ${L(sc, 'name')}-এর স্কাউট গ্রুপ।${blank(u.activeMembers) ? '' : ` ${num(u.activeMembers)} জন সক্রিয় স্কাউট`}${D.patrols.length ? ` ${num(D.patrols.length)}টি উপদলে${names.length ? ` (${names.join(', ')})` : ''} সংগঠিত।` : ''}${L(s.site, 'tagline') ? ` আমাদের ব্রত: “${L(s.site, 'tagline')}”।` : ''}`
    : `${L(u, 'group')} is the Scout Group of ${L(sc, 'name')}.${blank(u.activeMembers) ? '' : ` ${u.activeMembers} active Scouts`}${D.patrols.length ? ` are organised in ${D.patrols.length} patrols${names.length ? ` (${names.join(', ')})` : ''}.` : ''}${L(s.site, 'tagline') ? ` Our watchword: “${L(s.site, 'tagline')}”.` : ''}`;
  const people = [ul, al].filter(Boolean);
  return `<section class="section"><div class="container unit-intro">
    <div class="card intro-card ui-main reveal">
      <span class="kicker">⚜️ ${t('introUnit')}</span>
      <h2>${esc(L(u, 'group'))}</h2>
      <p class="lead">${esc(lead)}</p>
      ${people.length || L(sc, 'headteacher') ? `<div class="ui-people">${people.map((m) => `<a class="ui-person" href="#team">${avatar(m.photo, L(m, 'name'), 'sm')}<span><b>${esc(L(m, 'name'))}</b><small>${esc(L(m, 'role'))}</small></span></a>`).join('')}
        ${L(sc, 'headteacher') ? `<a class="ui-person" href="#school"><span class="avatar sm" style="background:#06521a">${initial(L(sc, 'headteacher').replace(/^জনাব\s*/, ''))}</span><span><b>${esc(L(sc, 'headteacher'))}</b><small>${t('headteacher')}</small></span></a>` : ''}</div>` : ''}
      <table class="info sr-table">
        <tr ${goAttr(infoHref('unit'))}><th>${t('groupName')}</th><td>${val(L(u, 'group'))}</td></tr>
        <tr ${goAttr(infoHref('unit'))}><th>${t('unitType')}</th><td>${val(L(u, 'type'))}</td></tr>
      </table>
      <div class="btns"><a class="btn btn-red btn-sm" href="${infoHref('unit')}">ℹ️ ${t('readMore')}</a><a class="btn btn-light btn-sm" href="#knowledge?c=gkui">📜 ${t('unitHistory')}</a><a class="btn btn-light btn-sm" href="#unit">${t('unit')} →</a></div>
    </div>
    <div class="card intro-card ui-school reveal"><h3>🏫 ${t('introSchool')}</h3>
      <table class="info">
        <tr ${goAttr(infoHref('school'))}><th>${t('schoolName')}</th><td>${val(L(sc, 'name'))}</td></tr>
        <tr ${goAttr(infoHref('school'))}><th>${t('established')}</th><td>${numVal(sc.established)}</td></tr>
        <tr ${goAttr(infoHref('school'))}><th>${t('eiin')}</th><td>${numVal(sc.eiin)}</td></tr>
        <tr ${goAttr('#school')}><th>${t('headteacher')}</th><td>${val(L(sc, 'headteacher'))}</td></tr>
      </table>
      <div class="btns" style="margin-top:14px"><a class="btn btn-green btn-sm" href="${infoHref('school')}">ℹ️ ${t('readMore')}</a><a class="btn btn-light btn-sm" href="#school">${t('school')} →</a></div>
    </div>
  </div></section>`;
}
function homeEventsHTML() {
  const up = upcomingEvents().slice(0, 3); if (!up.length) return '';
  return `<section class="section white"><div class="container">${secHead('📅 ' + t('upcomingEvents'), 'events')}<div class="ev-grid">${up.map(eventCard).join('')}</div></div></section>`;
}
function homeAchHTML() {
  const list = sortByDate(D.achievements).slice(0, 3); if (!list.length) return '';
  return `<section class="section"><div class="container">${secHead('🏆 ' + t('achievements'), 'achievements')}<div class="grid-3">${list.map((a) => actCardV7(a, 'achievement')).join('')}</div></div></section>`;
}
function homeKnowledgeHTML() {
  const read = readSet(), items = hubItems(), done = items.filter((it) => read.has(it.id)).length;
  return `<section class="section learn-home lh7"><div class="container">
    <div class="lh-intro reveal"><span class="lh-chip">⚜️ ${t('learnHint')}</span><h2>📘 ${t('learnHubT')}</h2><p>${t('learnSub')}</p></div>
    <div class="lh7-grid">
      <div class="lh7-kn reveal"><h3>📜 ${t('knowledge')}</h3><ol>${KNOWLEDGE.map((ch, j) => `<li><a href="#knowledge?c=${ch.id}"><span>${num(j + 1)}</span>${esc(getLang() === 'bn' ? ch.bn : ch.en)}${read.has(chKey(ch)) ? '<i class="lt-ok">✓</i>' : ''}</a></li>`).join('')}</ol>
        <a class="btn btn-white btn-sm" href="#knowledge">${t('knowledge')} →</a></div>
      <div class="lh7-cats">${LEARN_CATS.map((c, i) => { const n = c.id === 'resources' ? RESOURCES.length : items.filter((it) => it.cat === c.id).length;
        return `<a class="learn-tile reveal" href="#learn?c=${c.id}" style="transition-delay:${i * 40}ms"><span class="lt-ico">${esc(c.icon)}</span><b>${esc(catLabel(c))}</b><small class="lt-n">${num(n)} ${c.id === 'resources' ? t('links') : t('lessonsW')}</small></a>`; }).join('')}
        <a class="learn-tile lt-quiz reveal" href="#quiz"><span class="lt-ico">🧠</span><b>${t('quizT')}</b><small class="lt-n">${num(QUIZ.length)} ${t('questions')}</small></a></div>
    </div>
    <div class="lh7-foot reveal"><div class="lp-bar"><span style="width:${items.length ? Math.round(done / items.length * 100) : 0}%"></span></div><span>${t('readProgress')} <b>${num(done)}/${num(items.length)}</b></span>
      <a class="btn btn-red" href="#learn">📘 ${t('learnAll')} →</a></div>
  </div></section>`;
}
function homeFaqHTML() {
  const list = faqList().slice(0, 4); if (!list.length) return '';
  return `<section class="section"><div class="container" style="max-width:900px">${secHead('❓ ' + t('faq'), 'faq')}<div class="faq-list">${list.map((x) => faqItem(x)).join('')}</div></div></section>`;
}

// ---------- SEO: per-page description & share tags ----------
function setMeta(desc) {
  const d = cut(desc || L(S().site, 'description') || t('metaDesc'), 200);
  const set = (sel, attr, v) => { const el = document.querySelector(sel); if (el) el.setAttribute(attr, v); };
  set('meta[name=description]', 'content', d);
  set('meta[property="og:title"]', 'content', document.title);
  set('meta[property="og:description"]', 'content', d);
  set('meta[name="twitter:title"]', 'content', document.title);
  set('meta[name="twitter:description"]', 'content', d);
  const base = S().site.url; if (base) { set('link[rel=canonical]', 'href', base); set('meta[property="og:url"]', 'content', base); }
}

// ============================================================
//  v6 — DETAIL PAGES (#info?k=…) — every homepage item opens one
// ============================================================
function infoList() {
  const byId = new Map(INFO.map((x) => [x.id, x]));
  (Array.isArray(D.info) ? D.info : []).forEach((x) => byId.set(x.id, { ...(byId.get(x.id) || {}), ...x }));
  return [...byId.values()].filter((x) => !x.hidden).sort((a, b) => (+a.order || 0) - (+b.order || 0));
}
const infoById = (id) => infoList().find((x) => x.id === id);
const infoHref = (k, id) => `#info?k=${encodeURIComponent(k)}${id ? `&id=${encodeURIComponent(id)}` : ''}`;
const safeLink = (u) => (/^(#|https?:\/\/)/.test(String(u || '')) ? String(u) : '');
function birdFor(p) {
  if (p.infoId) { const x = infoById(p.infoId); if (x) return x; }
  const s = `${p.name_bn || ''} ${p.name_en || ''}`;
  return infoList().find((x) => { if (x.group !== 'bird' || !x.match) return false; try { return new RegExp(x.match, 'i').test(s); } catch (e) { return false; } });
}
function skillInfo(text, i) {
  const sk = infoList().filter((x) => x.group === 'skills');
  const n = (s) => String(s || '').replace(/\s+/g, ' ').trim().toLowerCase();
  return sk.find((x) => n(x.title_bn) === n(text) || n(x.title_en) === n(text)) || sk[i];
}
function srcHTML(sources) {
  const srcs = String(sources || '').split(/\n+/).map((u) => u.trim()).filter((u) => /^https?:\/\//.test(u));
  const host = (u) => { try { return decodeURIComponent(new URL(u).hostname.replace(/^www\./, '')); } catch (e) { return u; } };
  return srcs.length ? `<div class="lesson-src"><h4>🔎 ${t('sources')}</h4><ol>${srcs.map((u) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(host(u))}</a></li>`).join('')}</ol></div>` : '';
}
function factsBox(rows, title) {
  const r = rows.filter(([, v]) => !blank(v));
  if (!r.length) return '';
  return `<div class="facts"><h4>📌 ${title || t('keyFacts')}</h4><dl>${r.map(([k, v, raw]) => `<div><dt>${k}</dt><dd>${raw ? v : esc(v)}</dd></div>`).join('')}</dl></div>`;
}
const GROUP_LABEL = () => ({ skills: t('skillsT'), bird: t('ourPatrols'), unit: t('unit'), school: t('school') });

function infoPage(x, o = {}) {
  const rel = o.related || infoList().filter((y) => y.group === x.group && y.id !== x.id).map((y) => ({ href: infoHref(y.id), icon: y.icon, title: L(y, 'title') }));
  const link = safeLink(o.link || x.link);
  return `<section class="page-head lesson-head info-head"><div class="ph-orb"></div><div class="container">
      <div class="ph-top">${backPill()}<div class="crumb"><a href="#home">${t('home')}</a> / <a href="#info">${t('details')}</a> / ${esc(L(x, 'title'))}</div></div>
      <div class="lh-row"><span class="lh-ico">${esc(x.icon || 'ℹ️')}</span><div>
        <span class="lh-no">${esc(o.kicker || GROUP_LABEL()[x.group] || t('details'))}</span>
        <h1>${esc(L(x, 'title'))}</h1>${L(x, 'summary') ? `<p>${esc(L(x, 'summary'))}</p>` : ''}</div></div>
      ${shareBar()}
    </div></section>
    <section class="section"><div class="container lesson-wrap">
      <article class="lesson-body card">
        ${o.before || ''}
        ${o.facts || ''}
        ${lessonBody(L(x, 'body'))}
        ${o.after || ''}
        ${srcHTML(x.sources)}
        ${link ? `<div class="btns info-go"><a class="btn btn-red" href="${esc(link)}">${esc(o.linkLabel || t('openPage'))} →</a></div>` : ''}
      </article>
      ${rel.length ? `<aside class="lesson-toc card"><h4>ℹ️ ${t('related')}</h4><ol>
        ${rel.map((y) => `<li><a href="${esc(y.href)}"><span>${esc(y.icon || '•')}</span>${esc(y.title)}</a></li>`).join('')}</ol></aside>` : ''}
    </div></section>`;
}

// live data shown on top of the researched text
function infoExtras(x) {
  const s = S(), o = {};
  const patrolRows = () => `<div class="info-chips">${D.patrols.map((p) => { const l = memberById(p.leaderId); return `<a class="info-chip" href="${infoHref('patrol', p.id)}" style="--pc:${esc(p.color || '#0a6b1f')}">
      <span class="ic-ico">${esc(p.icon || '🚩')}</span><span><b>${esc(L(p, 'name'))}</b><small>${t('patrolLeader')}: ${l ? esc(L(l, 'name')) : '—'}</small></span></a>`; }).join('')}</div>`;
  if (x.id === 'stat-members') {
    o.facts = factsBox([[t('activeMembers'), num(s.unit.activeMembers)], [t('patrolsCount'), num(D.patrols.length)], [t('listedOnSite'), num(D.members.length)]]);
    o.after = D.patrols.length ? `<h2>${t('ourPatrols')}</h2>${patrolRows()}` : '';
    o.linkLabel = t('seeMembers');
  } else if (x.id === 'stat-patrols') {
    o.facts = factsBox([[t('patrolsCount'), num(D.patrols.length)], [t('activeMembers'), num(s.unit.activeMembers)]]);
    o.before = D.patrols.length ? `<h2>${t('ourPatrols')}</h2>${patrolRows()}` : '';
  } else if (x.id === 'stat-leaders') {
    o.before = D.team.length ? `<h2>${t('team')}</h2><div class="info-chips">${D.team.map((m) => `<a class="info-chip" href="#team">${avatar(m.photo, L(m, 'name'), 'sm')}<span><b>${esc(L(m, 'name'))}</b><small>${esc(L(m, 'role'))}</small></span></a>`).join('')}</div>` : '';
  } else if (x.id === 'school') {
    const est = +s.school.established, age = est ? new Date().getFullYear() - est : 0;
    o.facts = factsBox([[t('schoolName'), L(s.school, 'name')], [t('established'), est ? `${num(est)}${age > 0 ? ` (${num(age)} ${t('yearsOld')})` : ''}` : ''],
      [t('eiin'), s.school.eiin ? num(s.school.eiin) : ''], [t('headteacher'), L(s.school, 'headteacher')], [t('address'), L(s.school, 'address')]]);
    if (L(s.school, 'about')) o.after = `<h2>${t('aboutSchool')}</h2><p>${nl2br(L(s.school, 'about'))}</p>`;
  } else if (x.id === 'unit') {
    o.facts = factsBox([[t('groupName'), L(s.unit, 'group')], [t('unitType'), L(s.unit, 'type')],
      ...D.team.slice(0, 2).map((m) => [L(m, 'role') || t('leaders'), L(m, 'name')]),
      [t('activeMembers'), s.unit.activeMembers ? num(s.unit.activeMembers) : ''], [t('patrolsCount'), D.patrols.length ? num(D.patrols.length) : '']]);
  } else if (x.id === 'spotlight') {
    const cur = D.honors.filter((h) => h.type === 'month').sort((a, b) => String(b.month || '').localeCompare(String(a.month || '')))[0];
    if (cur) { const h = honorInfo(cur); o.facts = factsBox([[t('scoutOfMonth'), h.name], [t('honorMonth'), cur.month ? fmtMonth(cur.month) : '', true], [t('reason'), L(cur, 'reason')]]); }
  }
  return o;
}

function patrolInfoPage(p) {
  const bird = birdFor(p), leader = memberById(p.leaderId);
  const members = D.members.filter((m) => m.patrolId === p.id);
  const gen = infoById('stat-patrols');
  const x = { icon: p.icon || '🚩', group: 'patrol',
    title_bn: p.name_bn, title_en: p.name_en,
    summary_bn: p.motto_bn || bird?.summary_bn || '', summary_en: p.motto_en || bird?.summary_en || '',
    body_bn: bird ? bird.body_bn : '', body_en: bird ? bird.body_en : '', sources: bird ? bird.sources : '' };
  const facts = factsBox([[t('patrolLeader'), leader ? L(leader, 'name') : ''], [t('listedOnSite'), num(members.length)],
    [t('mottoT'), L(p, 'motto')], [t('patrolBird'), bird ? L(bird, 'title').split(' — ')[0] : '']]);
  const tradition = gen ? `<div class="info-note"><b>⚜️ ${esc(L(gen, 'title'))}</b><p>${t('patrolTradition')}</p><a href="${infoHref('stat-patrols')}">${t('readMore')} →</a></div>` : '';
  const pacts = sortByDate(D.activities.filter((a) => a.patrolId === p.id));
  const pph = photosFor('patrolId', p.id);
  const before = `<div class="pi-head">${patrolEmblem(p, 'lg')}<div>${L(p, 'intro') ? `<p>${nl2br(L(p, 'intro'))}</p>` : `<p class="muted">${esc(L(p, 'motto') || '')}</p>`}</div></div>`;
  const after = (pacts.length ? `<h2>🏕️ ${t('activities')}</h2><div class="info-chips">${pacts.slice(0, 6).map((a) => `<a class="info-chip" href="${infoHref('activity', a.id)}"><span class="ic-ico">🏕️</span><span><b>${esc(L(a, 'title'))}</b><small>${a.date ? fmtDate(a.date) : ''}</small></span></a>`).join('')}</div>` : '')
    + (pph.length ? `<h2>🖼️ ${t('photosOf')} (${num(pph.length)})</h2>${galleryGrid(pph)}` : '') + tradition;
  return infoPage(x, { kicker: t('patrols'), facts, before, after, link: `#members?patrol=${encodeURIComponent(p.id)}`, linkLabel: `${t('viewMembers')} (${num(members.length)})`,
    related: D.patrols.filter((y) => y.id !== p.id).map((y) => ({ href: infoHref('patrol', y.id), icon: y.icon, title: L(y, 'name') })) });
}

function itemInfoPage(kind, it) {
  const cfg = { activity: ['🏕️', 'activities'], achievement: ['🏆', 'achievements'], notice: ['📢', 'notices'], event: ['📅', 'events'] }[kind];
  const x = { icon: cfg[0], title_bn: it.title_bn, title_en: it.title_en, body_bn: it.desc_bn ?? it.body_bn ?? '', body_en: it.desc_en ?? it.body_en ?? '', sources: it.sources || '' };
  const st = kind === 'event' ? eventStatus(it) : '';
  const facts = factsBox([
    [t('date'), kind === 'event' ? dateRange(it) : it.date ? fmtDate(it.date) : '', true], [t('time'), L(it, 'time')], [t('location'), L(it, 'location')],
    [t('category'), L(it, 'category')], [t('awardT'), L(it, 'award')], [t('levelT'), L(it, 'level')], [t('organizer'), L(it, 'organizer')],
    [t('status'), st ? `${ST_ICON[st]} ${t('st_' + st)}` : '', true]]);
  const cover = it.image || it.poster;
  const img = cover ? `<figure class="info-fig"><img src="${esc(cover)}" alt="${esc(L(it, 'title'))}" decoding="async"></figure>` : '';
  const ph = kind === 'activity' || kind === 'achievement' ? photosFor(kind === 'activity' ? 'activityId' : 'achievementId', it.id) : [];
  const after = ph.length ? `<h2>🖼️ ${t('photosOf')} (${num(ph.length)})</h2>${galleryGrid(ph)}` : '';
  const list = (kind === 'activity' ? D.activities : kind === 'achievement' ? D.achievements : kind === 'event' ? D.events : D.notices);
  return infoPage(x, { kicker: (kind === 'activity' && it.featured ? '⭐ ' : '') + t(cfg[1]), before: img, facts, after, link: '#' + cfg[1], linkLabel: t(cfg[1]),
    related: sortByDate(list).filter((y) => y.id !== it.id).slice(0, 8).map((y) => ({ href: infoHref(kind, y.id), icon: cfg[0], title: L(y, 'title') })) });
}
function milestonePage(m) {
  const x = { icon: m.icon || '📌', title_bn: m.title_bn, title_en: m.title_en, summary_bn: '', summary_en: '', body_bn: m.desc_bn || '', body_en: m.desc_en || '', sources: m.sources || m.source || '' };
  const facts = factsBox([[t('date'), m.date ? fmtDate(m.date) + (m.endDate ? ' – ' + fmtDate(m.endDate) : '') : num(m.year || ''), true], [t('location'), L(m, 'location')]]);
  const img = m.image ? `<figure class="info-fig"><img src="${esc(m.image)}" alt="${esc(L(m, 'title'))}"></figure>` : '';
  return infoPage(x, { kicker: '🕰️ ' + t('timeline'), before: img, facts, link: '#timeline', linkLabel: t('timeline'),
    related: timelineEntries().filter((e) => e.href !== infoHref('milestone', m.id)).slice(0, 8).map((e) => ({ href: e.href, icon: e.icon, title: `${num(e.year)} · ${L(e, 'title')}` })) });
}

function infoHub() {
  const all = infoList();
  const groups = [['unit', t('unit')], ['school', t('school')], ['badge', t('badgeJourney')], ['bird', t('ourPatrols')], ['skills', t('skillsT')]];
  return pageHead('details', t('detailsSub')) + `<section class="section"><div class="container">
    ${groups.map(([g, label]) => { const xs = all.filter((x) => x.group === g); return xs.length ? `<h2 class="sub-h">${esc(label)}</h2>
      <div class="learn-grid">${xs.map((x) => `<a class="lesson-card reveal" href="${infoHref(x.id)}"><div class="lc-top"><span class="lc-ico">${esc(x.icon || 'ℹ️')}</span></div>
        <h3>${esc(L(x, 'title'))}</h3>${L(x, 'summary') ? `<p>${esc(L(x, 'summary'))}</p>` : ''}<div class="lc-foot"><span></span><span class="lc-go">${t('readMore')} →</span></div></a>`).join('')}</div>` : ''; }).join('')}
  </div></section>`;
}

function infoRoute(q) {
  const k = q.get('k') || '', id = q.get('id') || '';
  if (!k) return infoHub();
  if (k === 'patrol') { const p = D.patrols.find((y) => y.id === id); return p ? patrolInfoPage(p) : null; }
  if (k === 'milestone') { const m = milestoneList().find((y) => y.id === id); return m ? milestonePage(m) : null; }
  if (k === 'activity' || k === 'achievement' || k === 'notice' || k === 'event') {
    const list = k === 'activity' ? D.activities : k === 'achievement' ? D.achievements : k === 'event' ? D.events : D.notices;
    const it = list.find((y) => y.id === id); return it ? itemInfoPage(k, it) : null;
  }
  const x = infoById(k); return x ? infoPage(x, infoExtras(x)) : null;
}
function infoTitle(q) {
  const k = q.get('k') || '', id = q.get('id') || '';
  if (!k) return t('details');
  if (k === 'patrol') { const p = D.patrols.find((y) => y.id === id); return p ? L(p, 'name') : t('details'); }
  if (k === 'milestone') { const m = milestoneList().find((y) => y.id === id); return m ? L(m, 'title') : t('timeline'); }
  const list = k === 'activity' ? D.activities : k === 'achievement' ? D.achievements : k === 'notice' ? D.notices : k === 'event' ? D.events : null;
  if (list) { const it = list.find((y) => y.id === id); return it ? L(it, 'title') : t('details'); }
  const x = infoById(k); return x ? L(x, 'title') : t('details');
}

// make whole cards clickable without nesting links (inner links/buttons still work)
document.addEventListener('click', (e) => {
  const g = e.target.closest('[data-go]');
  if (!g || !$('#main').contains(g) || e.target.closest('a, button, input, select, textarea, label')) return;
  location.hash = g.dataset.go;
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const g = e.target.closest?.('[data-go]'); if (!g || e.target !== g) return;
  e.preventDefault(); location.hash = g.dataset.go;
});
const goAttr = (href) => `data-go="${esc(href)}" tabindex="0" role="link"`;

// ============================================================
//  v6 — PUBLIC GALLERY SUBMISSION (#photo) → admin approval
// ============================================================
function compressImage(file, max = 1280) {
  return new Promise((res, rej) => {
    if (!file || !/^image\//.test(file.type)) return rej(new Error('type'));
    if (file.size > 25 * 1048576) return rej(new Error('big'));
    const img = new Image(); const url = URL.createObjectURL(file);
    img.onload = () => {
      let w = img.naturalWidth, h = img.naturalHeight;
      const s = Math.min(1, max / Math.max(w, h)); w = Math.round(w * s); h = Math.round(h * s);
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      const ctx = c.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h); ctx.drawImage(img, 0, 0, w, h);
      let q = 0.8, out = c.toDataURL('image/jpeg', q);
      while (out.length > 600000 && q > 0.35) { q -= 0.1; out = c.toDataURL('image/jpeg', q); }
      URL.revokeObjectURL(url);
      if (out.length > 900000) return rej(new Error('big'));
      res(out);
    };
    img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('read')); };
    img.src = url;
  });
}
const photoOpen = () => SC().photoSubmitOpen !== false;
function photoPage() {
  const head = pageHead('photoSubmit', t('photoSub'));
  if (!photoOpen()) return head + `<section class="section"><div class="container">${empty('🔒').replace(t('empty'), t('photoClosed'))}</div></section>`;
  const cats = [...new Set(D.gallery.map((g) => L(g, 'category')).filter(Boolean))];
  return head + `<section class="section"><div class="container" style="max-width:820px">
    <div class="steps3 reveal">${[['📤', 'photoStep1'], ['🛡️', 'photoStep2'], ['🖼️', 'photoStep3']].map(([i, k], n) => `<div><span>${i}</span><b>${num(n + 1)}. ${t(k)}</b></div>`).join('')}</div>
    <form class="card join-form reveal" id="phForm" novalidate>
      <div class="field full"><label>${t('photoFile')} <span class="req">*</span></label>
        <label class="drop" id="phDrop"><input type="file" name="file" accept="image/*" id="phFile" hidden>
          <span class="drop-in" id="phPrev"><span class="drop-ico">${ic('image')}</span><b>${t('photoPick')}</b><small>${t('photoHint')}</small></span></label></div>
      <div class="field full"><label>${t('photoCaption')} <span class="req">*</span></label><textarea name="caption_bn" maxlength="500" rows="3" required placeholder="${t('photoCaptionPh')}"></textarea></div>
      <div class="field full"><label>${t('photoCaptionEn')}</label><input name="caption_en" maxlength="500"></div>
      <div class="field"><label>${t('yourName')} <span class="req">*</span></label><input name="name" maxlength="100" required></div>
      <div class="field"><label>${t('fbContact')}</label><input name="contact" maxlength="100"></div>
      <div class="field full"><label>${t('category')}</label><input name="category" maxlength="60" list="phCats"><datalist id="phCats">${cats.map((c) => `<option value="${esc(c)}">`).join('')}</datalist></div>
      <input type="text" name="website" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
      <label class="field full check"><input type="checkbox" name="agree" required> <span>${t('photoAgree')}</span></label>
      <div class="full"><p class="muted" style="font-size:.85rem;margin-bottom:10px">🔒 ${t('photoPrivacy')}</p>
        <button class="btn btn-green" type="submit" style="width:100%">📤 ${t('photoSend')}</button></div>
      <div class="full" id="phMsg"></div>
    </form></div></section>`;
}
function bindPhoto() {
  const form = $('#phForm'); if (!form) return;
  let data = '';
  const prev = $('#phPrev'), drop = $('#phDrop');
  const take = async (file) => {
    $('#phMsg').innerHTML = ''; drop.classList.remove('bad');
    prev.innerHTML = `<span class="spin"></span>`;
    try {
      data = await compressImage(file);
      prev.innerHTML = `<img src="${data}" alt=""><small>✅ ${esc(file.name)} · ${t('photoChange')}</small>`;
    } catch (err) {
      data = '';
      prev.innerHTML = `<span class="drop-ico">${ic('image')}</span><b>${t('photoPick')}</b><small>${t('photoHint')}</small>`;
      $('#phMsg').innerHTML = `<div class="alert err">❌ ${t(err.message === 'type' ? 'photoErrType' : err.message === 'big' ? 'photoErrBig' : 'photoErrRead')}</div>`;
    }
  };
  $('#phFile').addEventListener('change', (e) => { if (e.target.files[0]) take(e.target.files[0]); });
  form.addEventListener('input', (e) => { e.target.classList?.remove('bad'); });
  form.addEventListener('change', (e) => { if (e.target.name === 'agree') e.target.closest('.check').classList.toggle('bad', !e.target.checked); });
  ['dragover', 'dragenter'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add('over'); }));
  ['dragleave', 'drop'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove('over'); }));
  drop.addEventListener('drop', (e) => { const f = e.dataTransfer?.files?.[0]; if (f) take(f); });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(form)); if (fd.website) return;
    let ok = true;
    ['caption_bn', 'name'].forEach((k) => { const el = form.elements[k]; const bad = !String(fd[k] || '').trim(); el.classList.toggle('bad', bad); if (bad) ok = false; });
    drop.classList.toggle('bad', !data); if (!data) ok = false;
    form.querySelector('.check').classList.toggle('bad', !fd.agree); if (!fd.agree) ok = false;
    if (!ok) { $('#phMsg').innerHTML = `<div class="alert err">⚠️ ${t('photoFill')}</div>`; return; }
    const btn = form.querySelector('button[type=submit]'); btn.disabled = true; btn.textContent = '⏳ ' + t('sending');
    try {
      await DB.submitInbox('gallerySubmissions', { name: fd.name, contact: fd.contact, caption_bn: fd.caption_bn, caption_en: fd.caption_en, category: fd.category, image: data });
      form.reset(); data = '';
      form.outerHTML = `<div class="card ph-done reveal in"><span class="pd-ico">✅</span><h3>${t('photoOkT')}</h3><p>${t('photoOk')}</p>
        <div class="btns" style="justify-content:center"><a class="btn btn-green" href="#gallery">🖼️ ${t('gallery')}</a><button class="btn btn-light" type="button" id="phAgain">📤 ${t('photoAnother')}</button></div></div>`;
      $('#phAgain').onclick = () => render();
    } catch (err) {
      console.error(err);
      $('#phMsg').innerHTML = `<div class="alert err">❌ ${t(/storage/i.test(err.message) ? 'photoErrFull' : 'joinErr')}</div>`;
      btn.disabled = false; btn.textContent = '📤 ' + t('photoSend');
    }
  });
}

// ---------- members list (filter) ----------
function renderMembers() {
  const box = $('#mList'); if (!box) return;
  const q = ($('#mSearch')?.value || '').trim().toLowerCase();
  const p = $('#mPatrol')?.value || '';
  const list = D.members.filter((m) =>
    (!p || m.patrolId === p) &&
    (!q || `${m.name_bn || ''} ${m.name_en || ''}`.toLowerCase().includes(q)));
  box.innerHTML = list.length
    ? `<p class="count-note">${num(list.length)} ${t('showing')}</p><div class="grid-4">${list.map(memberCard).join('')}</div>`
    : empty('🧑‍🤝‍🧑');
  observeReveals();
}

// ---------- chrome ----------
let acctUser = null;
async function paintAcct() {
  let text = t('myAccount');
  if (acctUser) {
    let name = '';
    try { const d = await DB.getUserDoc(acctUser); if (d && d.name) name = d.name; } catch (e) {}
    text = name || acctUser.email || t('myAccount');
  }
  const l = $('#acctLbl'); if (l) l.textContent = text;
  const n = $('#navAcctLbl'); if (n) n.textContent = text;
}
function renderChrome() {
  const s = S();
  document.documentElement.lang = getLang();
  $('#brand').innerHTML = `${logoHTML(s)}<div><strong>${esc(L(s.site, 'name'))}</strong><small>${esc(L(s.unit, 'group') || L(s.unit, 'org'))}</small></div>`;
  $('#langBtn').textContent = getLang() === 'bn' ? 'English' : 'বাংলা';
  const jb = $('#joinBtn'); if (jb) { jb.textContent = '⚜️ ' + t('joinUs'); jb.classList.toggle('hidden', SC().joinOpen === false); }
  renderTicker();
  $('#themeBtn').title = isDark() ? t('lightMode') : t('darkMode'); $('#themeBtn').setAttribute('aria-label', $('#themeBtn').title);
  $('#themeBtn').textContent = isDark() ? '☀️' : '🌙';
  $('#searchBtn').title = t('searchSite');
  $('#searchInput').placeholder = t('searchSite');
  const navA = (k) => `<a href="#${k}" data-r="${k}"${k === 'learn' ? ' class="nav-learn"' : ''}>${ic(NAV_IC[k] || 'dot')}<span>${t(k)}</span></a>`;
  $('#nav').innerHTML = NAV.filter((k) => !NAV_MORE.includes(k)).map(navA).join('') +
    `<div class="nav-more"><button type="button" class="nm-btn" aria-haspopup="true">${ic('grid')}<span>${t('more')}</span><svg viewBox="0 0 24 24" class="ic nm-car" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></button>
      <div class="nm-menu">${NAV_MORE.map(navA).join('')}</div></div>` +
    `<a href="admin.html" class="nav-admin" title="${t('admin')}">${ic('lock')}<span>${t('admin')}</span></a>`;
  $('#appBar').innerHTML = [['home', 'home'], ['learn', 'bookOpen'], ['members', 'users'], ['gallery', 'image']].map(([k, i]) =>
    `<a href="#${k}" data-r="${k}">${ic(i)}<span>${t(k === 'learn' ? 'learnShort' : k)}</span></a>`).join('') +
    `<button type="button" id="appMenu">${ic('menu')}<span>${t('menu')}</span></button>`;
  $('#backBtn').title = t('back'); $('#backBtn').setAttribute('aria-label', t('back'));
  paintAcct();
  const sc = s.school, u = s.unit, c = s.contact;
  const lk = (h, l) => `<li><a href="${h}">${l}</a></li>`;
  $('#footer').innerHTML = `<div class="f-top"><div class="container f-cta">
      <div><b>⚜️ ${esc(L(u, 'group') || L(s.site, 'name'))}</b><small>${esc(L(s.site, 'tagline') ? '“' + L(s.site, 'tagline') + '”' : '')}${L(SC(), 'motto') ? ` · ${t('mottoT')}: ${esc(L(SC(), 'motto'))}` : ''}</small></div>
      <div class="btns">${SC().feedbackOpen !== false ? `<a class="btn btn-red-w btn-sm" href="#feedback">💬 ${t('feedback')}</a>` : ''}<a class="btn btn-outline btn-sm" href="#contact">📞 ${t('contact')}</a></div></div></div>
  <div class="container f-grid f-grid4">
    <div class="f-col-brand"><div class="f-brand">${logoHTML(s)}<div><strong>${esc(L(s.site, 'name'))}</strong><small>${esc(L(s.site, 'tagline'))}</small></div></div>
      <p class="f-about">${esc(L(u, 'group') || L(u, 'org'))} — ${esc(L(sc, 'name'))}.</p>
      <ul><li>🏷️ ${esc(L(u, 'type'))}</li>
      ${!blank(u.regNo) ? `<li>${t('regNo')}: ${esc(num(u.regNo))}</li>` : ''}
      ${c.email ? `<li>✉️ <a href="mailto:${esc(c.email)}">${esc(c.email)}</a></li>` : ''}
      ${c.phone ? `<li>📞 <a href="tel:${esc(c.phone)}">${esc(num(c.phone))}</a></li>` : ''}</ul>
      ${socialHTML()}</div>
    <div><h4>🏫 ${t('school')}</h4><ul>
      <li><b>${esc(L(sc, 'name'))}</b></li>
      ${!blank(sc.established) ? `<li>${t('established')}: ${esc(num(sc.established))}</li>` : ''}
      ${!blank(sc.eiin) ? `<li>${t('eiin')}: ${esc(num(sc.eiin))}</li>` : ''}
      ${L(sc, 'headteacher') ? `<li>${t('headteacher')}: ${esc(L(sc, 'headteacher'))}</li>` : ''}
      ${L(sc, 'address') ? `<li>📍 ${esc(L(sc, 'address'))}</li>` : ''}</ul></div>
    <div><h4>📘 ${t('explore')}</h4><ul>${lk('#learn', t('learnHubT'))}${lk('#knowledge', t('knowledge'))}${lk('#quiz', t('quizT'))}${lk('#glossary', t('glossary'))}${lk('#faq', t('faq'))}${lk('#timeline', t('timeline'))}${D.events.length ? lk('#events', t('events')) : ''}</ul></div>
    <div><h4>${t('quickLinks')}</h4><ul>${['unit', 'patrols', 'members', 'activities', 'gallery', 'notices'].map((k) => lk('#' + k, t(k))).join('')}
      ${lk('#downloads', t('downloadsT'))}${photoOpen() ? lk('#photo', t('photoSubmit')) : ''}${SC().feedbackOpen !== false ? lk('#feedback', t('feedback')) : ''}</ul></div>
  </div>
  <div class="container f-bottom"><span>© ${num(new Date().getFullYear())} ${esc(L(s.site, 'name'))} · ${t('rights')}</span><span class="fb-links"><a href="portal.html">⚜️ ${t('memberLogin')}</a><a href="#privacy">🔒 ${t('privacy')}</a><a href="admin.html">🔐 ${t('admin')}</a></span></div>
  <div class="container dev-credit">Developed by <b>RATUL ADHIKARY</b> · BSID: ZC1977</div>`;
}

function parseHash() {
  const h = location.hash.replace(/^#/, '') || 'home';
  const [r, qs] = h.split('?');
  return [ROUTES.includes(r) ? r : 'notfound', new URLSearchParams(qs || '')];
}

function render(scroll = true) {
  const [route, q] = parseHash();
  GL_SETS.length = 0; closeLb();
  $('#main').innerHTML = PAGES[route](q);
  document.querySelectorAll('#nav a[data-r], #appBar a[data-r]').forEach((a) => a.classList.toggle('active', a.dataset.r === route));
  $('.nm-btn')?.classList.toggle('active', NAV_MORE.includes(route) || route === 'quiz');
  $('#backBtn').classList.toggle('hidden', route === 'home');
  document.body.dataset.route = route;
  const mn = $('#main'); mn.classList.remove('page-in'); void mn.offsetWidth; mn.classList.add('page-in');
  const curLesson = route === 'learn' && q.get('t') ? lessons().find((x) => x.id === q.get('t')) : null;
  const curCh = route === 'knowledge' ? KNOWLEDGE.find((k) => k.id === q.get('c')) : null;
  const chTitle = curCh ? (getLang() === 'bn' ? curCh.bn : curCh.en) : '';
  document.title = `${route === 'home' ? '' : (curLesson ? L(curLesson, 'title') : curCh ? chTitle : route === 'info' ? infoTitle(q) : route === 'photo' ? t('photoSubmit') : route === 'join' ? t('joinUs') : route === 'notfound' ? t('notFound') : route === 'learn' ? t('learnHubT') : t(route)) + ' | '}${L(S().site, 'name')}`;
  setMeta(curLesson ? L(curLesson, 'summary') || plain(L(curLesson, 'body')) : curCh ? plain(L(chapterItem(curCh) || {}, 'summary')) || plain(L(chapterItem(curCh) || {}, 'body')) : route === 'home' ? '' : t(route + 'Sub') !== route + 'Sub' ? t(route + 'Sub') : '');
  if (curCh) markRead(chKey(curCh));
  if (route === 'learn' && !curLesson) bindHub();
  if (route === 'activities' && $('#aList')) { renderActs(); ['aSearch', 'aCat', 'aYear'].forEach((id) => $('#' + id)?.addEventListener(id === 'aSearch' ? 'input' : 'change', renderActs)); }
  if (route === 'achievements' && $('#hList')) { renderAch(); ['hSearch', 'hCat', 'hYear'].forEach((id) => $('#' + id)?.addEventListener(id === 'hSearch' ? 'input' : 'change', renderAch)); }
  if (route === 'faq') { renderFaq(); $('#fqSearch')?.addEventListener('input', renderFaq); }
  if (route === 'glossary') { renderGloss(); $('#glSearch')?.addEventListener('input', renderGloss); }
  if (route === 'quiz') QZ = null;
  if (route === 'members') {
    renderMembers();
    $('#mSearch').addEventListener('input', renderMembers);
    $('#mPatrol').addEventListener('change', renderMembers);
  }
  if (route === 'join') bindJoin();
  if (curLesson) markRead(curLesson.id);
  if (route === 'feedback') bindFeedback();
  if (route === 'photo') bindPhoto();
  if (route === 'downloads') { renderDownloads(); $('#dSearch')?.addEventListener('input', renderDownloads); $('#dCat')?.addEventListener('change', renderDownloads); }
  observeReveals();
  closeMenu();
  if ($('#searchOv')?.classList.contains('show')) closeSearch();
  shownHash = curHash();
  if (scroll) {
    const y = restoreY; restoreY = null;
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (y) { const go = () => window.scrollTo({ top: y, behavior: 'instant' }); requestAnimationFrame(() => { go(); setTimeout(go, 120); setTimeout(go, 400); }); }
  }
}


// ---------- join form ----------
const bnToEn = (s) => String(s).replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d));
function bindJoin() {
  const form = $('#joinForm'); if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(form));
    const msg = $('#joinMsg');
    if (fd.website) return; // spam trap
    fd.phone = bnToEn(fd.phone).replace(/[\s-]/g, '').replace(/^\+?88/, '');
    form.querySelectorAll('.bad').forEach((x) => x.classList.remove('bad'));
    const bad = [];
    if (!fd.name.trim()) bad.push('name');
    if (!fd.cls.trim()) bad.push('cls');
    if (!/^01[3-9]\d{8}$/.test(fd.phone)) bad.push('phone');
    if (bad.length) { bad.forEach((k) => form.elements[k].classList.add('bad')); form.elements[bad[0]].focus(); return; }
    const btn = form.querySelector('button[type=submit]'); btn.disabled = true;
    try {
      await DB.submitApplication(fd);
      form.reset();
      msg.innerHTML = `<div class="alert ok">✅ ${t('joinOk')}</div>`;
    } catch (err) {
      console.error(err);
      msg.innerHTML = `<div class="alert err">❌ ${t('joinErr')}</div>`;
    } finally { btn.disabled = false; }
  });
}

// ---------- counters, ticker, back-to-top ----------
function animateCounters() {
  document.querySelectorAll('[data-n]').forEach((el) => {
    const end = +el.dataset.n; if (!end) return;
    const t0 = performance.now(), dur = 1100;
    const tick = (now) => {
      const k = Math.min(1, (now - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - k, 3)));
      el.textContent = num(v); if (k < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

function renderTicker() {
  const box = $('#ticker'); if (!box) return;
  const list = sortByDate(D.notices).slice(0, 6);
  if (!list.length) { box.classList.add('hidden'); return; }
  box.classList.remove('hidden');
  const items = list.map((n) => `<a href="#notices">${n.important ? '🔴' : '•'} ${esc(L(n, 'title'))}</a>`).join('');
  box.innerHTML = `<div class="container tk"><span class="tk-label">📢 ${t('tickerLabel')}</span><div class="tk-track"><div class="tk-move">${items}${items}</div></div></div>`;
}

const toTop = $('#toTop');
window.addEventListener('scroll', () => toTop?.classList.toggle('show', scrollY > 600), { passive: true });
toTop?.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));


// ============================================================
//  NEW FEATURES
// ============================================================

// ---------- Scroll animations (IntersectionObserver) ----------
const revealIO = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in'); revealIO.unobserve(e.target);
  e.target.querySelectorAll('[data-n]').forEach(countUp);
  if (e.target.matches('[data-n]')) countUp(e.target);
}), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }) : null;
function observeReveals() {
  document.querySelectorAll('.reveal:not(.in)').forEach((el) => (revealIO ? revealIO.observe(el) : el.classList.add('in')));
  document.querySelectorAll('[data-n]').forEach((el) => { if (!revealIO || !el.closest('.reveal')) countUp(el); });
}
function countUp(el) {
  if (el.dataset.done) return; el.dataset.done = 1;
  const end = +el.dataset.n; if (!end) { el.textContent = num(0); return; }
  const t0 = performance.now(), dur = 1200;
  const tick = (now) => { const k = Math.min(1, (now - t0) / dur); el.textContent = num(Math.round(end * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}

// ---------- Dark mode ----------
function isDark() { return document.documentElement.dataset.theme === 'dark'; }
function applyTheme(th) {
  document.documentElement.dataset.theme = th;
  try { localStorage.setItem('gkui_theme', th); } catch (e) {}
  const b = $('#themeBtn'); if (b) { b.textContent = th === 'dark' ? '☀️' : '🌙'; b.title = th === 'dark' ? t('lightMode') : t('darkMode'); b.setAttribute('aria-label', b.title); }
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', th === 'dark' ? '#0b1410' : '#0a6b1f');
}
$('#themeBtn').addEventListener('click', () => applyTheme(isDark() ? 'light' : 'dark'));

// ---------- Social media & sharing ----------
const ICONS = {
  facebook: '<path d="M14 8h3V4h-3c-2.8 0-4 1.7-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8.5c0-.3.2-.5.5-.5z"/>',
  youtube: '<path d="M23 7.5a3 3 0 0 0-2.1-2.1C19 5 12 5 12 5s-7 0-8.9.4A3 3 0 0 0 1 7.5 31 31 0 0 0 .6 12a31 31 0 0 0 .4 4.5 3 3 0 0 0 2.1 2.1C5 19 12 19 12 19s7 0 8.9-.4a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-4.5 31 31 0 0 0-.4-4.5zM9.8 15V9l5.2 3z"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.3"/>',
  whatsapp: '<path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.2 13.8c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.1 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1.1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.6-.1 1.2z"/>',
  x: '<path d="M17.5 3h3.3l-7.2 8.2L22 21h-6.6l-5.2-6.8L4.3 21H1l7.7-8.8L.9 3h6.8l4.7 6.2zm-1.2 16h1.8L7 4.9H5z"/>'
};
const svgIcon = (k) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ICONS[k]}</svg>`;
function socialLinks() {
  const c = S().contact || {}, out = [];
  const wa = String(c.whatsapp || '').replace(/[^\d]/g, '');
  if (c.facebook) out.push(['facebook', 'Facebook', c.facebook]);
  if (c.youtube) out.push(['youtube', 'YouTube', c.youtube]);
  if (c.instagram) out.push(['instagram', 'Instagram', c.instagram]);
  if (wa) out.push(['whatsapp', 'WhatsApp', 'https://wa.me/' + (wa.startsWith('0') ? '88' + wa : wa)]);
  if (c.x) out.push(['x', 'X', c.x]);
  return out;
}
function socialHTML(big = false) {
  const l = socialLinks(); if (!l.length) return '';
  const links = l.map(([k, n, u]) => `<a class="soc soc-${k}" href="${esc(u)}" target="_blank" rel="noopener" title="${n}" aria-label="${n}">${svgIcon(k)}</a>`).join('');
  return big ? `<div class="card soc-card reveal"><h3>🌐 ${t('followUs')}</h3><div class="socs">${links}</div></div>` : `<div class="socs" style="margin-top:14px">${links}</div>`;
}
function shareBar() {
  return `<div class="share"><span>${t('share')}:</span>
    <button type="button" class="sh" data-share="facebook" aria-label="Facebook">${svgIcon('facebook')}</button>
    <button type="button" class="sh" data-share="whatsapp" aria-label="WhatsApp">${svgIcon('whatsapp')}</button>
    <button type="button" class="sh" data-share="copy" aria-label="${t('copyLink')}">🔗</button></div>`;
}
function doShare(kind) {
  const url = location.href, title = document.title;
  if (kind === 'facebook') window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url), '_blank', 'noopener,width=600,height=500');
  if (kind === 'whatsapp') window.open('https://wa.me/?text=' + encodeURIComponent(title + ' ' + url), '_blank', 'noopener');
  if (kind === 'copy') {
    const done = () => flash(t('copied'));
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, () => prompt(t('copyLink'), url)); else prompt(t('copyLink'), url);
  }
}
function flash(msg) {
  let el = $('#flash'); if (!el) { el = document.createElement('div'); el.id = 'flash'; el.className = 'flash'; document.body.appendChild(el); }
  el.textContent = msg; el.classList.add('show'); clearTimeout(flash._t); flash._t = setTimeout(() => el.classList.remove('show'), 2200);
}

// ---------- Featured Scout / Scout of the Month ----------
function honorInfo(h) {
  const m = memberById(h.memberId), p = m ? patrolById(m.patrolId) : null;
  return { name: m ? L(m, 'name') : L(h, 'name'), photo: h.photo || m?.photo || '', p, color: p?.color };
}
function fmtMonth(ym) {
  if (!ym) return '';
  const d = new Date(ym + '-01T00:00:00'); if (isNaN(d)) return esc(ym);
  return d.toLocaleDateString(getLang() === 'bn' ? 'bn-BD' : 'en-GB', { month: 'long', year: 'numeric' });
}
function spotlightHTML() {
  const months = D.honors.filter((h) => h.type === 'month').sort((a, b) => String(b.month || '').localeCompare(String(a.month || '')));
  const cur = months[0], prev = months.slice(1, 4), feat = D.honors.filter((h) => h.type === 'featured');
  const som = cur ? (() => { const x = honorInfo(cur); return `<div class="som reveal clickable" ${goAttr(infoHref('spotlight'))}>
      <div class="som-crown">👑</div><small>${t('scoutOfMonth')}</small>
      <div class="som-photo">${avatar(x.photo, x.name, '', x.color)}</div>
      <h3>${esc(x.name)}</h3>
      <div class="tags">${x.p ? `<span class="tag">${esc(x.p.icon || '')} ${esc(L(x.p, 'name'))}</span>` : ''}${cur.month ? `<span class="tag">📅 ${fmtMonth(cur.month)}</span>` : ''}</div>
      ${L(cur, 'reason') ? `<p>“${esc(L(cur, 'reason'))}”</p>` : ''}
      ${prev.length ? `<div class="som-prev"><small>${t('prevWinners')}</small>${prev.map((h) => { const y = honorInfo(h); return `<span>${avatar(y.photo, y.name, 'sm', y.color)}<b>${esc(y.name)}</b><em>${fmtMonth(h.month)}</em></span>`; }).join('')}</div>` : ''}
    </div>`; })()
    : `<div class="som som-empty reveal clickable" ${goAttr(infoHref('spotlight'))}><div class="som-crown">👑</div><small>${t('scoutOfMonth')}</small><div class="som-photo"><span class="avatar">🏅</span></div><h3>${t('comingSoon')}</h3></div>`;
  const fs = feat.length ? `<div class="feat-grid">${feat.map((h) => { const x = honorInfo(h); return `<div class="feat reveal">${avatar(x.photo, x.name, '', x.color)}
      <div><span class="role">⭐ ${t('featuredScouts')}</span><h4>${esc(x.name)}</h4>${x.p ? `<small>${esc(x.p.icon || '')} ${esc(L(x.p, 'name'))}</small>` : ''}
      ${L(h, 'reason') ? `<p>${esc(L(h, 'reason'))}</p>` : ''}</div></div>`; }).join('')}</div>` : empty('⭐');
  return `<div class="sec-head"><h2>${t('spotlight')}</h2><a href="${infoHref('spotlight')}">ℹ️ ${t('readMore')} →</a></div><div class="spot-grid">${som}<div><h3 class="sub-h">⭐ ${t('featuredScouts')}</h3>${fs}</div></div>`;
}

// ---------- Interactive statistics ----------
function statsPanel() {
  const counts = D.patrols.map((p) => ({ p, n: D.members.filter((m) => m.patrolId === p.id).length }));
  const max = Math.max(1, ...counts.map((c) => c.n));
  const items = [['notices', D.notices.length, '📢'], ['activities', D.activities.length, '🏕️'], ['achievements', D.achievements.length, '🏆'], ['gallery', D.gallery.length, '🖼️'], ['downloads', D.downloads.length, '📥'], ['members', D.members.length, '🧑‍🤝‍🧑']];
  const total = +S().unit.activeMembers || 0, listed = D.members.length, pct = total ? Math.min(100, Math.round(listed / total * 100)) : 0;
  return `<div class="grid-2 stats-panel">
    <div class="card reveal"><h3>📊 ${t('membersByPatrol')}</h3>
      ${counts.length ? `<div class="bars">${counts.map(({ p, n }) => `<a class="bar-row" href="#members?patrol=${encodeURIComponent(p.id)}" title="${esc(L(p, 'name'))}: ${num(n)}">
        <span class="bl">${esc(p.icon || '🚩')} ${esc(L(p, 'name'))}</span><span class="bt"><span class="bf" style="--w:${Math.max(4, n / max * 100)}%;--c:${esc(p.color || '#0a6b1f')}"></span></span><b>${num(n)}</b></a>`).join('')}</div>
        <p class="muted small-note">👆 ${t('clickHint')}</p>` : empty('🚩')}
      ${total ? `<div class="ring-wrap"><div class="ring" style="--p:${pct}"><span>${num(pct)}%</span></div><p class="muted">${t('listedNote')} <b>${num(listed)} / ${num(total)}</b></p></div>` : ''}
    </div>
    <div class="card reveal"><h3>🗂️ ${t('contentStats')}</h3>
      <div class="mini-stats">${items.map(([k, n, ic]) => `<a href="#${k}" class="mini"><span>${ic}</span><b data-n="${n}">${num(0)}</b><small>${t(k)}</small></a>`).join('')}</div>
    </div></div>`;
}

// ---------- Download Center ----------
function fileIcon(d) {
  const n = String(d.fileName || d.url || '').toLowerCase();
  if (/\.pdf\b/.test(n)) return '📕'; if (/\.docx?\b/.test(n)) return '📘'; if (/\.(xlsx?|csv)\b/.test(n)) return '📗';
  if (/\.pptx?\b/.test(n)) return '📙'; if (/\.(zip|rar)\b/.test(n)) return '🗜️'; if (/\.(png|jpe?g|webp|gif)\b/.test(n)) return '🖼️';
  return d.fileId ? '📄' : '🔗';
}
const fmtSize = (b) => (!b ? '' : b > 1048576 ? num((b / 1048576).toFixed(1)) + ' MB' : num(Math.max(1, Math.round(b / 1024))) + ' KB');
function renderDownloads() {
  const box = $('#dList'); if (!box) return;
  const q = ($('#dSearch')?.value || '').trim().toLowerCase(), c = $('#dCat')?.value || '';
  const list = D.downloads.filter((d) => (!c || L(d, 'category') === c) &&
    (!q || `${d.title_bn || ''} ${d.title_en || ''} ${d.desc_bn || ''} ${d.desc_en || ''}`.toLowerCase().includes(q)));
  box.innerHTML = list.length ? `<div class="dl-list">${list.map((d) => `<div class="dl reveal">
      <div class="dl-ico">${fileIcon(d)}</div>
      <div class="dl-body"><h4>${esc(L(d, 'title'))}</h4>${L(d, 'desc') ? `<p>${esc(L(d, 'desc'))}</p>` : ''}
        <div class="meta">${L(d, 'category') ? `<span class="tag">${esc(L(d, 'category'))}</span>` : ''}${d.date ? `<span>📅 ${fmtDate(d.date)}</span>` : ''}${d.fileSize ? `<span>💾 ${fmtSize(d.fileSize)}</span>` : ''}</div></div>
      <button class="btn ${d.fileId ? 'btn-green' : 'btn-light'} btn-sm" data-dl="${esc(d.id)}">${d.fileId ? '⬇️ ' + t('download') : '🔗 ' + t('openLink')}</button>
    </div>`).join('')}</div>` : empty('📥');
  observeReveals();
}
async function doDownload(id, btn) {
  const d = D.downloads.find((x) => x.id === id); if (!d) return;
  if (!d.fileId) { if (d.url) window.open(d.url, '_blank', 'noopener'); return; }
  const old = btn.innerHTML; btn.disabled = true; btn.innerHTML = '⏳';
  try {
    const f = await DB.getFile(d.fileId); if (!f) throw new Error('missing');
    const a = document.createElement('a'); a.href = f.data; a.download = f.name || d.fileName || 'download'; document.body.appendChild(a); a.click(); a.remove();
  } catch (e) { console.error(e); if (d.url) window.open(d.url, '_blank', 'noopener'); else flash('❌ ' + t('loadError')); }
  finally { btn.disabled = false; btn.innerHTML = old; }
}

// ---------- Feedback ----------
function bindFeedback() {
  const form = $('#fbForm'); if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(form)); if (fd.website) return;
    form.elements.message.classList.remove('bad');
    if (!String(fd.message || '').trim()) { form.elements.message.classList.add('bad'); form.elements.message.focus(); return; }
    const btn = form.querySelector('button[type=submit]'); btn.disabled = true;
    try { await DB.submitInbox('feedback', fd); form.reset(); $('#fbMsg').innerHTML = `<div class="alert ok">✅ ${t('fbOk')}</div>`; }
    catch (err) { console.error(err); $('#fbMsg').innerHTML = `<div class="alert err">❌ ${t('joinErr')}</div>`; }
    finally { btn.disabled = false; }
  });
}

// ---------- Site search ----------
let searchIdx = [];
function buildIndex() {
  const pages = [...NAV, ...PORTAL, 'join', 'feedback', 'privacy', 'photo', 'info'].map((k) => ({ ico: '📄', title: k === 'join' ? t('joinUs') : k === 'photo' ? t('photoSubmit') : k === 'info' ? t('details') : t(k), sub: t('page'), href: '#' + k, txt: `${t(k)} ${k}` }));
  const both = (o, k) => `${o[k + '_bn'] || ''} ${o[k + '_en'] || ''}`;
  searchIdx = [
    ...pages,
    ...D.members.map((m) => { const p = patrolById(m.patrolId); return { ico: '🧑', title: L(m, 'name'), sub: [L(m, 'position'), p ? L(p, 'name') : ''].filter(Boolean).join(' · ') || t('members'), href: `#members?q=${encodeURIComponent(m.name_bn || m.name_en || '')}`, txt: both(m, 'name') + both(m, 'position') }; }),
    ...D.team.map((m) => ({ ico: '👤', title: L(m, 'name'), sub: L(m, 'role'), href: '#team', txt: both(m, 'name') + both(m, 'role') })),
    ...D.patrols.map((p) => ({ ico: p.icon || '🚩', title: L(p, 'name'), sub: t('patrol'), href: infoHref('patrol', p.id), txt: both(p, 'name') })),
    ...infoList().map((n) => ({ ico: n.icon || 'ℹ️', title: L(n, 'title'), sub: t('details'), href: infoHref(n.id), txt: both(n, 'title') + both(n, 'summary') + both(n, 'body') })),
    ...D.notices.map((n) => ({ ico: '📢', title: L(n, 'title'), sub: t('notices'), href: infoHref('notice', n.id), txt: both(n, 'title') + both(n, 'body') })),
    ...D.activities.map((n) => ({ ico: '🏕️', title: L(n, 'title'), sub: t('activities'), href: infoHref('activity', n.id), txt: both(n, 'title') + both(n, 'desc') })),
    ...D.achievements.map((n) => ({ ico: '🏆', title: L(n, 'title'), sub: t('achievements'), href: infoHref('achievement', n.id), txt: both(n, 'title') + both(n, 'desc') })),
    ...lessons().map((n) => ({ ico: n.icon || '📘', title: L(n, 'title'), sub: t('learn'), href: `#learn?t=${encodeURIComponent(n.id)}`, txt: both(n, 'title') + both(n, 'summary') + both(n, 'body') })),
    ...D.downloads.map((n) => ({ ico: '📥', title: L(n, 'title'), sub: t('downloads'), href: `#downloads?q=${encodeURIComponent(n.title_bn || n.title_en || '')}`, txt: both(n, 'title') + both(n, 'desc') + both(n, 'category') })),
    ...D.gallery.filter((g) => L(g, 'caption')).map((g) => ({ ico: '🖼️', title: L(g, 'caption'), sub: t('gallery') + (L(g, 'category') ? ' · ' + L(g, 'category') : ''), href: L(g, 'category') ? `#gallery?cat=${enc(L(g, 'category'))}` : '#gallery', txt: both(g, 'caption') + both(g, 'category') + (g.credit || '') })),
    ...D.events.map((n) => ({ ico: '📅', title: L(n, 'title'), sub: t('events') + (n.date ? ' · ' + fmtDate(n.date) : ''), href: infoHref('event', n.id), txt: both(n, 'title') + both(n, 'desc') + both(n, 'location') })),
    ...milestoneList().map((n) => ({ ico: n.icon || '🕰️', title: L(n, 'title'), sub: t('timeline') + ' · ' + num(n.year || yearOf(n.date)), href: infoHref('milestone', n.id), txt: both(n, 'title') + both(n, 'desc') })),
    ...KNOWLEDGE.map((ch) => { const x = chapterItem(ch) || {}; return { ico: ch.icon, title: getLang() === 'bn' ? ch.bn : ch.en, sub: t('knowledge'), href: `#knowledge?c=${ch.id}`, txt: `${ch.bn} ${ch.en} ` + both(x, 'summary') }; }),
    ...faqList().map((x) => ({ ico: '❓', title: fillTokens(L(x, 'q')), sub: t('faq'), href: `#faq?q=${enc(fillTokens(L(x, 'q')).slice(0, 40))}`, txt: fillTokens(both(x, 'q') + both(x, 'a')) })),
    ...glossList().map((x) => ({ ico: '🔤', title: L(x, 'term') + (x.abbr ? ` (${x.abbr})` : ''), sub: t('glossary'), href: `#glossary?q=${enc(x.term_bn || x.term_en)}`, txt: both(x, 'term') + both(x, 'def') + (x.abbr || '') })),
    ...LEARN_CATS.map((c) => ({ ico: c.icon, title: catLabel(c), sub: t('learnHubT'), href: `#learn?c=${c.id}`, txt: `${c.bn} ${c.en} ${c.sub_bn} ${c.sub_en}` })),
    { ico: '🧠', title: t('quizT'), sub: t('learnHubT'), href: '#quiz', txt: 'quiz কুইজ' },
    { ico: '🏫', title: L(S().school, 'name'), sub: t('school'), href: '#school', txt: both(S().school, 'name') + both(S().school, 'headteacher') + ' eiin ' + (S().school.eiin || '') },
    { ico: '⚜️', title: L(S().unit, 'group'), sub: t('unit'), href: '#unit', txt: both(S().unit, 'group') + both(S().unit, 'org') }
  ].filter((x) => x.title);
}
function openSearch() {
  buildIndex(); $('#searchOv').classList.add('show'); document.body.classList.add('no-scroll');
  const i = $('#searchInput'); i.value = ''; runSearch(); setTimeout(() => i.focus(), 30);
}
function closeSearch() { $('#searchOv').classList.remove('show'); document.body.classList.remove('no-scroll'); }
function runSearch() {
  const q = bnToEn($('#searchInput').value.trim().toLowerCase());
  const box = $('#searchRes');
  if (!q) { box.innerHTML = `<p class="s-hint">💡 ${t('searchHint')}</p>`; return; }
  const words = q.split(/\s+/);
  const res = searchIdx.map((x) => { const tt = bnToEn(x.title.toLowerCase()), h = bnToEn((x.title + ' ' + x.txt).toLowerCase()); return { x, ok: words.every((w) => h.includes(w)), sc: words.filter((w) => tt.includes(w)).length + (tt.startsWith(words[0]) ? 2 : 0) }; })
    .filter((r) => r.ok).sort((a, b) => b.sc - a.sc).slice(0, 24).map((r) => r.x);
  box.innerHTML = res.length ? res.map((x) => `<a class="s-item" href="${esc(x.href)}"><span class="s-ico">${esc(x.ico)}</span><span><b>${esc(x.title)}</b><small>${esc(x.sub || '')}</small></span></a>`).join('')
    : `<p class="s-hint">😕 ${t('noResults')}</p>`;
}
$('#searchBtn').addEventListener('click', openSearch);
$('#searchInput').addEventListener('input', runSearch);
$('#searchOv').addEventListener('click', (e) => { if (e.target.id === 'searchOv' || e.target.closest('.s-item') || e.target.closest('[data-close-search]')) closeSearch(); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && $('#searchOv').classList.contains('show')) return closeSearch();
  if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
  if (e.key === 'Enter' && document.activeElement.id === 'searchInput') { const f = $('#searchRes .s-item'); if (f) { location.hash = f.getAttribute('href'); closeSearch(); } }
});
document.addEventListener('click', (e) => {
  const sh = e.target.closest('[data-share]'); if (sh) return doShare(sh.dataset.share);
  const dl = e.target.closest('[data-dl]'); if (dl) return doDownload(dl.dataset.dl, dl);
  if (e.target.closest('[data-open-search]')) return openSearch();
});

// ---------- Loading animation ----------
function hidePreloader() {
  const p = $('#preloader'); if (!p) return;
  p.classList.add('done'); setTimeout(() => p.remove(), 600);
}

// ---------- menu & lightbox ----------
function closeMenu() { $('#mainNav').classList.remove('open'); $('#burger').classList.remove('x'); $('#backdrop').classList.remove('show'); }
$('#burger').addEventListener('click', () => {
  const o = $('#mainNav').classList.toggle('open');
  $('#burger').classList.toggle('x', o); $('#backdrop').classList.toggle('show', o);
});
$('#backdrop').addEventListener('click', closeMenu);
$('#langBtn').addEventListener('click', () => { setLang(getLang() === 'bn' ? 'en' : 'bn'); renderChrome(); render(false); });

let lbReturn = null;
function showLb(i) {
  if (!galleryList.length) return;
  lbIndex = (i + galleryList.length) % galleryList.length;
  const g = galleryList[lbIndex], lb = $('#lightbox');
  const img = $('#lbImg'); img.classList.remove('ld'); img.onload = () => img.classList.add('ld');
  img.src = g.image; img.alt = L(g, 'caption') || t('photo');
  const meta = [L(g, 'category'), g.date ? fmtDate(g.date) : '', g.credit ? `${t('photoBy')}: ${esc(g.credit)}` : ''].filter(Boolean).join(' · ');
  $('#lbCap').innerHTML = `${L(g, 'caption') ? `<b>${esc(L(g, 'caption'))}</b>` : ''}${meta ? `<small>${meta}</small>` : ''}`;
  let cnt = $('#lbCount'); if (!cnt) { cnt = document.createElement('span'); cnt.id = 'lbCount'; cnt.className = 'lb-count'; lb.appendChild(cnt); }
  cnt.textContent = `${num(lbIndex + 1)} / ${num(galleryList.length)}`;
  lb.classList.toggle('single', galleryList.length < 2);
  if (!lb.classList.contains('show')) { lbReturn = document.activeElement; lb.classList.add('show'); lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', t('gallery')); document.body.classList.add('no-scroll'); setTimeout(() => lb.querySelector('.lb-close')?.focus(), 30); }
  [lbIndex + 1, lbIndex - 1].forEach((k) => { const n = galleryList[(k + galleryList.length) % galleryList.length]; if (n) { const im = new Image(); im.src = n.image; } }); // preload neighbours
}
function closeLb() { const lb = $('#lightbox'); if (!lb.classList.contains('show')) return; lb.classList.remove('show'); document.body.classList.remove('no-scroll'); lbReturn?.focus?.({ preventScroll: true }); }
document.addEventListener('click', (e) => {
  const g = e.target.closest('[data-g]');
  if (g) { const set = g.closest('[data-set]'); if (set && GL_SETS[+set.dataset.set]) galleryList = GL_SETS[+set.dataset.set]; return showLb(+g.dataset.g); }
  const b = e.target.closest('[data-lb]');
  if (b) { const a = b.dataset.lb; if (a === 'close') closeLb(); else showLb(lbIndex + (a === 'next' ? 1 : -1)); return; }
  if (e.target.id === 'lightbox') closeLb();
});
document.addEventListener('keydown', (e) => {
  if (!$('#lightbox').classList.contains('show')) return;
  if (e.key === 'Escape') closeLb();
  if (e.key === 'ArrowRight') showLb(lbIndex + 1);
  if (e.key === 'ArrowLeft') showLb(lbIndex - 1);
  if (e.key === 'Tab') { const f = [...$('#lightbox').querySelectorAll('button')].filter((x) => x.offsetParent); if (f.length) { const i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); } }
});
(() => { // swipe on touch screens
  let x0 = null, y0 = 0;
  const lb = $('#lightbox'); if (!lb) return;
  lb.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  lb.addEventListener('touchend', (e) => {
    if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) showLb(lbIndex + (dx < 0 ? 1 : -1)); else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) closeLb();
  }, { passive: true });
})();

// ---------- Back button (in-app history) ----------
// v6.1: back goes exactly ONE step back (own stack — works on GitHub Pages,
// inside preview iframes, after reloads and for deep links) and restores scroll.
const NAV_KEY = 'gkui_nav_v2';
const normHash = (h) => (!h || h === '#' ? '#home' : h);
const curHash = () => normHash(location.hash);
const visited = (() => {
  let st = [];
  try { st = JSON.parse(sessionStorage.getItem(NAV_KEY) || '[]'); } catch (e) { st = []; }
  if (!Array.isArray(st)) st = [];
  const h = curHash();
  if (st[st.length - 1] !== h) st.push(h);
  return st.slice(-60);
})();
const scrollMem = {};
let shownHash = curHash(), restoreY = null, goingBack = false;
const saveNav = () => { try { sessionStorage.setItem(NAV_KEY, JSON.stringify(visited.slice(-60))); } catch (e) { /* ignore */ } };
saveNav();
function trackHistory() {
  const h = curHash();
  if (visited.length > 1 && visited[visited.length - 2] === h) { visited.pop(); restoreY = scrollMem[h] ?? null; } // a step back (in-app or browser)
  else if (visited[visited.length - 1] !== h) { visited.push(h); restoreY = null; }
  goingBack = false;
  saveNav();
}
// sensible "one level up" when there is no earlier page (e.g. a shared link)
function parentOf(h) {
  const [r, qs] = normHash(h).slice(1).split('?'); const q = new URLSearchParams(qs || '');
  if (r === 'learn' && q.get('t')) { const x = lessons().find((y) => y.id === q.get('t')); return `#learn${x ? '?c=' + (x.cat || DEFAULT_CAT[x.id] || 'fundamentals') : ''}`; }
  if (r === 'learn' && (q.get('c') || q.get('q'))) return '#learn';
  if (r === 'knowledge' && q.get('c')) return '#knowledge';
  if (r === 'quiz' || r === 'knowledge' || r === 'glossary') return '#learn';
  if (r === 'faq' || r === 'events') return '#home';
  if (r === 'timeline' && q.get('y')) return '#timeline';
  if ((r === 'activities' || r === 'achievements') && [...q.keys()].length) return '#' + r;
  if (r === 'info') {
    const k = q.get('k') || '';
    if (!k) return '#home';
    if (k === 'patrol') return '#patrols';
    if (k === 'activity') return '#activities';
    if (k === 'achievement') return '#achievements';
    if (k === 'notice') return '#notices';
    if (k === 'event') return '#events';
    if (k === 'milestone') return '#timeline';
    if (/^s\d/.test(k)) return '#learn';
    return '#info';
  }
  if (r === 'photo') return '#gallery';
  if (r === 'members' && (q.get('patrol') || q.get('q'))) return '#members';
  if (r === 'gallery' && (q.get('cat') || q.get('y'))) return '#gallery';
  return '#home';
}
function goBack() {
  if (goingBack) return;
  const target = visited.length > 1 ? visited[visited.length - 2] : parentOf(curHash());
  if (visited.length <= 1) { visited.unshift(target); saveNav(); } // so the jump counts as a back step
  goingBack = true;
  setTimeout(() => { goingBack = false; }, 600);
  location.hash = target;
}
window.addEventListener('scroll', () => { scrollMem[shownHash] = scrollY; }, { passive: true });
// In-page links: change the hash ourselves. This keeps the back-stack correct and also
// makes links work when the site is shown inside an embedded preview (srcdoc iframe),
// where a plain href="#…" would resolve against the parent page.
document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest('a[href^="#"]'); if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
  const h = a.getAttribute('href'); if (!h || h === '#') return;
  e.preventDefault();
  if (normHash(h) !== curHash()) location.hash = h; else closeMenu();
});
document.addEventListener('click', (e) => {
  const nm = e.target.closest('.nm-btn');
  document.querySelectorAll('.nav-more.open').forEach((x) => { if (!nm || x !== nm.parentNode) x.classList.remove('open'); });
  if (nm) nm.parentNode.classList.toggle('open');
  if (e.target.closest('[data-back], #backBtn')) { e.preventDefault(); goBack(); }
  if (e.target.closest('#appMenu')) { const o = $('#mainNav').classList.toggle('open'); $('#burger').classList.toggle('x', o); $('#backdrop').classList.toggle('show', o); }
});

// ---------- Scroll progress + header shadow ----------
window.addEventListener('scroll', () => {
  const h = document.documentElement, max = h.scrollHeight - h.clientHeight;
  const bar = $('#scrollProg'); if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
  document.body.classList.toggle('scrolled', scrollY > 10);
}, { passive: true });

// header height → CSS (sticky filters, heading anchors)
const setHdrH = () => { const h = document.querySelector('.site-header'); if (h) document.documentElement.style.setProperty('--hdr-h', h.offsetHeight + 'px'); };
window.addEventListener('resize', setHdrH, { passive: true });
// ---------- start ----------
autoIconize(document.body);
(async function start() {
  try {
    await Promise.all([DB.init(), detectLogo()]);
    DB.onAuth((u) => { acctUser = u; paintAcct(); });
    D = await DB.loadAll();
    renderChrome(); render(); setHdrH();
    window.__gkuiReady = true;
    document.getElementById("bootNote")?.remove();
    window.addEventListener('hashchange', () => { trackHistory(); render(); });
    setTimeout(hidePreloader, 350);
  } catch (e) {
    console.error(e);
    $('#main').innerHTML = `<div class="loader"><div class="empty">⚠️ ${t('loadError')}</div></div>`;
    hidePreloader();
  }
})();
