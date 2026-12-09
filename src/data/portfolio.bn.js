// ============================================================
//  Bangla version of the portfolio (/bn, /bn/about, /bn/projects ...).
//  The design is exactly the same as English; only these texts change.
//  Links, logos, photos and project addresses come from portfolio.js,
//  so a new link or project only needs to be added there.
//  Wrap words in **double stars** to make them bold.
// ============================================================
import * as en from "./portfolio";

export const site = {
  ...en.site,
  shortName: "মোঃ জাকারিয়া",
  title: "ফুল স্ট্যাক ও মোবাইল অ্যাপ ডেভেলপার",
  description:
    "মোঃ জাকারিয়া মাহমুদ (MD. Jakaria Mahmud) ঢাকার মেরিনার্স গ্রুপের একজন ফুল স্ট্যাক ও ফ্লাটার ডেভেলপার। গুগল প্লে-তে তার ৩টি অ্যাপ আছে; তিনি Next.js, Flutter, ASP.NET Core ও Laravel দিয়ে ওয়েব ও মোবাইল অ্যাপ তৈরি করেন।",
  tagline:
    "আমি Next.js, Flutter, ASP.NET Core ও Laravel দিয়ে ওয়েব ও মোবাইল অ্যাপ্লিকেশন তৈরি করি, আর গুগল প্লে-তে আমার তিনটি অ্যাপ লাইভ আছে।",
  location: "ঢাকা, বাংলাদেশ",
};

export const about = [
  "আমি **মোঃ জাকারিয়া মাহমুদ**, ঢাকার একজন সফটওয়্যার ও ওয়েব ডেভেলপার। আমি আইডিয়াকে এমন প্রোডাক্টে রূপ দিই, যা মানুষ সত্যিই ব্যবহার করে।",
  "**মেরিনার্স গ্রুপে** আমি **Next.js ও TypeScript** দিয়ে কোম্পানির ERP সিস্টেমের **সেলস ও প্রোডাকশন মডিউল** তৈরি করি, আর **Flutter** দিয়ে **বিনিয়োগ ক্লাব** ইনভেস্টমেন্ট অ্যাপ তৈরি করছি।",
  "**গুগল প্লে-তে আমার তিনটি অ্যাপ লাইভ আছে**: একটি ফিনটেক ইনভেস্টমেন্ট অ্যাপ, একটি কমিউনিটি ব্লাড ডোনার অ্যাপ এবং একটি ইসলামিক লাইফস্টাইল অ্যাপ। কাজের বাইরে আমি **ASP.NET Core, Laravel ও React** দিয়েও তৈরি করি।",
  "আমি Wiley-র **Applied AI Letters** জার্নালে প্রকাশিত একটি **পিয়ার-রিভিউড AI গবেষণাপত্রের** সহ-লেখক। পরিষ্কার, সহজে রক্ষণাবেক্ষণযোগ্য কোড আর নির্ভরযোগ্য প্রোডাক্ট তৈরি করাই আমার লক্ষ্য।",
];

// same order as quickFacts in portfolio.js
const quickFactTexts = [
  { label: "কর্মরত", value: "মেরিনার্স গ্রুপ", detail: "জুনিয়র সফটওয়্যার ও ওয়েব ডেভেলপার" },
  { label: "শিক্ষা", value: "সিএসই-তে বি.এসসি.", detail: "আহ্‌ছানউল্লা বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয়" },
  { label: "প্রকাশিত", value: "গুগল প্লে-তে ৩টি অ্যাপ", detail: "Flutter · Android" },
  { label: "গবেষণা", value: "Applied AI Letters", detail: "Wiley · ২০২৬" },
  { label: "অবস্থান", value: "ঢাকা, বাংলাদেশ", detail: "GMT+6" },
];
export const quickFacts = en.quickFacts.map((fact, i) => ({ ...fact, ...quickFactTexts[i] }));

