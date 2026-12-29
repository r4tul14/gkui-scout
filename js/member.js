// ============================================================
// GKUI Scout Unit — Member Portal (v8)
// Controlled member accounts: no public signup. Accounts are
// created & approved by the Super Admin in admin.html → Users.
// Roles: member (self service only) / admin–leader (roster +
// attendance marking) / superadmin (full admin panel access).
// ============================================================
import * as DB from './data.js';
import { L, t, setLang, getLang, esc, num, fmtDate, logoHTML, detectLogo } from './i18n.js';

const root = document.getElementById('root');
let D = null, user = null, me = null, myRole = 'member', tab = 'dash';
const isLocal = () => DB.getMode() === 'local';
const $ = (s) => document.querySelector(s);

// ---------- tiny helpers ----------
const busy = (on) => { document.body.classList.toggle('loading', !!on); };
const readyNow = () => { try { window.__mbrReady = true; const b = document.getElementById('bootNote'); if (b) b.remove(); } catch {} };
const toast = (msg, err = false) => {
  const d = document.createElement('div');
  d.className = 'm-toast' + (err ? ' m-err' : '');
  d.textContent = msg;
  document.body.appendChild(d);
  setTimeout(() => d.classList.add('show'), 20);
  setTimeout(() => { d.classList.remove('show'); setTimeout(() => d.remove(), 350); }, 3400);
};
const avatar = (photo, name, cls = '') => photo
  ? `<img class="m-av ${cls}" src="${esc(photo)}" alt="${esc(name || '')}">`
  : `<span class="m-av m-av-txt ${cls}">${esc((name || 'S')[0].toUpperCase())}</span>`;
const readJSON = (k, fb) => { try { return JSON.parse(localStorage.getItem(k)) || fb; } catch { return fb; } };
const roleBadge = (r) => r === 'superadmin' ? '<span class="role-badge rb-superadmin">SUPER ADMIN</span>'
  : r === 'admin' ? '<span class="role-badge rb-admin">ADMIN / LEADER</span>'
  : '<span class="role-badge rb-member">MEMBER</span>';
const statusBadge = (s) => s === 'active' ? '<span class="at-badge at-p">✅ ' + t('ptStatus') + ': OK</span>'
  : s === 'pending' ? '<span class="at-badge at-e">⏳ ' + t('ptPending') + '</span>'
  : '<span class="at-badge at-a">⛔ ' + t('ptDisabled') + '</span>';
const attBadge = (s) => s === 'present' ? `<span class="at-badge at-p">✅ ${t('ptPresent')}</span>`
  : s === 'absent' ? `<span class="at-badge at-a">❌ ${t('ptAbsent')}</span>`
  : `<span class="at-badge at-e">📝 ${t('ptExcused')}</span>`;
const myMember = () => (D.members || []).find((m) => m.id === me?.memberId) || null;
const myPatrol = () => { const mm = myMember(); return D.patrols.find((p) => p.id === (mm?.patrolId || me?.patrolId)) || null; };
const patrolMembers = (pid) => (D.members || []).filter((m) => m.patrolId === pid);
const canMark = () => myRole === 'admin' || myRole === 'superadmin';

// photo compressor (profile photo only — small, local, no personal data leaves the browser)
function compressPhoto(file, cb) {
  const r = new FileReader();
  r.onload = () => {
    const img = new Image();
    img.onload = () => {
      const max = 480, sc = Math.min(1, max / Math.max(img.width, img.height));
      const cv = document.createElement('canvas');
      cv.width = Math.round(img.width * sc); cv.height = Math.round(img.height * sc);
      cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height);
      let q = 0.82, out = cv.toDataURL('image/jpeg', q);
      while (out.length > 950000 && q > 0.3) { q -= 0.12; out = cv.toDataURL('image/jpeg', q); }
      cb(out);
    };
    img.src = r.result;
  };
  r.readAsDataURL(file);
}

