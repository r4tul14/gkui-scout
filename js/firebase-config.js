// ============================================================
//  FIREBASE CONFIGURATION
//  ফায়ারবেস কনফিগারেশন
// ------------------------------------------------------------
//  1. Go to https://console.firebase.google.com → create a project
//  2. Project settings → "Your apps" → Add Web app (</>)
//  3. Copy the firebaseConfig values and paste them below.
//
//  While apiKey is empty, the website runs in DEMO MODE:
//  data is saved only in the current browser (localStorage).
// ============================================================

// One-time Super Admin setup code — CHANGE THIS before going live.
// It is only needed once, when the FIRST Super Admin account is claimed at admin.html.
// After that, Firestore security rules enforce everything and this code is irrelevant.
export const SUPER_ADMIN_SETUP_CODE = 'GKUI-ZC1977';

export const firebaseConfig = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