// same order as experience in portfolio.js
const experienceTexts = [
  {
    role: "জুনিয়র সফটওয়্যার ও ওয়েব ডেভেলপার",
    company: "মেরিনার্স গ্রুপ",
    department: "আইটি বিভাগ",
    location: "ঢাকা, বাংলাদেশ",
    employmentType: "পূর্ণকালীন",
    period: "অক্টোবর ২০২৬ – বর্তমান",
    summary: "কোম্পানির ERP সিস্টেম ও বিনিয়োগ ক্লাব ইনভেস্টমেন্ট অ্যাপের ফুল-স্ট্যাক ডেভেলপমেন্ট।",
    highlights: [
      "Next.js, React ও TypeScript দিয়ে কোম্পানির ERP-এর সেলস ও প্রোডাকশন মডিউল তৈরি করছি",
      "Neon-এ Prisma ORM দিয়ে PostgreSQL ডেটাবেস ডিজাইন, আর JWT অথেনটিকেশন ও Zod ভ্যালিডেশন দিয়ে API সুরক্ষিত করা",
      "Nginx ও PM2 দিয়ে VPS-এ ERP ডিপ্লয় ও পরিচালনা, ফাইল ও ছবি রাখার জন্য Cloudinary",
      "Flutter দিয়ে কোম্পানির ক্রস-প্ল্যাটফর্ম ইনভেস্টমেন্ট অ্যাপ বিনিয়োগ ক্লাব তৈরি করছি",
    ],
  },
];
export const experience = en.experience.map((job, i) => ({ ...job, ...experienceTexts[i] }));

const skillCategories = {
  Languages: "প্রোগ্রামিং ভাষা",
  Mobile: "মোবাইল",
  Backend: "ব্যাকএন্ড",
  Frontend: "ফ্রন্টএন্ড",
  "Databases & Cloud": "ডেটাবেস ও ক্লাউড",
  "DevOps & Tools": "ডেভঅপস ও টুলস",
};
export const skills = en.skills.map((group) => ({
  ...group,
  category: skillCategories[group.icon] ?? group.category,
}));