// ---------- login ----------
function renderLogin(err = '') {
  const s = D?.settings || DB.SEED.settings;
  root.innerHTML = `<div class="m-login"><form class="m-card m-login-card">
    <div class="m-lg-badge">${logoHTML(s)}</div>
    <h1>⚜️ ${t('ptDash')}</h1>
    <p class="m-sub">${t('ptPortalSub')}</p>
    ${isLocal() ? `<div class="alert warn">⚠️ ${t('ptDemoHint')}</div>` : ''}
    ${err ? `<div class="alert err">${esc(err)}</div>` : ''}
    <div class="m-field"><label>📧 ইমেইল / Email</label><input name="email" type="email" required autocomplete="username"></div>
    <div class="m-field"><label>🔑 পাসওয়ার্ড / Password</label><input name="password" type="password" required autocomplete="current-password"></div>
    <button class="btn btn-green" style="width:100%">🔐 ${t('ptSignIn')}</button>
    ${!isLocal() ? `<p style="text-align:center;margin:10px 0 0"><a href="#" id="mForgot" style="color:var(--red);font-weight:600;font-size:.88rem">পাসওয়ার্ড ভুলে গেছেন? / Forgot password?</a></p>` : ''}
    <p style="text-align:center;margin:10px 0 0"><a href="index.html" class="muted" style="font-size:.9rem">← ${t('ptOpenSite')}</a> · <a href="admin.html" class="muted" style="font-size:.9rem">${t('ptAdminLink')} 🔐</a></p>
    <p class="dev-credit">Developed by <b>RATUL ADHIKARY</b> · BSID: ZC1977</p>
  </form></div>`;
  root.querySelector('form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    busy(true);
    try { await DB.login(fd.get('email'), fd.get('password')); }
    catch (er) { busy(false); renderLogin(friendly(er)); }
  });
  $('#mForgot')?.addEventListener('click', async (e) => {
    e.preventDefault();
    const email = root.querySelector('input[name=email]').value.trim();
    if (!email) return toast('প্রথমে ইমেইল লিখুন / Enter your email first', true);
    try { await DB.resetPassword(email); toast('📧 Password reset email sent'); }
    catch (er) { toast('❌ ' + friendly(er), true); }
  });
  readyNow();
}
function friendly(e) {
  const c = String(e?.code || e?.message || e || '');
  if (c.includes('invalid-credential') || c.includes('wrong-password') || c.includes('user-not-found') || c.includes('invalid-login')) return 'ইমেইল বা পাসওয়ার্ড ভুল / Wrong email or password';
  if (c.includes('invalid-email')) return 'ইমেইল ঠিক নেই / Invalid email';
  if (c.includes('too-many-requests')) return 'অনেকবার চেষ্টা হয়েছে, পরে আবার করুন / Too many attempts';
  if (c.includes('network')) return 'ইন্টারনেট সংযোগ নেই / Network error';
  return 'লগইন করা যায়নি / Sign-in failed';
}

// ---------- blocked / pending / no-account screens ----------
function simpleCard(icon, title, body, showLogout = true) {
  const s = D?.settings || DB.SEED.settings;
  root.innerHTML = `<div class="m-login"><div class="m-card" style="text-align:center">
    <div class="m-lg-badge">${logoHTML(s)}</div><div style="font-size:2.6rem;margin:8px 0">${icon}</div>
    <h1 style="font-size:1.3rem">${esc(title)}</h1>
    <div class="muted" style="font-size:.95rem;line-height:1.6">${body}</div>
    ${showLogout ? `<button class="btn btn-red" style="width:100%;margin-top:16px" id="mOut">⎋ ${t('ptLogout')}</button>` : ''}
    <p style="text-align:center;margin:12px 0 0"><a href="index.html" class="muted" style="font-size:.9rem">← ${t('ptOpenSite')}</a></p>
    <p class="dev-credit">Developed by <b>RATUL ADHIKARY</b> · BSID: ZC1977</p>
  </div></div>`;
  $('#mOut') && ($('#mOut').onclick = () => DB.logout());
  readyNow();
}

