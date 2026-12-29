# GKUI Scout Unit Website
**Govt. Kotalipara Union Institution Pilot Scout Group** · *Unity and Service / ঐক্য ও সেবা*

This is a free, bilingual (Bangla/English) scouting website with an Admin Panel.
- **Hosting:** GitHub Pages (free)
- **Backend:** Firebase Authentication and Cloud Firestore (free Spark plan)
- **Photos:** Compressed in the browser and saved in Firestore. You do not need Firebase Storage, which requires a paid plan.

---

## 📁 Files
```
index.html          → Public website (all 11 pages)
admin.html          → Admin Panel
css/style.css       → Design (green, red and white theme)
js/app.js           → Public website logic
js/admin.js         → Admin Panel logic
js/data.js          → Database layer (Firebase or demo mode)
js/i18n.js          → Bangla/English text and helpers
js/seed.js          → Initial data (from the school)
js/firebase-config.js → ⚠️ Put your Firebase keys here
firestore.rules     → Database security rules
assets/logo.png     → ⚠️ Put the unit logo here
```

## 🖼️ Logo
Save the logo as **`assets/logo.png`**. The site uses it automatically.
You can also upload a logo in **Admin Panel → Website**. A logo uploaded there takes priority over `assets/logo.png`.

---

## 🟡 Demo mode
While `js/firebase-config.js` is empty, the site runs in **demo mode**:
- Any email and password will open the Admin Panel.
- Changes are saved only in your own browser.

To make the site live for everyone, follow the steps below.

---

## 🔥 Step 1: Set up Firebase (free)
1. Open https://console.firebase.google.com → **Add project** → name it, for example `gkui-scout`. Google Analytics is optional.
2. **Build → Authentication → Get started → Sign-in method → Email/Password → Enable.**
3. **Authentication → Users → Add user.** Enter the admin email and a strong password.
   Then copy the **User UID**.
4. **Build → Firestore Database → Create database.** Choose the *production mode* location `asia-south1` (Mumbai), which is the closest.
5. **Firestore → Start collection** → Collection ID: `admins` → Document ID: *paste the User UID* → add any field, for example `name` = `Admin` → Save.
   (Repeat this for each additional admin.)
6. **Firestore → Rules** → delete everything, paste the contents of `firestore.rules` → **Publish**.
7. **Project settings (⚙️) → Your apps → Web (</>)** → register the app → copy the `firebaseConfig` values into **`js/firebase-config.js`**.

## 🌐 Step 2: Publish on GitHub Pages (free)
1. Create a GitHub account → **New repository**, for example `gkui-scout`. Set it to **Public**.
2. **Add file → Upload files** → upload all files and folders from this project → Commit.
3. **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `(root)` → Save.**
4. A few minutes later the site will be live at `https://<username>.github.io/gkui-scout/`.
5. In Firebase, go to **Authentication → Settings → Authorized domains → Add domain** → `<username>.github.io`.

## 🚀 Step 3: First login
1. Open `https://<username>.github.io/gkui-scout/admin.html`.
2. Log in with the admin email and password.
3. Click **"Upload initial data"** (one time only). This adds the school, unit, team, 4 patrols and patrol leaders.
4. After that, you edit everything from the Admin Panel.

---

## ✨ Features
- **Public website:** all 11 menu pages, plus a **Join Us** page. The site has:
  - Bangla/English switch
  - Animated statistics (32 members, 4 patrols)
  - Patrol cards and member cards
  - Scout Promise, Scout Law and motto
  - Badge journey
  - Scouting skills
  - Notice ticker
  - Photo gallery with lightbox
  - Back-to-top button
- **Admin Panel:**
  - Login
  - Website, school, scout unit and contact information
  - Promise, Law, badges and skills
  - Team, patrols and patrol leaders, members
  - Notices, activities, achievements, photo upload
  - **Join applications** (change status, export to CSV)
  - Backup and restore

## 🔐 Security
- Anyone can **read** the public content. Only users whose UID is in the `admins` collection can **write**.
- The `admins` list cannot be changed from the website, only from the Firebase Console.
- It is normal for the Firebase `apiKey` to be visible in the code. Security comes from the rules above.
- Join applications: anyone can **submit** one, but only admins can **view** them, so phone numbers stay safe.
- Do not publish students' phone numbers or other private information.

## ℹ️ Information not yet provided (left blank as requested)
Unit establishment year, registration number, committee, history, activities, achievements, Facebook page, email.
Add these from the Admin Panel. The **Dashboard** shows a list of what is still missing.

---

## ✨ নতুন ফিচার (v3) / New features