// project slug → Bangla texts. Project names stay as they are on Google Play / GitHub.
const projectTexts = {
  "biniyog-club": {
    type: "ফিনটেক",
    builtAt: "মেরিনার্স গ্রুপে",
    description:
      "ব্যক্তিগত ও গ্রুপ ইনভেস্টমেন্ট, শেয়ার কেনা এবং রিয়েল-টাইম প্রফিট ট্র্যাকিংয়ের জন্য একটি ক্রস-প্ল্যাটফর্ম ইনভেস্টমেন্ট ও পোর্টফোলিও ম্যানেজমেন্ট অ্যাপ।",
    highlights: [
      "মেম্বারশিপ টিয়ার, স্বয়ংক্রিয় কিস্তির সময়সূচি ও প্রফিট ট্র্যাকিংসহ ইনভেস্টর ড্যাশবোর্ড",
      "OTP ভেরিফিকেশন, বায়োমেট্রিক অ্যাপ লক এবং PostgreSQL-এর সাথে এনক্রিপ্টেড ক্লাউড সিঙ্ক",
      "Firebase Cloud Messaging দিয়ে পুশ নোটিফিকেশন এবং Cloudinary-তে KYC ডকুমেন্ট আপলোড",
      "স্বয়ংক্রিয়ভাবে তৈরি PDF স্টেটমেন্ট ও আর্থিক রিপোর্ট",
    ],
  },
  "conscious-student-society-app": {
    type: "কমিউনিটি",
    description:
      "একটি কমিউনিটি ও সমাজকল্যাণমূলক অ্যাপ, যা সদস্যদের অংশগ্রহণ আর সংগঠনের দৈনন্দিন কাজকে ডিজিটাল করে।",
    highlights: [
      "ম্যাপভিত্তিক ডোনার খোঁজা, কাছের ডোনার ফিল্টার ও রক্তের অনুরোধসহ জরুরি ব্লাড ডোনার নেটওয়ার্ক",
      "Gemini চালিত AI অ্যাসিস্ট্যান্ট, সাথে সোশ্যাল ফিড, পেমেন্টসহ ইভেন্ট রেজিস্ট্রেশন ও নোটিশ বোর্ড",
      "মাল্টি-ফ্যাক্টর অথেনটিকেশন, বায়োমেট্রিক লগইন ও রোলভিত্তিক অ্যাডমিন ড্যাশবোর্ড",
      "স্বয়ংক্রিয় ইভেন্ট নোটিফিকেশনের জন্য Supabase Edge Functions",
    ],
  },
  "rojar-alo": {
    type: "লাইফস্টাইল",
    description:
      "সঠিক নামাজের সময়, কিবলা কম্পাস ও দৈনন্দিন আধ্যাত্মিক টুলসহ একটি ইসলামিক লাইফস্টাইল ও রমজান সহায়ক অ্যাপ।",
    highlights: [
      "প্রেয়ার টাইমস API থেকে রিয়েল-টাইম নামাজের সময়সূচি",
      "ফোনের ওরিয়েন্টেশন সেন্সর ব্যবহার করে কিবলা কম্পাস",
      "ট্যাপ সাউন্ডসহ ডিজিটাল জিকির ও তাসবিহ কাউন্টার",
      "অফলাইন রমজান ও ইসলামিক গাইড, কাস্টম অনবোর্ডিং ও স্প্ল্যাশ অ্যানিমেশন",
    ],
  },
  navigator: {
    type: "পরিবহন",
    description:
      "বাস রুটের তথ্য ডিজিটাল করা একটি ক্রস-প্ল্যাটফর্ম মোবাইল অ্যাপ, যাতে যাত্রীরা যেকোনো দুই স্টপের মধ্যে বাস খুঁজে পান।",
    highlights: [
      "দুটি রোল: বাস অপারেটররা রুট ও ভাড়া প্রকাশ করেন, যাত্রীরা খোঁজেন ও সিট বাছাই করেন",
      "শুরু থেকে গন্তব্য পর্যন্ত সার্চ, ফলাফল ইন্টারঅ্যাক্টিভ কার্ডে দেখানো হয়",
      "Firebase দিয়ে নিরাপদ সাইন-ইন ও রিয়েল-টাইম ডেটা",
    ],
  },
  thesisnest: {
    type: "একাডেমিক প্ল্যাটফর্ম",
    description:
      "একটি ফুল-স্ট্যাক থিসিস ও গবেষণা ব্যবস্থাপনা প্ল্যাটফর্ম, যা প্রপোজাল জমা ও সুপারভাইজার নির্ধারণ থেকে রিভিউ ও অনুমোদন পর্যন্ত বিশ্ববিদ্যালয়ের পুরো থিসিস প্রক্রিয়া পরিচালনা করে।",
    highlights: [
      "PDF ও ডকুমেন্ট ফাইল থেকে টেক্সট বের করে প্লেজিয়ারিজম ও সাদৃশ্য যাচাই, এবং বিস্তারিত অরিজিনালিটি রিপোর্ট",
      "SignalR দিয়ে রিয়েল-টাইম চ্যাট ও ভার্চুয়াল ভিডিও পরামর্শ রুম",
      "ব্যাকগ্রাউন্ড মেসেজ কিউতে প্রসেস করা OpenAI ও Groq-এর AI সহায়তা",
      "শিক্ষার্থী, সুপারভাইজার ও অ্যাডমিনের জন্য রোলভিত্তিক ড্যাশবোর্ড, Google ও LinkedIn সাইন-ইন এবং OTP দিয়ে পাসওয়ার্ড পুনরুদ্ধার",
    ],
  },
  "conscious-student-society-web": {
    type: "কমিউনিটি",
    description:
      "একটি ছাত্র সমাজকল্যাণ সংগঠনের ফুল-স্ট্যাক ওয়েব পোর্টাল, যেখানে নোটিশ, ইভেন্ট, উপদেষ্টা, কমিটি ও জনসংযোগ পরিচালনা করা হয়।",
    highlights: [
      "ASP.NET Core Identity দিয়ে অ্যাডমিন, সদস্য ও সাধারণ ব্যবহারকারীর জন্য রোলভিত্তিক অ্যাক্সেস",
      "সাইটের প্রতিটি অংশ পরিচালনার জন্য ভ্যালিডেটেড ফর্মসহ অ্যাডমিন প্যানেল",
      "পেজিনেশন, \"আমাদের গল্প\" টাইমলাইন ও ভিডিও গ্যালারিসহ মোবাইল-ফার্স্ট ডিজাইন",
    ],
  },
  bookstore: {
    type: "ই-কমার্স",
    description: "লাইভ প্রোডাক্ট ক্যাটালগ, শপিং কার্ট, উইশলিস্ট ও চেকআউটসহ একটি ই-কমার্স বইয়ের দোকান।",
    highlights: [
      "Livewire দিয়ে পেজ রিলোড ছাড়াই রিয়েল-টাইম সার্চ ও ক্যাটাগরি ব্রাউজিং",
      "স্থায়ী কার্ট, উইশলিস্ট ও চেকআউট প্রক্রিয়া",
      "মিডলওয়্যার দিয়ে সুরক্ষিত আলাদা অ্যাডমিন ও কাস্টমার ড্যাশবোর্ড",
      "লগইন, রেজিস্ট্রেশন ও ইমেইল ভেরিফিকেশন",
    ],
  },
  quickbites: {
    type: "ফুড অর্ডারিং",
    description: "মেনু ব্রাউজিং, ক্যাটাগরি ফিল্টার ও কার্টসহ একটি রেসপনসিভ ফুড অর্ডারিং ফ্রন্টএন্ড।",
    highlights: [
      "React Context API দিয়ে গ্লোবাল কার্ট স্টেট",
      "সহজে রক্ষণাবেক্ষণের জন্য পুনর্ব্যবহারযোগ্য কম্পোনেন্ট আর্কিটেকচার",
      "হোম, কার্ট ও প্লেস অর্ডার পেজের জন্য ক্লায়েন্ট-সাইড রাউটিং",
    ],
  },
};
export const projects = en.projects.map((project) => ({ ...project, ...projectTexts[project.slug] }));