// ---------- portal shell ----------
function renderPortal() {
  const tabs = [
    ['dash', '🏠 ' + t('ptDash')],
    ['profile', '👤 ' + t('ptProfile')],
    ['attendance', '✅ ' + t('ptParticipation')],
    ['progress', '📈 ' + t('ptProgress')],
    ['settings', '⚙️ ' + t('ptSettings')]
  ];
  if (canMark()) tabs.splice(4, 0, ['mark', '📝 ' + t('ptMarkAtt')]);
  root.innerHTML = `<div class="m-shell">
    <header class="m-hdr">
      <div class="m-hdr-in">
        <a class="m-brand" href="portal.html">${logoHTML(D.settings)}<span><strong>${t('ptDash')}</strong><small>${t('ptPortalSub')}</small></span></a>
        <div class="m-hbtns">
          <button class="m-hbtn" id="mLang" title="ভাষা / Language">${langMark()}</button>
          <button class="m-hbtn" id="mTheme" title="থিম / Theme">🌗</button>
          <a class="m-hbtn" href="index.html" title="${t('ptOpenSite')}">🌐</a>
          ${myRole === 'superadmin' ? `<a class="m-hbtn" href="admin.html" title="${t('ptAdminLink')}">🔐</a>` : ''}
          <button class="m-hbtn" id="mOut" title="${t('ptLogout')}">⎋</button>
        </div>
      </div>
      <nav class="m-tabs" aria-label="Portal sections">${tabs.map(([k, l]) => `<button class="m-tab${tab === k ? ' on' : ''}" data-mtab="${k}">${l}</button>`).join('')}</nav>
    </header>
    <main class="m-main" id="mMain"></main>
    <footer class="m-ftr">
      <div>⚜️ ${esc(L(D.settings.site, 'name'))} · ${esc(L(D.settings.unit, 'name') || '')}</div>
      <div class="dev-credit">Developed by <b>RATUL ADHIKARY</b> · BSID: ZC1977</div>
    </footer>
  </div>`;
  $('#mOut').onclick = () => DB.logout();
  $('#mTheme').onclick = () => {
    const cur = document.documentElement.dataset.theme === 'dark' ? '' : 'dark';
    if (cur) document.documentElement.dataset.theme = cur; else delete document.documentElement.dataset.theme;
    try { localStorage.setItem('gkui_theme', cur || ''); } catch {}
    renderTab();
  };
  $('#mLang').onclick = () => { setLang(getLang() === 'bn' ? 'en' : 'bn'); renderTab(); };
  root.querySelector('.m-tabs').addEventListener('click', (e) => {
    const b = e.target.closest('[data-mtab]'); if (!b) return;
    tab = b.dataset.mtab; renderTab();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  renderTab();
  readyNow();
}
const langMark = () => getLang() === 'bn' ? 'EN' : 'বাং';

function renderTab() {
  document.querySelectorAll('[data-mtab]').forEach((b) => b.classList.toggle('on', b.dataset.mtab === tab));
  const m = $('#mMain'); if (!m) return;
  const views = { dash: viewDash, profile: viewProfile, attendance: viewAttendance, progress: viewProgress, settings: viewSettings, mark: viewMark };
  m.innerHTML = (views[tab] || viewDash)();
  bindTab();
}

// ---------- dashboard ----------
function viewDash() {
  const mm = myMember(), pl = myPatrol();
  const notices = (D.notices || []).slice(0, 3);
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = (D.activities || []).filter((a) => (a.date || '') >= today).slice(0, 3);
  const recent = (D.attendance || []).filter((a) => a.uid === me.uid).slice(0, 3);
  const read = (readJSON('gkui_read_lessons', []) || []).length;
  const qbest = readJSON('gkui_quiz_best', 0) || 0;
  const card = (ico, val, lbl, href) => `<a class="m-stat" ${href ? `href="${href}"` : ''}><span class="m-stat-ico">${ico}</span><b>${esc(String(val))}</b><span>${lbl}</span></a>`;
  return `
  <section class="m-hero">
    ${avatar(mm?.photo, mm?.name_bn || me.name, 'm-av-big')}
    <div><p class="m-hi">${t('ptHello')}, <b>${esc(mm?.name_bn || mm?.name_en || me.name || '')}</b> 👋</p>
      <p class="m-sub2">${roleBadge(myRole)} ${me.memberId ? `<span class="m-chip">🆔 ${t('ptMemberId')}: ${esc(me.memberId)}</span>` : ''} ${me.patrolId || pl ? `<span class="m-chip">${pl?.icon || '🚩'} ${esc(L(pl, 'name') || '')}</span>` : ''}</p></div>
  </section>
  <div class="m-stats">
    ${card('📘', read, t('ptLessonsRead'), 'index.html#learn')}
    ${card('🧠', qbest ? qbest + '%' : '—', t('ptQuizBest'), 'index.html#learn')}
    ${card('✅', (D.attendance || []).filter((a) => a.uid === me.uid && a.status === 'present').length, t('ptPresent'), '')}
    ${card('🖼️', (D.gallery || []).length, t('ptGallery'), 'index.html#gallery')}
  </div>
  ${pl ? `<section class="m-card"><h2>${pl.icon || '🚩'} ${t('ptPatrol')}: ${esc(L(pl, 'name'))}</h2>
    <p class="muted">${pl.motto_bn ? esc(pl.motto_bn) + '<br>' : ''}${t('ptPatrolLeader')}: <b>${esc((D.members.find((x) => x.id === pl.leaderId) || {}).name_bn || '—')}</b> · ${t('ptMembers')}: ${num(patrolMembers(pl.id).length)}</p></section>` : ''}
  <section class="m-card"><div class="m-sechead"><h2>📢 ${t('ptNotices')}</h2><a class="m-more" href="index.html#notices">${t('ptViewAll')} →</a></div>
    ${notices.length ? notices.map((n) => `<div class="m-item"><b>${esc(L(n, 'title'))}</b><small class="muted">📅 ${fmtDate(n.date)}</small><p class="muted">${esc((L(n, 'body') || '').slice(0, 120))}${(L(n, 'body') || '').length > 120 ? '…' : ''}</p></div>`).join('') : `<p class="muted">${t('ptNoData')}</p>`}</section>
  <section class="m-card"><div class="m-sechead"><h2>🏕️ ${t('ptUpcoming')}</h2><a class="m-more" href="index.html#activities">${t('ptViewAll')} →</a></div>
    ${upcoming.length ? upcoming.map((a) => `<div class="m-item"><b>${esc(L(a, 'title'))}</b><small class="muted">📅 ${fmtDate(a.date)}${a.place ? ' · 📍 ' + esc(L(a, 'location')) : ''}</small></div>`).join('') : `<p class="muted">${t('ptNoData')}</p>`}</section>
  <section class="m-card"><div class="m-sechead"><h2>✅ ${t('ptParticipation')}</h2><a class="m-more" href="#" data-mgo="attendance">${t('ptViewAll')} →</a></div>
    ${recent.length ? recent.map((a) => `<div class="m-item"><b>${esc(a.title || '—')}</b><small class="muted">📅 ${fmtDate(a.date)}</small> ${attBadge(a.status)}</div>`).join('') : `<p class="muted">${t('ptNoRecords')}</p>`}</section>
  <section class="m-card"><h2>⚜️ ${t('ptLearning')}</h2>
    <p class="muted">${t('ptBadgeJourney')}: সদস্য → স্ট্যান্ডার্ড → প্রগ্রেস → সার্ভিস / Member → Standard → Progress → Service</p>
    <div class="btns"><a class="btn btn-green btn-sm" href="index.html#learn">📘 ${t('ptLearning')}</a><a class="btn btn-light btn-sm" href="index.html#badges">🎖️ Badges</a></div></section>`;
}

// ---------- profile ----------
function viewProfile() {
  const mm = myMember(), pl = myPatrol();
  const row = (k, v) => `<div class="m-prow"><span>${k}</span><b>${v || '<span class="muted">—</span>'}</b></div>`;
  return `<section class="m-card m-profile">
    <div class="m-profile-top">
      ${avatar(mm?.photo, mm?.name_bn || me.name, 'm-av-big')}
      <div><h2 style="margin:0">${esc(mm?.name_bn || mm?.name_en || me.name || '')}</h2>
      <p class="muted" style="margin:4px 0 0">${esc(mm?.position_bn || mm?.position || '')}</p>
      <p style="margin:8px 0 0">${roleBadge(myRole)} ${statusBadge(me.status)}</p></div>
    </div>
    <div class="m-ptable">
      ${row('🆔 ' + t('ptMemberId'), esc(me.memberId || mm?.memberId || ''))}
      ${row('🏫 ' + t('ptClass'), esc(mm?.class || ''))}
      ${row('🎖️ ' + t('ptPosition'), esc(L(mm, 'position') || ''))}
      ${row('🚩 ' + t('ptPatrol'), pl ? esc(`${pl.icon || ''} ${L(pl, 'name')}`) : '')}
      ${row('📅 যোগদান / Joined', mm?.joinDate ? fmtDate(mm.joinDate) : '')}
      ${row('📧 Email', esc(me.email || ''))}
      ${row('📈 ' + t('ptProgress'), esc(mm?.progress || ''))}
    </div>
    <p class="muted" style="font-size:.82rem">🔒 প্রোফাইলের তথ্য শুধু ইউনিট অ্যাডমিন ও আপনি দেখতে পারেন — পাবলিক ওয়েবসাইটে সদস্যদের ব্যক্তিগত তথ্য দেখানো হয় না। / Profile data is visible only to you and unit admins; member data is never exposed publicly.</p>
  </section>`;
}

// ---------- attendance (own) ----------
function viewAttendance() {
  const recs = (D.attendance || []).filter((a) => a.uid === me.uid);
  const c = (s) => recs.filter((a) => a.status === s).length;
  return `<section class="m-card">
    <h2>✅ ${t('ptParticipation')}</h2>
    <div class="m-stats m-stats-3">
      <a class="m-stat"><span class="m-stat-ico">✅</span><b>${num(c('present'))}</b><span>${t('ptPresent')}</span></a>
      <a class="m-stat"><span class="m-stat-ico">❌</span><b>${num(c('absent'))}</b><span>${t('ptAbsent')}</span></a>
      <a class="m-stat"><span class="m-stat-ico">📝</span><b>${num(c('excused'))}</b><span>${t('ptExcused')}</span></a>
    </div>
    ${recs.length ? `<div class="tbl-wrap"><table class="tbl"><thead><tr><th>${t('ptDate')}</th><th>${t('ptActivity')}</th><th>${t('ptStatus')}</th></tr></thead><tbody>
      ${recs.map((a) => `<tr><td>${fmtDate(a.date)}</td><td>${esc(a.title || (D.activities.find((x) => x.id === a.activityId) || {}).title_bn || '—')}</td><td>${attBadge(a.status)}</td></tr>`).join('')}
    </tbody></table></div>` : `<p class="muted">${t('ptNoRecords')}</p>`}
    <p class="muted" style="font-size:.82rem">🔒 আপনি শুধু নিজের রেকর্ড দেখতে পারবেন (Firestore rules দ্বারা নিশ্চিত)। / You can only see your own records — enforced by Firestore security rules.</p>
  </section>`;
}

// ---------- progress ----------
function viewProgress() {
  const mm = myMember();
  const read = readJSON('gkui_read_lessons', []) || [];
  const qbest = readJSON('gkui_quiz_best', 0) || 0;
  const steps = [
    ['সদস্য / Member', 'প্রতিশ্রুতি, আইন ও সংগীত; ৮+ ট্রুপ মিটিং', '3 মাস'],
    ['স্ট্যান্ডার্ড / Standard', '৪টি দক্ষতা ব্যাজ, সংগীত, ১২–১৫ মিটিং', '6–9 মাস'],
    ['প্রগ্রেস / Progress', '৪টি দক্ষতা ব্যাজ, সংগীত, ১২–১৫ মিটিং', '6–9 মাস'],
    ['সার্ভিস / Service', '৪টি দক্ষতা ব্যাজ + President Scout যোগ্যতা', '6–9 মাস']
  ];
  return `<section class="m-card"><h2>📈 ${t('ptProgress')}</h2>
    <div class="m-stats m-stats-3">
      <a class="m-stat" href="index.html#learn"><span class="m-stat-ico">📘</span><b>${num(read.length)}</b><span>${t('ptLessonsRead')}</span></a>
      <a class="m-stat" href="index.html#learn"><span class="m-stat-ico">🧠</span><b>${qbest ? qbest + '%' : '—'}</b><span>${t('ptQuizBest')}</span></a>
      <a class="m-stat" href="index.html#badges"><span class="m-stat-ico">🎖️</span><b>4</b><span>${t('ptBadgeJourney')}</span></a>
    </div>
    ${mm?.progress ? `<div class="alert ok">${esc(L(mm, 'progress') || mm.progress)}</div>` : ''}
    <h3 style="margin:14px 0 8px">⚜️ ${t('ptBadgeJourney')}</h3>
    <div class="m-journey">${steps.map(([n, d, dur], i) => `<div class="m-step${i < 4 ? '' : ''}"><span class="m-step-n">${num(i + 1)}</span><div><b>${esc(n)}</b><p class="muted" style="margin:2px 0">${esc(d)}</p><small class="muted">⏱️ ${esc(dur)}</small></div></div>`).join('')}</div>
    <div class="btns" style="margin-top:10px"><a class="btn btn-green btn-sm" href="index.html#learn">📘 ${t('ptLearning')}</a><a class="btn btn-light btn-sm" href="index.html#badges">🎖️ Badge details</a></div></section>`;
}

// ---------- settings ----------
function viewSettings() {
  const mm = myMember();
  return `<section class="m-card"><h2>⚙️ ${t('ptSettings')}</h2>
    <div class="m-field"><label>👤 নাম / Display name</label>
      <div style="display:flex;gap:8px;flex-wrap:wrap"><input id="msName" value="${esc(me.name || '')}" maxlength="120" style="flex:1;min-width:200px"><button class="btn btn-green btn-sm" id="msNameBtn">💾 Save</button></div>
      <small class="muted">নাম পরিবর্তন করলে অ্যাকাউন্টে সংরক্ষিত হবে। / Saved to your account.</small></div>
    <div class="m-field" style="margin-top:14px"><label>🖼️ ${t('ptPhoto')}</label>
      <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">${avatar(mm?.photo, me.name, 'm-av-big')}
      <input type="file" id="msPhoto" accept="image/*" class="m-file"></div>
      <small class="muted">ছবি ব্রাউজারেই ছোট করে সংরক্ষিত হয় (সর্বোচ্চ ~480px)। / The photo is resized in your browser before saving.</small></div>
  </section>
  <section class="m-card"><h2>🔑 ${t('ptChangePw')}</h2>
    ${isLocal() ? '<div class="alert warn">⚠️ ডেমো মোডে পাসওয়ার্ড পরিবর্তন প্রযোজ্য নয়। / Not applicable in demo mode.</div>' : `
    <div class="m-field"><label>${t('ptCurrentPw')}</label><input id="msPw0" type="password" autocomplete="current-password"></div>
    <div class="m-field"><label>${t('ptNewPw')}</label><input id="msPw1" type="password" autocomplete="new-password" minlength="6"></div>
    <div class="m-field"><label>${t('ptConfirmPw')}</label><input id="msPw2" type="password" autocomplete="new-password" minlength="6"></div>
    <button class="btn btn-green" id="msPwBtn">🔑 ${t('ptChangePw')}</button>`}
  </section>
  <section class="m-card"><h2>🚪 ${t('ptLogout')}</h2><p class="muted">অন্য ডিভাইসেও লগইন থাকলে সেখানে আলাদাভাবে লগআউট করতে হবে।</p><button class="btn btn-red" id="msOut">⎋ ${t('ptLogout')}</button></section>`;
}

// ---------- attendance marking (leader / superadmin) ----------
function viewMark() {
  const pid = me.patrolId || (D.patrols[0] || {}).id || '';
  const today = new Date().toISOString().slice(0, 10);
  const opts = D.patrols.map((p) => `<option value="${esc(p.id)}"${p.id === pid ? ' selected' : ''}>${esc(`${p.icon || ''} ${L(p, 'name')}`)}</option>`).join('');
  return `<section class="m-card"><h2>📝 ${t('ptMarkAtt')}</h2>
    <p class="muted" style="font-size:.87rem">উপদলের সদস্যদের উপস্থিতি রেকর্ড করুন। সদস্যরা নিজেদের পোর্টালে শুধু নিজের রেকর্ড দেখতে পারবে। / Mark participation for your patrol members — members see only their own records.</p>
    <div class="form-grid" style="margin-top:8px">
      <div class="m-field"><label>🚩 ${t('ptPatrol')}</label><select id="mkPatrol">${opts}</select></div>
      <div class="m-field"><label>📅 ${t('ptDate')}</label><input type="date" id="mkDate" value="${today}" max="${today}"></div>
      <div class="m-field"><label>🏕️ ${t('ptActivity')}</label><select id="mkAct"><option value="">— ${t('ptNoData')} —</option>${(D.activities || []).slice(0, 30).map((a) => `<option value="${esc(a.id)}">${esc(L(a, 'title'))}${a.date ? ' (' + esc(a.date) + ')' : ''}</option>`).join('')}</select></div>
    </div>
    <div id="mkList" style="margin-top:12px"></div>
    <button class="btn btn-green" id="mkSave" style="margin-top:12px">💾 সংরক্ষণ / Save records</button>
  </section>`;
}
function bindMark() {
  const list = $('#mkList');
  const draw = () => {
    const pid = $('#mkPatrol').value, date = $('#mkDate').value || '';
    const members = patrolMembers(pid);
    const existing = D.attendance.filter((a) => a.date === date && (a.activityId || '') === act);
    list.innerHTML = members.length ? members.map((m) => {
      const rec = existing.find((a) => a.memberId === m.id);
      const cur = rec ? rec.status : '';
      const btn = (s, l, c) => `<button type="button" class="m-mark${cur === s ? ' on ' + c : ''}" data-mmid="${esc(m.id)}" data-ms="${s}">${l}</button>`;
      return `<div class="m-item m-markrow"><b>${esc(m.name_bn || m.name_en || '')}</b><div class="m-markbtns">
        ${btn('present', '✅ ' + t('ptPresent'), 'mk-p')}${btn('absent', '❌ ' + t('ptAbsent'), 'mk-a')}${btn('excused', '📝 ' + t('ptExcused'), 'mk-e')}</div></div>`;
    }).join('') : `<p class="muted">${t('ptNoData')}</p>`;
  };
  $('#mkPatrol').onchange = draw; $('#mkDate').onchange = draw;
  list.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ms]'); if (!b) return;
    const row = b.closest('.m-markrow');
    row.querySelectorAll('.m-mark').forEach((x) => x.classList.remove('on', 'mk-p', 'mk-a', 'mk-e'));
    b.classList.add('on', b.dataset.ms === 'present' ? 'mk-p' : b.dataset.ms === 'absent' ? 'mk-a' : 'mk-e');
  });
  draw();
  $('#mkSave').onclick = async () => {
    const date = $('#mkDate').value, pid = $('#mkPatrol').value, act = $('#mkAct').value;
    if (!date) return toast('তারিখ দিন / Choose a date', true);
    const chosen = [...list.querySelectorAll('.m-mark.on')];
    if (!chosen.length) return toast('কারো উপস্থিতি চিহ্নিত করুন / Mark at least one member', true);
    busy(true);
    try {
      let n = 0;
      for (const b of chosen) {
        const mid = b.dataset.mmid, status = b.dataset.ms;
        const m = D.members.find((x) => x.id === mid);
        const acct = (D.users || []).find((u) => u.memberId === mid);
        const existing = D.attendance.find((a) => a.memberId === mid && a.date === date && (a.activityId || '') === act);
        const rec = { uid: acct ? acct.id : '', memberId: mid, activityId: act, title: act ? ((D.activities.find((x) => x.id === act) || {}).title_bn || '') : 'উপস্থিতি / Attendance', date, status, note: '' };
        if (existing) await DB.update('attendance', existing.id, { ...existing, ...rec });
        else await DB.add('attendance', rec);
        n++;
      }
      D = await DB.loadAll();
      toast(`✅ ${num(n)} জনের রেকর্ড সংরক্ষিত / ${n} records saved`);
      bindMark(); // redraw with fresh data
    } catch (er) { toast('❌ ' + friendly(er), true); }
    finally { busy(false); }
  };
}

