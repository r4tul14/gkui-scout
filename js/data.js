// ============================================================
//  DATA LAYER — Firebase (Auth + Firestore) or local demo mode
// ============================================================
import { firebaseConfig } from './firebase-config.js';
import { SEED } from './seed.js';

export const COLS = ['team', 'patrols', 'members', 'honors', 'notices', 'activities', 'achievements', 'gallery', 'downloads', 'lessons', 'info', 'events', 'faq', 'glossary', 'timeline', 'users', 'attendance'];
const LS_KEY = 'gkui_scout_data_v2';
const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';

let mode = 'local';
let A = null, F = null, auth = null, db = null, app = null;
let localAuthCb = null;

export const getMode = () => mode;
const clone = (o) => JSON.parse(JSON.stringify(o));
const newId = () => 'id' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

function strip(obj) {
  const out = {};
  for (const [k, v] of Object.entries(obj || {})) {
    if (k === 'id' || k.startsWith('_') || v === undefined) continue;
    out[k] = v;
  }
  return out;
}

function mergeDefaults(def, data) {
  const out = clone(def);
  for (const [k, v] of Object.entries(data || {})) {
    if (v && typeof v === 'object' && !Array.isArray(v) && out[k] && typeof out[k] === 'object') {
      out[k] = { ...out[k], ...v };
    } else out[k] = v;
  }
  return out;
}

export function sortItems(arr) {
  const ord = (x) => (x.order === '' || x.order == null || isNaN(+x.order) ? 9999 : +x.order);
  return arr.sort((a, b) => ord(a) - ord(b) || String(b.date || '').localeCompare(String(a.date || '')));
}

// ---------- init ----------
export async function init() {
  const c = firebaseConfig || {};
  if (c.apiKey && c.projectId) {
    try {
      const [fa, fau, ffs] = await Promise.all([
        import(SDK + 'firebase-app.js'),
        import(SDK + 'firebase-auth.js'),
        import(SDK + 'firebase-firestore.js')
      ]);
      app = fa.initializeApp(c);
      A = fau; F = ffs;
      auth = A.getAuth(app);
      db = F.getFirestore(app);
      mode = 'firebase';
    } catch (e) {
      console.error('Firebase could not load — falling back to demo mode.', e);
      mode = 'local';
    }
  }
  return mode;
}

// ---------- auth ----------
const DEMO_USER_KEY = 'gkui_demo_user';
export function onAuth(cb) {
  if (mode === 'local') {
    localAuthCb = cb;
    let u = null; try { u = JSON.parse(sessionStorage.getItem(DEMO_USER_KEY) || 'null'); } catch (e) {}
    setTimeout(() => cb(u), 0);
    return () => (localAuthCb = null);
  }
  return A.onAuthStateChanged(auth, cb);
}
export async function login(email, password) {
  if (mode === 'local') {
    if (!email || !password) throw new Error('Email and password required');
    // Demo mode: every email is its own account (so portal member + admin roles don't collide)
    const u = { uid: demoUid(email), email: String(email) };
    try { sessionStorage.setItem(DEMO_USER_KEY, JSON.stringify(u)); } catch (e) {}
    localAuthCb && localAuthCb(u); return u;
  }
  const r = await A.signInWithEmailAndPassword(auth, String(email).trim(), password);
  return r.user;
}
export async function logout() {
  if (mode === 'local') { try { sessionStorage.removeItem(DEMO_USER_KEY); } catch (e) {} localAuthCb && localAuthCb(null); return; }
  await A.signOut(auth);
}
export async function resetPassword(email) {
  if (mode === 'local') return;
  await A.sendPasswordResetEmail(auth, String(email).trim());
}
// ---------- member account system (v8) ----------
const demoUid = (email) => 'demo-' + String(email || 'user').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 16);

export async function getRole(u) {
  if (!u) return null;
  if (mode === 'local') {
    const d = localGet(); const doc = (d.users || []).find((x) => x.id === u.uid);
    return doc ? doc.role : null;
  }
  const snap = await F.getDoc(F.doc(db, 'users', u.uid));
  if (snap.exists()) return snap.data().role || 'member';
  // legacy: admins/{uid} (pre-v8 setup) counts as admin
  const adm = await F.getDoc(F.doc(db, 'admins', u.uid));
  return adm.exists() ? 'admin' : null;
}
export async function isAdmin(u) {
  if (!u) return false;
  if (mode === 'local') return true;
  return (await getRole(u)) !== null;
}
export async function getUserDoc(u) {
  if (!u) return null;
  if (mode === 'local') { const d = localGet(); return (d.users || []).find((x) => x.id === u.uid) || null; }
  const snap = await F.getDoc(F.doc(db, 'users', u.uid));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}