// The paper's title, authors and journal stay in English, as they are published.
export const publications = en.publications.map((paper) => ({
  ...paper,
  date: "অক্টোবর ২০২৬",
  status: "পিয়ার-রিভিউড জার্নাল আর্টিকেল",
  summary:
    "ফলের মান যাচাইয়ের একটি সমন্বিত AI পদ্ধতি: প্রথমে YOLOv11 ছবিতে ফল আছে কিনা যাচাই করে, ডিপ লার্নিং ক্লাসিফায়ার পাকা অবস্থা ও মান নির্ধারণ করে, আর Segment Anything Model পিক্সেল পর্যায়ে নষ্ট হতে পারে এমন অংশ চিহ্নিত করে।",
}));

// same order as education in portfolio.js
const educationTexts = [
  { degree: "কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং-এ বি.এসসি.", school: "আহ্‌ছানউল্লা বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় (AUST)", period: "২০২২ – ২০২৬", detail: "" },
  { degree: "উচ্চ মাধ্যমিক সার্টিফিকেট (বিজ্ঞান)", school: "হামদর্দ পাবলিক কলেজ, ঢাকা", period: "২০১৯ – ২০২১", detail: "জিপিএ ৫.০০" },
  { degree: "মাধ্যমিক স্কুল সার্টিফিকেট (বিজ্ঞান)", school: "শম্ভুদিয়া এম এল উচ্চ বিদ্যালয়, রাজশাহী", period: "২০১৭ – ২০১৮", detail: "জিপিএ ৫.০০" },
];
export const education = en.education.map((item, i) => ({ ...item, ...educationTexts[i] }));