// ---------- tab binding ----------
function bindTab() {
  if (tab === 'dash') root.querySelectorAll('[data-mgo]').forEach((a) => { a.onclick = (e) => { e.preventDefault(); tab = a.dataset.mgo; renderTab(); }; });
  if (tab === 'settings') bindSettings();
  if (tab === 'mark' && canMark()) bindMark();
  const so = $('#msOut'); if (so) so.onclick = () => DB.logout();
}
function bindSettings() {
  $('#msNameBtn') && ($('#msNameBtn').onclick = async () => {
    const name = $('#msName').value.trim();
    if (!name) return toast('নাম লিখুন / Enter a name', true);
    busy(true);
    try { await DB.saveUserDoc(me.uid || me.id, { name }); me.name = name; toast('✅ ' + 'নাম সংরক্ষিত / Name saved'); renderTab(); }
    catch (er) { toast('❌ ' + friendly(er), true); }
    finally { busy(false); }
  });
  $('#msPhoto') && ($('#msPhoto').onchange = (e) => {
    const f = e.target.files[0]; if (!f) return;
    if (me.memberId && !myMember()) return toast('প্রোফাইল লিংক নেই / No linked member profile', true);
    compressPhoto(f, async (dataUrl) => {
      busy(true);
      try {
        if (me.memberId) await DB.update('members', me.memberId, { ...(myMember() || {}), photo: dataUrl });
        me.photo = dataUrl;
        toast('✅ ' + t('ptPhotoSaved'));
        D = await DB.loadAll(); renderTab();
      } catch (er) { toast('❌ ' + friendly(er), true); }
      finally { busy(false); }
    });
  });
  $('#msPwBtn') && ($('#msPwBtn').onclick = async () => {
    const c = $('#msPw0').value, n1 = $('#msPw1').value, n2 = $('#msPw2').value;
    if (n1.length < 6) return toast('⚠️ ' + t('ptPwShort'), true);
    if (n1 !== n2) return toast('⚠️ ' + t('ptPwMismatch'), true);
    busy(true);
    try { await DB.changePassword(c, n1); await DB.saveUserDoc(me.uid || me.id, { mustChangePassword: false }); me.mustChangePassword = false; toast(t('ptPwChanged')); renderTab(); }
    catch (er) { toast('❌ ' + (String(er?.code || '').includes('invalid-credential') || String(er?.code || '').includes('wrong-password') ? t('ptPwWrong') : friendly(er)), true); }
    finally { busy(false); }
  });
}