export async function saveUserDoc(uid, data) {
  if (mode === 'local') {
    const d = localGet(); d.users = d.users || [];
    const i = d.users.findIndex((x) => x.id === uid);
    if (i >= 0) d.users[i] = { ...d.users[i], ...data, id: uid };
    else d.users.push({ id: uid, ...data });
    localSet(d); return;
  }
  await F.setDoc(F.doc(db, 'users', uid), strip(data), { merge: true });
}
export async function removeUserDoc(uid) {
  if (mode === 'local') { const d = localGet(); d.users = (d.users || []).filter((x) => x.id !== uid); localSet(d); return; }
  await F.deleteDoc(F.doc(db, 'users', uid));
}
export async function listUsers() {
  if (mode === 'local') { const d = localGet(); return [...(d.users || [])]; }
  const snap = await F.getDocs(F.collection(db, 'users'));
  return snap.docs.map((x) => ({ id: x.id, ...x.data() }));
}
export async function hasSuperAdmin() {
  if (mode === 'local') { const d = localGet(); return (d.users || []).some((x) => x.role === 'superadmin'); }
  const b = await F.getDoc(F.doc(db, 'security', 'bootstrap'));
  return b.exists();
}
// One-time Super Admin bootstrap: creates the security marker + the superadmin user doc.
// Rules allow this ONLY while the marker does not exist — so it can never run twice.
export async function claimSuperAdmin(name, code, expectedCode) {
  if (mode === 'local') {
    const u = JSON.parse(sessionStorage.getItem(DEMO_USER_KEY) || 'null');
    if (!u) throw new Error('Not signed in');
    await saveUserDoc(u.uid, { uid: u.uid, email: u.email, name, role: 'superadmin', memberId: '', patrolId: '', status: 'active', mustChangePassword: false, createdAt: new Date().toISOString(), note: '' });
    return;
  }
  if (String(code || '').trim() !== String(expectedCode || '').trim()) throw new Error('ভুল সেটআপ কোড / Wrong setup code');
  await F.runTransaction(db, async (tx) => {
    const b = await tx.get(F.doc(db, 'security', 'bootstrap'));
    if (b.exists()) throw new Error('Super Admin already set up');
    tx.set(F.doc(db, 'security', 'bootstrap'), { by: auth.currentUser?.uid || '', createdAt: F.serverTimestamp() });
  });
  await saveUserDoc(auth.currentUser.uid, { uid: auth.currentUser.uid, email: auth.currentUser.email || '', name, role: 'superadmin', memberId: '', patrolId: '', status: 'active', mustChangePassword: false, createdAt: new Date().toISOString(), note: '' });
}
// Create an Auth account from the admin session WITHOUT signing the admin out
// (uses a temporary secondary Firebase app instance).
export async function createAuthUser(email, password) {
  email = String(email).trim();
  if (mode === 'local') return demoUid(email);
  const fa = await import('https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js');
  const fau = await import('https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js');
  const tmpApp = fa.initializeApp(fa.getApp().options, 'gkui-create-user-' + Date.now());
  try {
    const tmpAuth = fau.getAuth(tmpApp);
    const cred = await fau.createUserWithEmailAndPassword(tmpAuth, email, password);
    await fau.signOut(tmpAuth);
    return cred.user.uid;
  } finally {
    try { await fa.deleteApp(tmpApp); } catch (e) { /* ignore */ }
  }
}
export async function changePassword(currentPw, newPw) {
  if (mode === 'local') return;
  const cred = A.EmailAuthProvider.credential(auth.currentUser.email, currentPw);
  await A.reauthenticateWithCredential(auth.currentUser, cred);
  await A.updatePassword(auth.currentUser, newPw);
}
// Attendance (participation records) — member reads only their own via where('uid')
export async function listAttendance() {
  if (mode === 'local') { const d = localGet(); return [...(d.attendance || [])]; }
  const snap = await F.getDocs(F.collection(db, 'attendance'));
  return snap.docs.map((x) => ({ id: x.id, ...x.data() }));
}
export async function attendanceFor(uid) {
  if (mode === 'local') { const d = localGet(); return (d.attendance || []).filter((x) => x.uid === uid); }
  const snap = await F.getDocs(F.query(F.collection(db, 'attendance'), F.where('uid', '==', uid)));
  return snap.docs.map((x) => ({ id: x.id, ...x.data() }));
}