| ফিচার | কোথায় | অ্যাডমিন থেকে নিয়ন্ত্রণ |
|---|---|---|
| 📥 ডাউনলোড সেন্টার | `#downloads` | Admin → ডাউনলোড সেন্টার (ফাইল ≤ ৭০০ KB, অথবা Google Drive লিংক) |
| 🔍 সার্চ বার | হেডারের 🔍 বাটন (কিবোর্ডে `/`) | স্বয়ংক্রিয় — সদস্য, উপদল, নোটিশ, কার্যক্রম, ডাউনলোড খোঁজে |
| 🖼️ গ্যালারি ক্যাটাগরি ফিল্টার | `#gallery` | প্রতিটি ছবিতে “ক্যাটাগরি” লিখুন |
| 🌙 ডার্ক মোড | হেডারের 🌙/☀️ বাটন | ভিজিটরের পছন্দ ব্রাউজারে মনে রাখে |
| 👑 মাসের সেরা স্কাউট ও ⭐ ফিচার্ড স্কাউট | হোমপেজ | Admin → স্কাউট স্পটলাইট |
| 📊 ইন্টারঅ্যাকটিভ পরিসংখ্যান | হোমপেজ | স্বয়ংক্রিয় (বারে ক্লিক করলে সেই উপদলের সদস্য) |
| 💬 মতামত (Feedback) | `#feedback` | Admin → মতামত (শুধু অ্যাডমিন দেখতে পারেন); চালু/বন্ধ: প্রতিজ্ঞা ও আইন ট্যাব |
| 🌐 সোশ্যাল মিডিয়া | ফুটার ও যোগাযোগ পেজ | Admin → যোগাযোগ (Facebook, YouTube, Instagram, WhatsApp, X) — খালি থাকলে দেখাবে না |
| ⏳ লোডিং অ্যানিমেশন | সাইট খোলার সময় | — |
| 🚫 কাস্টম 404 পেজ | `404.html` + `#notfound` | — |
| 🔒 গোপনীয়তা ও নিরাপত্তা | `#privacy` | Admin → গোপনীয়তা নীতি; অ্যাডমিন ৩০ মিনিট নিষ্ক্রিয় থাকলে অটো-লগআউট |

> ⚠️ নতুন ফিচারের জন্য `firestore.rules` আবার **Publish** করতে হবে (honors, downloads, files, feedback নিয়ম যোগ হয়েছে)।
> সবকিছু ফ্রি — Firebase Spark প্ল্যান যথেষ্ট, Storage/Blaze লাগবে না।

## 📘 স্কাউটিং শিখুন / Learn Scouting (v4)
- ১০টি বিষয় — `js/lessons-seed.js` (তথ্যসূত্র: scouts.gov.bd, বাংলাপিডিয়া, scout.org, Britannica, Wikipedia)।
- ওয়েবসাইট: হোমপেজে ফিচার্ড সেকশন, `#learn` পেজ, প্রতিটি বিষয়ের আলাদা পেজ (`#learn?t=l01`), পড়ার অগ্রগতি, সার্চে অন্তর্ভুক্ত।
- অ্যাডমিন → কনটেন্ট → 📘 স্কাউটিং শিখুন: বিষয় যোগ/এডিট/ডিলিট। Firebase-এ আগে থেকে ডাটা থাকলে “♻️ ডিফল্ট বিষয়গুলো ফিরিয়ে আনুন” চাপুন।
- নতুন Firestore রুল (`lessons`) যোগ হয়েছে — Firebase Console-এ `firestore.rules` আবার Publish করুন।

## ✨ v5 — Glass UI
- গ্লাস (frosted) প্যানেল, অ্যানিমেটেড ব্যাকগ্রাউন্ড, পেজ ট্রানজিশন।
- সব ইমোজির জায়গায় SVG আইকন (`js/icons.js`)। অ্যাডমিনে ইমোজি লিখলে (যেমন 🐦 ⭐ 🏕️) ওয়েবসাইটে মানানসই আইকন দেখায়।
- ব্যাক বাটন (হেডারে ও পেজের উপরে), মোবাইলে নিচে অ্যাপের মতো নেভিগেশন বার, মেনুতে “আরও” ড্রপডাউন, স্ক্রল প্রগ্রেস বার।