// path → Bangla navbar label, Google title and description (same pages as English)
const pageTexts = {
  "/about": {
    label: "পরিচিতি",
    title: "আমার সম্পর্কে – ঢাকার ফুল স্ট্যাক ও ফ্লাটার ডেভেলপার",
    description:
      "মোঃ জাকারিয়া মাহমুদ সম্পর্কে: মেরিনার্স গ্রুপ, ঢাকার একজন ফুল স্ট্যাক ও ফ্লাটার ডেভেলপার; গুগল প্লে-তে ৩টি অ্যাপ এবং একটি পিয়ার-রিভিউড AI গবেষণাপত্রের সহ-লেখক।",
  },
  "/experience": {
    label: "অভিজ্ঞতা",
    title: "কাজের অভিজ্ঞতা – মেরিনার্স গ্রুপের সফটওয়্যার ও ওয়েব ডেভেলপার",
    description:
      "মোঃ জাকারিয়া মাহমুদের কাজের অভিজ্ঞতা: Next.js, TypeScript ও PostgreSQL দিয়ে মেরিনার্স গ্রুপের ERP এবং Flutter দিয়ে বিনিয়োগ ক্লাব অ্যাপ তৈরি।",
  },
  "/skills": {
    label: "দক্ষতা",
    title: "দক্ষতা – Next.js, Flutter, ASP.NET Core, Laravel ও আরও",
    description:
      "মোঃ জাকারিয়া মাহমুদ যেসব প্রযুক্তি নিয়ে কাজ করেন: TypeScript, Dart, C#, PHP, Next.js, React, Flutter, ASP.NET Core, Laravel, PostgreSQL, Firebase ও Supabase।",
  },
  "/projects": {
    label: "প্রজেক্ট",
    title: "প্রজেক্ট – মোবাইল অ্যাপ ও ওয়েব অ্যাপ্লিকেশন",
    description:
      "মোঃ জাকারিয়া মাহমুদের প্রজেক্ট: গুগল প্লে-তে থাকা Flutter অ্যাপ (বিনিয়োগ ক্লাব, কনশাস স্টুডেন্ট সোসাইটি, রোজার আলো) এবং ASP.NET Core, Laravel ও React দিয়ে তৈরি ওয়েব অ্যাপ।",
  },
  "/research": {
    label: "গবেষণা",
    title: "গবেষণা ও প্রকাশনা – Applied AI Letters (Wiley)",
    description:
      "মোঃ জাকারিয়া মাহমুদের গবেষণা: YOLOv11, ভিশন ট্রান্সফরমার ও SAM দিয়ে ফলের মান যাচাই নিয়ে Applied AI Letters (Wiley, ২০২৬)-এ প্রকাশিত পিয়ার-রিভিউড গবেষণাপত্রের সহ-লেখক।",
  },
  "/education": {
    label: "শিক্ষা",
    title: "শিক্ষা – সিএসই-তে বি.এসসি., আহ্‌ছানউল্লা বিশ্ববিদ্যালয় (AUST)",
    description:
      "মোঃ জাকারিয়া মাহমুদের শিক্ষা: আহ্‌ছানউল্লা বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় (AUST), ঢাকা থেকে কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং-এ বি.এসসি.; এইচএসসি ও এসএসসি-তে জিপিএ ৫.০০।",
  },
  "/contact": {
    label: "যোগাযোগ",
    title: "যোগাযোগ – ফুল স্ট্যাক ও ফ্লাটার ডেভেলপার নিয়োগ দিন",
    description:
      "ঢাকার ফুল স্ট্যাক ও ফ্লাটার ডেভেলপার মোঃ জাকারিয়া মাহমুদের সাথে চাকরি, ফ্রিল্যান্স কাজ বা যৌথ কাজের জন্য ইমেইল, লিংকডইন বা গিটহাবে যোগাযোগ করুন।",
  },
};
export const pages = en.pages.map((page) => ({ ...page, ...pageTexts[page.path] }));