// ---------- local storage helpers ----------
function localGet() {
  try {
    const s = localStorage.getItem(LS_KEY);
    if (s) {
      const d = JSON.parse(s);
      d.settings = mergeDefaults(SEED.settings, d.settings);
      if (!Array.isArray(d.lessons)) d.lessons = clone(SEED.lessons || []); // added in v4
      COLS.forEach((c) => (d[c] = d[c] || []));
      return d;
    }
  } catch (e) { /* ignore */ }
  return clone(SEED);
}
function localSet(d) {
  const data = { settings: d.settings };
  COLS.forEach((c) => (data[c] = d[c] || []));
  try { localStorage.setItem(LS_KEY, JSON.stringify(data)); }
  catch (e) { throw new Error('Browser storage is full (demo mode). Delete some photos or connect Firebase.'); }
}
export function resetLocal() { try { localStorage.removeItem(LS_KEY); } catch (e) {} }

// ---------- read ----------
export async function loadAll() {
  if (mode === 'local') {
    const d = localGet();
    COLS.forEach((c) => sortItems(d[c]));
    d._initialized = true;
    return d;
  }
  const sDoc = await F.getDoc(F.doc(db, 'settings', 'main'));
  if (!sDoc.exists()) {
    // Database not initialised yet → show the initial data (read-only)
    const d = clone(SEED);
    COLS.forEach((c) => sortItems(d[c]));
    d._initialized = false;
    return d;
  }
  const d = { settings: mergeDefaults(SEED.settings, sDoc.data()), _initialized: true };
  // v7: one unreadable collection (e.g. rules not yet re-deployed for a new
  // collection) must not break the whole website — it just shows as empty.
  const snaps = await Promise.all(COLS.map((c) => F.getDocs(F.collection(db, c)).catch((e) => { console.warn('Could not read', c, e?.code || e); return null; })));
  COLS.forEach((c, i) => {
    d[c] = snaps[i] ? sortItems(snaps[i].docs.map((x) => ({ id: x.id, ...x.data() }))) : [];
  });
  return d;
}

// ---------- write ----------
export async function saveSettings(settings) {
  if (mode === 'local') {
    const d = localGet(); d.settings = settings; localSet(d); return;
  }
  await F.setDoc(F.doc(db, 'settings', 'main'), strip(settings));
}

export async function add(col, obj) {
  const data = strip(obj);
  if (mode === 'local') {
    const d = localGet(); const id = newId();
    d[col].push({ id, ...data }); localSet(d); return id;
  }
  const r = await F.addDoc(F.collection(db, col), data);
  return r.id;
}

export async function update(col, id, obj) {
  const data = strip(obj);
  if (mode === 'local') {
    const d = localGet();
    const i = d[col].findIndex((x) => x.id === id);
    if (i >= 0) d[col][i] = { id, ...data }; else d[col].push({ id, ...data });
    localSet(d); return;
  }
  await F.setDoc(F.doc(db, col, id), data);
}

export async function remove(col, id) {
  if (mode === 'local') {
    const d = localGet(); d[col] = d[col].filter((x) => x.id !== id); localSet(d); return;
  }
  await F.deleteDoc(F.doc(db, col, id));
}

// Replace the entire database (used for first-time setup & backup restore)
export async function importAll(data) {
  const src = { settings: mergeDefaults(SEED.settings, data.settings || {}) };
  COLS.forEach((c) => (src[c] = (data[c] || []).map((x) => ({ ...x, id: x.id || newId() }))));
  if (mode === 'local') {
    localSet(src);
    for (const [id, f] of Object.entries(data.files || {})) await putFile(id, f);
    return;
  }
  await F.setDoc(F.doc(db, 'settings', 'main'), strip(src.settings));
  for (const [id, f] of Object.entries(data.files || {})) await F.setDoc(F.doc(db, 'files', id), f);
  for (const c of COLS) {
    const existing = await F.getDocs(F.collection(db, c));
    for (const d of existing.docs) await F.deleteDoc(d.ref);
    for (const item of src[c]) await F.setDoc(F.doc(db, c, item.id), strip(item));
  }
}