## ✨ v6 — বিস্তারিত তথ্য পাতা ও গ্যালারিতে ছবি জমা / Detail pages & public photo submissions
- **হোমপেজের সবকিছু ক্লিকযোগ্য:** পরিসংখ্যান (সদস্য, উপদল, লিডার, প্রতিষ্ঠাকাল), বিদ্যালয় ও ইউনিট তথ্য, মূলমন্ত্র, উপদল কার্ড (পাখির বিস্তারিত), স্কাউট স্পটলাইট, “স্কাউটিংয়ে যা শেখা হয়”-এর ৮টি দক্ষতা, নোটিশ, কার্যক্রম ও অর্জন — প্রতিটি `#info?k=…` পাতায় বিস্তারিত তথ্য ও তথ্যসূত্রসহ খোলে।
- বিল্ট-ইন লেখা: `js/info-seed.js` (ইউনিট/বিদ্যালয়/পাখি) ও `js/skills-seed.js` (৮টি দক্ষতা)। অ্যাডমিন → **ℹ️ বিস্তারিত তথ্য** থেকে এডিট/লুকানো/নতুন পাতা যোগ করা যায়।
- **ছবি জমা দিন (`#photo`):** যে কেউ বর্ণনাসহ ছবি পাঠাতে পারে → `gallerySubmissions` কালেকশনে যায় (শুধু অ্যাডমিন পড়তে পারে) → অ্যাডমিন → **📸 গ্যালারি জমা** থেকে ✅ অনুমোদন দিলে ছবিটি গ্যালারিতে প্রকাশ হয়, ❌ বাতিল করলে মুছে যায়।
- Firestore rules updated: `info` (public read, admin write) and `gallerySubmissions` (public create with strict validation, admin read/delete). **Re-publish `firestore.rules` in the Firebase console after updating.**
- Admin → 📜 Scouting Content → toggle “Accept public photo submissions”.


## v7.3 — Admin Liquid Glass UI
অ্যাডমিন প্যানেল (admin.html) এখন GKUI-নিজস্ব **Liquid Glass Control Center** ডিজাইনে:
- গাঢ় ফরেস্ট-গ্রিন গ্র্যাডিয়েন্ট ব্যাকগ্রাউন্ড, স্বচ্ছ ব্লার করা গ্লাস প্যানেল, হালকা লাল অ্যাকসেন্ট
- গ্লাস সাইডবার (active-state হাইলাইট), sticky glass header + অ্যাভাটার চিপ, ভাসমান পরিসংখ্যান কার্ড (আইকনসহ)
- গ্লাস মোডাল, টোস্ট, টেবিল, ফর্ম — সব একই ভাষায়; `color-scheme: dark`-এ নেটিভ ইনপুটও ডার্ক
- মোবাইল: ২-কলাম স্ট্যাট গ্রিড, স্লাইড-ইন সাইডবার, ৩৬০px-এ overflow শূন্য
- `prefers-reduced-motion` সাপোর্ট; পাবলিক সাইটের ডিজাইন অপরিবর্তিত (সব স্টাইল `body.adm-body` স্কোপে)
- Firebase auth/Firestore, সিকিউরিটি রুলস ও সব অ্যাডমিন ফিচার অপরিবর্তিত

### গুরুত্বপূর্ণ: ফাইল কীভাবে খুলবেন
- **`preview.html`** — ডাবল-ক্লিক করে খুললেও পুরো সাইট চলে (সিঙ্গেল-ফাইল অফলাইন বিল্ড; প্রতি রিলিজে অটো-জেনারেট হয়)।
- **`admin-preview.html`** — অ্যাডমিন প্যানেলের একই ধরনের সিঙ্গেল-ফাইল অফলাইন বিল্ড (ডেমো মোডে চলে)।
- **`index.html` / `admin.html`** ডাবল-ক্লিক করে খুললে ব্রাউজারের CORS নিয়মের কারণে ES module চলবে না — পেজে একটি ব্যাখ্যামূলক মেসেজ দেখাবে। আসল ডিপ্লয়মেন্ট: পুরো ফোল্ডারটি GitHub Pages-এ আপলোড করুন, অথবা লোকালি `python3 -m http.server` চালান।

---

## v8 — সদস্য অ্যাকাউন্ট সিস্টেম ও রোল / Member Accounts & Roles

### 🧭 তিনটি রোল / Three roles