export const ui = {
  langName: "বাংলা",
  loading: "পোর্টফোলিও লোড হচ্ছে",
  nav: { resume: "রিজিউমে", openMenu: "মেনু খুলুন", closeMenu: "মেনু বন্ধ করুন", toggleTheme: "ডার্ক মোড চালু/বন্ধ" },
  hero: { badge: "বর্তমানে মেরিনার্স গ্রুপে কর্মরত", viewWork: "আমার কাজ দেখুন", downloadResume: "রিজিউমে ডাউনলোড", photoAlt: "ছবি:" },
  about: { eyebrow: "পরিচিতি", title: "আমার সম্পর্কে কিছু কথা", glance: "এক নজরে" },
  experience: { eyebrow: "অভিজ্ঞতা", title: "যেখানে কাজ করি", current: "বর্তমান", logo: "লোগো" },
  skills: { eyebrow: "দক্ষতা", title: "যেসব প্রযুক্তি নিয়ে কাজ করি", count: (n) => `${toBanglaDigits(n)}টি প্রযুক্তি` },
  projects: {
    eyebrow: "প্রজেক্ট",
    title: "আমার তৈরি প্রজেক্ট",
    categories: "প্রজেক্টের ধরন",
    groups: {
      mobile: { title: "মোবাইল অ্যাপ", note: "Flutter দিয়ে তৈরি ক্রস-প্ল্যাটফর্ম অ্যাপ, যার তিনটি গুগল প্লে-তে লাইভ।" },
      web: { title: "ওয়েব অ্যাপ্লিকেশন", note: "ASP.NET Core, Laravel ও React দিয়ে তৈরি ফুল-স্ট্যাক ও ফ্রন্টএন্ড প্রজেক্ট।" },
    },
    links: { playstore: "গুগল প্লে", live: "লাইভ ডেমো", github: "সোর্স কোড" },
    details: "বিস্তারিত",
    detailsOf: (title) => `${title} প্রজেক্টের বিস্তারিত`,
    // "মেরিনার্স গ্রুপে তৈরি", "তৈরি করেছেন <নাম>, <জায়গা>"
    builtAt: ["", " তৈরি"],
    builtBy: ["তৈরি করেছেন ", ", ", ""],
    published: "গুগল প্লে-তে প্রকাশিত",
    screenshot: (title) => `${title}-এর স্ক্রিনশট`,
    logo: (title) => `${title} লোগো`,
    kind: { mobile: "ফ্লাটার মোবাইল অ্যাপ", web: "ওয়েব অ্যাপ্লিকেশন" },
    features: "মূল ফিচার",
    stack: "ব্যবহৃত প্রযুক্তি",
    more: "আরও প্রজেক্ট",
    all: "সব প্রজেক্ট",
  },
  research: { eyebrow: "গবেষণা", title: "প্রকাশনা", read: "গবেষণাপত্র পড়ুন", doi: "DOI" },
  education: { eyebrow: "শিক্ষা", title: "যেখানে পড়াশোনা করেছি" },
  contact: {
    eyebrow: "যোগাযোগ",
    title: "চলুন একসাথে কাজ করি",
    text: "কোনো প্রজেক্টের আইডিয়া, একসাথে কাজের পরিকল্পনা, নাকি শুধু হ্যালো বলতে চান? যোগাযোগ করতে সবসময় ভালো লাগে, আমার ইনবক্স খোলা।",
    cta: "হ্যালো বলুন",
    email: "ইমেইল",
    linkedin: "লিংকডইন",
    github: "গিটহাব",
  },
  footer: { built: "Next.js ও Tailwind CSS দিয়ে তৈরি।", top: "উপরে যান" },
  more: {
    title: "আরও দেখুন",
    label: "আরও পেজ",
    home: "হোম",
    homeNote: "এক পেজে পুরো পোর্টফোলিও",
    other: "English",
    otherNote: "The full portfolio in English",
  },
  breadcrumb: { label: "ব্রেডক্রাম্ব", home: "হোম" },
};

export function toBanglaDigits(value) {
  return String(value).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
}