// ---------- forced first-login password change ----------
function renderForcePw() {
  const s = D?.settings || DB.SEED.settings;
  root.innerHTML = `<div class="m-login"><form class="m-card" id="fpForm" style="max-width:430px">
    <div class="m-lg-badge">${logoHTML(s)}</div>
    <h1 style="font-size:1.2rem">🔒 ${t('ptMustChange')}</h1>
    <p class="m-sub">${esc(user.email || '')}</p>
    <div class="m-field"><label>${t('ptCurrentPw')}</label><input name="c" type="password" required autocomplete="current-password"></div>
    <div class="m-field"><label>${t('ptNewPw')}</label><input name="n1" type="password" required minlength="6" autocomplete="new-password"></div>
    <div class="m-field"><label>${t('ptConfirmPw')}</label><input name="n2" type="password" required minlength="6" autocomplete="new-password"></div>
    <button class="btn btn-green" style="width:100%">🔑 ${t('ptChangePw')}</button>
    <p style="text-align:center;margin:10px 0 0"><a href="#" id="fpOut" class="muted" style="font-size:.9rem">⎋ ${t('ptLogout')}</a></p>
    <p class="dev-credit">Developed by <b>RATUL ADHIKARY</b> · BSID: ZC1977</p>
  </form></div>`;
  $('#fpOut').onclick = () => DB.logout();
  $('#fpForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    if (fd.get('n1') !== fd.get('n2')) return toast('⚠️ ' + t('ptPwMismatch'), true);
    busy(true);
    try {
      await DB.changePassword(fd.get('c'), fd.get('n1'));
      await DB.saveUserDoc(me.uid || me.id, { mustChangePassword: false });
      me.mustChangePassword = false;
      toast(t('ptPwChanged')); renderPortal();
    } catch (er) { toast('❌ ' + (String(er?.code || '').includes('wrong-password') || String(er?.code || '').includes('invalid-credential') ? t('ptPwWrong') : friendly(er)), true); }
    finally { busy(false); }
  });
  readyNow();
}