| রোল | ক্ষমতা |
|---|---|
| 🏆 **Super Admin** (RATUL ADHIKARY) | সবকিছু — অ্যাকাউন্ট তৈরি/অনুমোদন/নিষ্ক্রিয়/মুছে ফেলা, রোল নির্ধারণ, সাইট-ব্যাপী সেটিংস (site/school/unit/contact/privacy), ব্যাকআপ, Firebase ব্যবস্থাপনা |
| 🛡️ **Admin / লিডার** (ইউনিট লিডার) | নোটিশ, কার্যক্রম, অর্জন, গ্যালারি, ডাউনলোড, সদস্য তালিকা, উপদল, অংশগ্রহণ রেকর্ড। সেটিংস/ইউজার/ব্যাকআপ **নেই**। নিজের রোল বাড়াতে পারে না |
| 👤 **Member** (স্কাউট) | শুধু নিজের পোর্টাল (`portal.html`): প্রোফাইল, নোটিশ, কার্যক্রম, নিজের অংশগ্রহণ, অগ্রগতি, পাসওয়ার্ড/ছবি পরিবর্তন |

### 🔑 প্রথমবারের সুপার অ্যাডমিন সেটআপ / First-time Super Admin setup

1. `js/firebase-config.js` খুলে `SUPER_ADMIN_SETUP_CODE` বদলে নিজের গোপন কোড দিন (ডিফল্ট `GKUI-ZC1977`)।
2. Firestore **security rules** ডিপ্লয় করুন: Firebase Console → Firestore → Rules → `firestore.rules` ফাইলের সব লেখা পেস্ট → Publish।
3. `admin.html` খুলে (Firebase মোডে) লগইন করুন — যদি কোনো সুপার অ্যাডমিন না থাকে, একবারের জন্য **সুপার অ্যাডমিন সেটআপ** স্ক্রিন আসবে: নাম + সেটআপ কোড দিন।
4. এরপর সেই স্ক্রিন আর কখনো আসবে না (`security/bootstrap` মার্কার + rules-এ create-only)। নিরাপত্তা ক্লায়েন্ট কোডে নয় — Firestore rules দ্বারা নিশ্চিত।

### 🪪 অ্যাকাউন্ট তৈরি / Creating accounts

- সুপার অ্যাডমিন → অ্যাডমিন প্যানেল → **🪪 সদস্য অ্যাকাউন্ট / Users** ট্যাব → নাম, ইমেইল, সাময়িক পাসওয়ার্ড (🎲 দিয়ে অটো-জেনারেট), রোল, উপদল দিন → Create।
- সাময়িক পাসওয়ার্ড **তৈরির সময় একবার** দেখানো হয় — কপি করে সদস্যকে দিন। কোথাও সংরক্ষিত হয় না।
- সদস্য প্রথম লগইনে নিজের পাসওয়ার্ড সেট করতে বাধ্য হবে (`mustChangePassword`)।
- পাসওয়ার্ড ভুলে গেলে: ট্যাবে 🔑 বাটন (Firebase reset email)।

### 🔒 নিরাপত্তা / Security (firestore.rules)

- `users/{uid}`: নিজের ডক পড়া যাবে; তৈরি/এডিট/মুছে ফেলা শুধু Super Admin। রোল/স্ট্যাটাস কখনোই সদস্য নিজে বদলাতে পারবে না।
- `attendance`: লিখতে পারে শুধু স্টাফ; সদস্য শুধু `uid == নিজের` রেকর্ড পড়তে পারবে।
- `security/bootstrap`: create-only (একবারই তৈরি হয়), update/delete সবসময় `false`।
- পুরোনো `admins/{uid}` ডকুমেন্টগুলো এখনো কাজ করে (legacy admin)।

### 🌐 সদস্য পোর্টাল / Member portal

- ওয়েবসাইটের ফুটারে **⚜️ স্কাউট লগইন** লিংক → `portal.html`।
- ড্যাশবোর্ড: স্বাগতম, প্রোফাইল, উপদল, নোটিশ, আসন্ন কার্যক্রম, অংশগ্রহণ, অগ্রগতি, লার্নিং হাব শর্টকাট।
- লিডাররা পোর্টালেই **উপস্থিতি নেওয়া (Mark attendance)** ট্যাব পান।
- মোবাইল ৩৬০–৪৩০px পরীক্ষিত; ফরেস্ট-গ্রিন প্রিমিয়াম থিম; ডার্ক মোড সমর্থিত।
- সিঙ্গেল-ফাইল প্রিভিউ: `portal-preview.html` / `GKUI-Scout-Portal-Preview-v3.html`।

### 🧪 পরীক্ষা / Verification (v8)

৫৮/৫৮ Playwright টেস্ট পাস — রুট রিগ্রেশন (২৫ রুট), ডেমো লগইন, অ্যাকাউন্ট তৈরি→pending→approve, রোল গেটিং (leader-এর জন্য Users/Settings/Backup লুকানো), attendance mark→member দেখা, 360/430px ওভারফ্লো নেই, file:// প্রিভিউ, কনসোল এরর ০, es2017 আউটপুট।