export function exportAll(d) {
  const out = { exportedAt: new Date().toISOString(), settings: d.settings };
  COLS.forEach((c) => (out[c] = d[c]));
  return out;
}

export { SEED };

// ---------- Inboxes: join applications & feedback ----------
// Public can submit; only admins can read (protects personal data).
const INBOX = {
  applications: { key: 'gkui_applications_v1', fields: { name: 100, cls: 100, roll: 100, guardian: 100, phone: 100, patrol: 100, message: 1000 } },
  feedback: { key: 'gkui_feedback_v1', fields: { name: 100, contact: 100, message: 1500 }, ints: ['rating'] },
  // public photo submissions — shown on the site only after admin approval
  gallerySubmissions: { key: 'gkui_gallery_subs_v1', fields: { name: 100, contact: 100, caption_bn: 500, caption_en: 500, category: 60, image: 949000 } }
};
const lsList = (k) => { try { return JSON.parse(localStorage.getItem(k) || '[]'); } catch (e) { return []; } };
const lsSave = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { throw new Error('Storage full'); } };

export async function submitInbox(kind, obj) {
  const cfg = INBOX[kind]; const data = {};
  for (const [k, max] of Object.entries(cfg.fields)) data[k] = String(obj[k] ?? '').trim().slice(0, max);
  (cfg.ints || []).forEach((k) => (data[k] = Math.max(0, Math.min(5, parseInt(obj[k], 10) || 0))));
  data.status = 'new';
  if (mode === 'local') { const l = lsList(cfg.key); l.unshift({ id: newId(), ...data, createdAt: new Date().toISOString() }); lsSave(cfg.key, l); return; }
  await F.addDoc(F.collection(db, kind), { ...data, createdAt: F.serverTimestamp() });
}
export async function listInbox(kind) {
  if (mode === 'local') return lsList(INBOX[kind].key);
  const snap = await F.getDocs(F.query(F.collection(db, kind), F.orderBy('createdAt', 'desc')));
  return snap.docs.map((d) => { const x = d.data(); return { id: d.id, ...x, createdAt: x.createdAt?.toDate ? x.createdAt.toDate().toISOString() : x.createdAt }; });
}
export async function setInboxStatus(kind, id, status) {
  if (mode === 'local') { const l = lsList(INBOX[kind].key); const a = l.find((x) => x.id === id); if (a) a.status = status; lsSave(INBOX[kind].key, l); return; }
  await F.updateDoc(F.doc(db, kind, id), { status });
}
export async function removeInbox(kind, id) {
  if (mode === 'local') { lsSave(INBOX[kind].key, lsList(INBOX[kind].key).filter((x) => x.id !== id)); return; }
  await F.deleteDoc(F.doc(db, kind, id));
}
// backwards-compatible names
export const submitApplication = (o) => submitInbox('applications', o);
export const listApplications = () => listInbox('applications');
export const setApplicationStatus = (id, s) => setInboxStatus('applications', id, s);
export const removeApplication = (id) => removeInbox('applications', id);

// ---------- Download Center files (stored in Firestore, free tier) ----------
// Files are kept in a separate "files" collection so pages load fast;
// a file is fetched only when someone clicks "Download".
const FILE_KEY = 'gkui_files_v1';
export async function saveFile(f) {
  const data = { data: f.data, name: f.name, type: f.type || '', size: f.size || 0 };
  if (mode === 'local') { const m = JSON.parse(localStorage.getItem(FILE_KEY) || '{}'); const id = newId(); m[id] = data; lsSave(FILE_KEY, m); return id; }
  const r = await F.addDoc(F.collection(db, 'files'), data); return r.id;
}
export async function getFile(id) {
  if (mode === 'local') { const m = JSON.parse(localStorage.getItem(FILE_KEY) || '{}'); return m[id] || null; }
  const s = await F.getDoc(F.doc(db, 'files', id)); return s.exists() ? s.data() : null;
}
export async function removeFile(id) {
  if (!id) return;
  if (mode === 'local') { const m = JSON.parse(localStorage.getItem(FILE_KEY) || '{}'); delete m[id]; lsSave(FILE_KEY, m); return; }
  await F.deleteDoc(F.doc(db, 'files', id));
}
export async function putFile(id, data) {
  if (mode === 'local') { const m = JSON.parse(localStorage.getItem(FILE_KEY) || '{}'); m[id] = data; lsSave(FILE_KEY, m); return; }
  await F.setDoc(F.doc(db, 'files', id), data);
}