// ---------- boot ----------
(async function start() {
  try {
    await Promise.all([DB.init(), detectLogo()]);
    D = await DB.loadAll();
    DB.onAuth(async (u) => {
      user = u;
      if (!u) return renderLogin();
      busy(true);
      try {
        D = await DB.loadAll();
        me = await DB.getUserDoc(u);
        if (isLocal() && !me) {
          // Demo mode: create a demo member account so the portal can be explored.
          const first = D.members[0] || {};
          me = { id: u.uid, uid: u.uid, email: u.email || 'member@demo.com', name: 'ডেমো সদস্য / Demo Member', role: 'member', memberId: first.id || '', patrolId: first.patrolId || '', status: 'active', mustChangePassword: false, note: '', createdAt: new Date().toISOString() };
          await DB.saveUserDoc(u.uid, me);
          D = await DB.loadAll();
        }
        if (!me) return simpleCard('🚫', t('ptNoAccount'), t('ptNoAccount'));
        if (me.status === 'disabled') return simpleCard('⛔', t('ptDisabled'), '<p>' + t('ptDisabled') + '</p><p class="muted">ইউনিট অ্যাডমিনের সাথে যোগাযোগ করুন। / Contact the unit admin.</p>');
        if (me.status === 'pending') return simpleCard('⏳', t('ptPending'), '<p>' + t('ptPending') + '</p><p class="muted">সুপার অ্যাডমিন অনুমোদন করলে এই পোর্টাল খুলে যাবে। / The portal opens once the Super Admin approves your account.</p>');
        myRole = me.role || 'member';
        if (me.mustChangePassword && !isLocal()) return renderForcePw();
        renderPortal();
      } catch (er) { console.error(er); simpleCard('⚠️', 'Error', '<p>' + esc(String(er?.message || er)) + '</p>'); }
      finally { busy(false); }
    });
  } catch (er) {
    console.error(er);
    root.innerHTML = `<div class="m-login"><div class="m-card"><div class="alert err">⚠️ ${esc(String(er?.message || er))}</div></div></div>`;
  }
})();
