// ============================================================
//  All portfolio content lives in this file.
//  To change any text, link or project, edit it here only.
// ============================================================

export const site = {
  // Full name: used in the page title, main heading and for Google
  name: "MD. Jakaria Mahmud",
  // Short name: used in the navbar logo where space is tight
  shortName: "MD. Jakaria",
  // Your name in Bangla: shown under your name on the home page, in the footer,
  // in the home page title and on the Bangla page (/bn)
  nameBn: "মোঃ জাকারিয়া মাহমুদ",
  // Other ways people may write your name, including Bangla.
  // Not shown on the page; only Google reads these (structured data), so that
  // English and Bangla searches both point to you.
  alternateNames: [
    "MD. Jakaria",
    "MD Jakaria",
    "Md Jakaria",
    "Md. Jakaria",
    "MD Jakaria Mahmud",
    "Md Jakaria Mahmud",
    "Md. Jakaria Mahmud",
    "Jakaria Mahmud",
    "Jakaria",
    "jakaria76",
    "মোঃ জাকারিয়া মাহমুদ",
    "মো. জাকারিয়া মাহমুদ",
    "মোঃ জাকারিয়া",
    "মো. জাকারিয়া",
    "মোহাম্মদ জাকারিয়া মাহমুদ",
    "জাকারিয়া মাহমুদ",
    "জাকারিয়া",
  ],
  title: "Full Stack & Mobile App Developer",
  // Your live site address. If you add a custom domain later, change it here.
  url: "https://www.jakariamahmud.site",
  description:
    "MD. Jakaria Mahmud (মোঃ জাকারিয়া মাহমুদ) is a full stack and Flutter developer at Mariners Group, Dhaka, with 3 apps on Google Play, building web and mobile apps with Next.js, Flutter, ASP.NET Core and Laravel.",
  tagline:
    "I build web and mobile applications with Next.js, Flutter, ASP.NET Core and Laravel, and I have three apps live on Google Play.",
  email: "jakariamahmud76@gmail.com",
  location: "Dhaka, Bangladesh",
  github: "https://github.com/jakaria76",
  linkedin: "https://www.linkedin.com/in/md-jakaria76/",
  orcid: "https://orcid.org/0009-0009-3280-3012",
  // your photo inside the /public folder
  photo: "/jakaria.png",
  // Loading screen shown when someone opens the site (once per visit).
  // Number of seconds; set to 0 to turn the loading screen off.
  preloaderSeconds: 3,
  // your resume inside the /public folder
  resume: "/resume.pdf",
  // Search Console is verified with the files in public/ (never delete them).
  // This field is only for the alternative meta-tag method.
  googleVerification: "",
  // Note: Google ignores the keywords meta tag. Keep this list short and relevant;
  // stuffing it can look like spam. What ranks is the visible text on the page.
  keywords: [
    // name (English)
    "MD. Jakaria Mahmud",
    "Md Jakaria Mahmud",
    "Jakaria Mahmud",
    "MD. Jakaria",
    "Md Jakaria",
    "Jakaria",
    "Jakaria Mahmud portfolio",
    "Jakaria Mahmud developer",
    // name (Bangla)
    "মোঃ জাকারিয়া মাহমুদ",
    "মো. জাকারিয়া মাহমুদ",
    "জাকারিয়া মাহমুদ",
    "মোঃ জাকারিয়া",
    "জাকারিয়া",
    "জাকারিয়া মাহমুদ ডেভেলপার",
    // role + place
    "Full Stack Developer Bangladesh",
    "Flutter Developer Bangladesh",
    "Flutter Developer Dhaka",
    "Mobile App Developer Bangladesh",
    "ASP.NET Core Developer Bangladesh",
    "Laravel Developer Dhaka",
    "React Developer Bangladesh",
    "Next.js Developer Bangladesh",
    "Software Engineer Bangladesh",
    // education, work, research
    "AUST CSE",
    "Ahsanullah University of Science and Technology",
    "Conscious Student Society app",
    "Rojar Alo app",
    "ThesisNest",
    "Applied AI Letters",
  ],
};

// The first paragraph is shown larger as an intro. Wrap words in **double stars** to make them bold.
export const about = [
  "I'm **MD. Jakaria Mahmud**, a software and web developer from Dhaka who turns ideas into products people actually use.",
  "At **Mariners Group** I build the **Sales and Production modules** of the company ERP with **Next.js and TypeScript**, and the **Biniyog Club** investment app with **Flutter**.",
  "I have **three apps live on Google Play**, from a FinTech investment app to a community blood donor app and an Islamic lifestyle companion. Outside work I also build with **ASP.NET Core, Laravel and React**.",
  "I'm a co-author of a **peer-reviewed AI research paper** in Applied AI Letters (Wiley), and I care about clean, maintainable code and reliable products.",
];

// "At a glance" card in the About section. icon: briefcase, education, play, research or location.
export const quickFacts = [
  { icon: "briefcase", label: "Working at", value: "Mariners Group", detail: "Junior Software & Web Developer" },
  { icon: "education", label: "Education", value: "B.Sc. in CSE", detail: "Ahsanullah University of Science and Technology" },
  { icon: "play", label: "Published", value: "3 apps on Google Play", detail: "Flutter · Android" },
  { icon: "research", label: "Research", value: "Applied AI Letters", detail: "Wiley · 2026" },
  { icon: "location", label: "Based in", value: "Dhaka, Bangladesh", detail: "GMT+6" },
];

// Jobs, newest first. current: true shows "Present" and a "Current" badge.
// highlights / stack: add what you do and the tools you use; empty lists are hidden.
export const experience = [
  {
    role: "Junior Software and Web Developer",
    company: "Mariners Group",
    companyUrl: "https://marinersgroup.com.bd/",
    logo: "/companies/mariners-group-logo.png",
    department: "IT Department",
    location: "Dhaka, Bangladesh",
    employmentType: "Full-time",
    period: "Oct 2026 – Present",
    startDate: "2026-10-04",
    current: true,
    summary:
      "Full-stack development of the company's ERP system and its Biniyog Club investment app.",
    highlights: [
      "Building the Sales and Production modules of the company ERP with Next.js, React and TypeScript",
      "Designing the PostgreSQL database on Neon with Prisma ORM, and securing the APIs with JWT authentication and Zod validation",
      "Deploying and running the ERP on a VPS with Nginx and PM2, with Cloudinary for file and image storage",
      "Developing Biniyog Club, the company's cross-platform investment app, with Flutter",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL (Neon)",
      "Prisma ORM",
      "JWT Auth",
      "Zod",
      "Cloudinary",
      "Nginx",
      "PM2",
      "VPS",
      "Flutter",
    ],
  },
];

export const skills = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript", "Dart", "C#", "PHP", "C++", "Java", "C"],
  },
  {
    category: "Mobile",
    items: ["Flutter", "Firebase", "Supabase", "Push Notifications", "Biometric Auth", "Google Play Publishing"],
  },
  {
    category: "Backend",
    items: ["Next.js", "Node.js", "Prisma ORM", "ASP.NET Core MVC", ".NET 9", "SignalR", "Laravel", "Entity Framework Core", "RESTful APIs", "JWT & OAuth", "Zod"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "Livewire", "HTML5", "CSS3", "Tailwind CSS", "Bootstrap", "AJAX"],
  },
  {
    category: "Databases & Cloud",
    items: ["PostgreSQL", "Neon", "SQL Server", "MySQL", "MongoDB", "Firebase", "Supabase", "Cloudinary"],
  },
  {
    category: "DevOps & Tools",
    items: ["VPS", "Nginx", "PM2", "Vercel", "Git", "GitHub", "Gemini, OpenAI & Groq APIs", "OOP", "Design Patterns"],
  },
];

// category:  "mobile" shows it under Mobile Apps, "web" under Web Applications
// logo:      app icon in /public/projects/, shown on the card when there is no screenshot
// image:     put a screenshot in /public/projects/ and write its path, e.g. "/projects/biniyog.png"
// published: true shows a "Published on Google Play" badge
// links:     each link shows as a button. Links with an empty url ("") are hidden.
//            type is "playstore", "github" or "live".
// slug:      the project's own page address (/projects/<slug>). Lowercase, no spaces, never reuse.
export const projects = [
  // ---------------- Mobile Apps ----------------
  {
    title: "Biniyog Club",
    // page address: /projects/biniyog-club
    slug: "biniyog-club",
    category: "mobile",
    type: "FinTech",
    logo: "/projects/biniyog-club-logo.png",
    // where it was built (shown under the title); remove for personal projects
    builtAt: "Mariners Group",
    published: true,
    description:
      "A cross-platform investment and portfolio management app for individual and group investing, share purchases and real-time profit tracking.",
    highlights: [
      "Investor dashboards with membership tiers, automated installment schedules and profit accrual tracking",
      "OTP verification, biometric app lock and encrypted cloud sync with PostgreSQL",
      "Push notifications with Firebase Cloud Messaging and KYC document uploads via Cloudinary",
      "Automatically generated PDF statements and financial reports",
    ],
    stack: ["Flutter", "Dart", "PostgreSQL", "Firebase", "Cloudinary", "REST API"],
    links: [
      { type: "playstore", url: "https://play.google.com/store/apps/details?id=com.biniyogclub.app" },
      { type: "github", url: "https://github.com/jakaria76/Biniyog-Club" },
    ],
    image: "",
  },
  {
    title: "Conscious Student Society",
    // page address: /projects/conscious-student-society-app
    slug: "conscious-student-society-app",
    category: "mobile",
    type: "Community",
    logo: "/projects/css-society-logo.png",
    published: true,
    description:
      "A community and social welfare app that digitizes member engagement and the organization's daily work.",
    highlights: [
      "Emergency blood donor network with map-based donor search, nearest-donor filtering and blood requests",
      "AI assistant powered by Gemini, plus a social feed, event registration with payments and a notice viewer",
      "Multi-factor authentication, biometric login and role-based admin dashboards",
      "Supabase Edge Functions for automated event notifications",
    ],
    stack: ["Flutter", "Dart", "Supabase", "Gemini AI", "Cloudinary", "Google Maps"],
    links: [
      { type: "playstore", url: "https://play.google.com/store/apps/details?id=com.css.society.app" },
      { type: "github", url: "https://github.com/jakaria76/CSS_Flutter_APP" },
    ],
    image: "",
  },
  {
    title: "Rojar Alo",
    // page address: /projects/rojar-alo
    slug: "rojar-alo",
    category: "mobile",
    type: "Lifestyle",
    logo: "/projects/rojar-alo-logo.png",
    published: true,
    description:
      "An Islamic lifestyle and Ramadan companion app with accurate prayer times, a Qibla compass and daily spiritual tools.",
    highlights: [
      "Real-time prayer schedules from a prayer times API",
      "Qibla compass that uses the phone's orientation sensors",
      "Digital Zikir and Tasbih counter with tap sound feedback",
      "Offline Ramadan and Islamic guides, custom onboarding and splash animations",
    ],
    stack: ["Flutter", "Dart", "REST API", "Device Sensors"],
    links: [
      { type: "playstore", url: "https://play.google.com/store/apps/details?id=com.rojaralo.app" },
      { type: "github", url: "https://github.com/tanvirarif033/rojar_alo_apk" },
    ],
    image: "",
  },
  {
    title: "Navigator",
    // page address: /projects/navigator
    slug: "navigator",
    category: "mobile",
    type: "Transport",
    published: false,
    description:
      "A cross-platform mobile app that digitizes bus route information so passengers can find buses between any two stops.",
    highlights: [
      "Two roles: bus operators publish routes and fares, passengers search and pick seats",
      "Source-to-destination search with results shown as interactive cards",
      "Secure sign-in and real-time data with Firebase",
    ],
    stack: ["Flutter", "Dart", "Firebase"],
    links: [{ type: "github", url: "https://github.com/jakaria76/Navigator" }],
    image: "",
  },

  // ---------------- Web Applications ----------------
  {
    title: "ThesisNest",
    // page address: /projects/thesisnest
    slug: "thesisnest",
    category: "web",
    type: "Academic Platform",
    published: false,
    description:
      "A full-stack thesis and research management platform that runs the whole university thesis lifecycle, from proposal submission and supervisor allocation to review and approval.",
    highlights: [
      "Plagiarism and similarity checking that extracts text from PDF and document files and generates detailed originality reports",
      "Real-time chat and virtual video consultation rooms with SignalR",
      "AI assistance through OpenAI and Groq, processed in a background message queue",
      "Role-based dashboards for Students, Supervisors and Admins, with Google and LinkedIn sign-in and OTP password recovery",
    ],
    stack: ["ASP.NET Core MVC", ".NET 9", "C#", "SignalR", "SQL Server", "Entity Framework Core", "OpenAI & Groq API"],
    links: [
      { type: "live", url: "" },
      { type: "github", url: "https://github.com/jakaria76/ThesisNest" },
    ],
    image: "",
  },
  {
    title: "Conscious Student Society",
    // page address: /projects/conscious-student-society-web
    slug: "conscious-student-society-web",
    category: "web",
    type: "Community",
    logo: "/projects/css-society-logo.png",
    published: false,
    description:
      "A full-stack web portal for a student social welfare organization that manages notices, events, advisors, committees and public engagement.",
    highlights: [
      "Role-based access for Admin, Member and Public users with ASP.NET Core Identity",
      "Admin panels with validated forms to manage every section of the site",
      "Mobile-first UI with pagination, an \"Our Story\" timeline and a video gallery",
    ],
    stack: ["ASP.NET Core MVC", "C#", "ASP.NET Core Identity"],
    links: [
      { type: "live", url: "" },
      { type: "github", url: "https://github.com/jakaria76/CSS-Web" },
    ],
    image: "",
  },
  {
    title: "BookStore",
    // page address: /projects/bookstore
    slug: "bookstore",
    category: "web",
    type: "E-commerce",
    published: false,
    description:
      "An e-commerce bookstore with a live product catalog, shopping cart, wishlist and checkout.",
    highlights: [
      "Real-time search and category browsing with Livewire, without page reloads",
      "Persistent cart, wishlist and checkout flow",
      "Separate Admin and Customer dashboards protected by middleware",
      "Login, registration and email verification",
    ],
    stack: ["Laravel 9", "Livewire 2", "PHP", "Tailwind CSS"],
    links: [
      { type: "live", url: "" },
      { type: "github", url: "https://github.com/jakaria76/BookStore" },
    ],
    image: "",
  },
  {
    title: "QuickBites",
    // page address: /projects/quickbites
    slug: "quickbites",
    category: "web",
    type: "Food Ordering",
    published: false,
    description:
      "A responsive food ordering frontend with menu browsing, category filters and a cart.",
    highlights: [
      "Global cart state with the React Context API",
      "Reusable component architecture for a maintainable codebase",
      "Client-side routing for Home, Cart and Place Order pages",
    ],
    stack: ["React", "Vite", "React Router"],
    links: [
      { type: "live", url: "" },
      { type: "github", url: "https://github.com/jakaria76/QuickBites" },
    ],
    image: "",
  },
];

// highlight: your name exactly as it appears in the author list (shown in bold)
export const publications = [
  {
    title:
      "Multi-Model Fruit Quality Assessment With Coarse YOLOv11 Presence Filtering, Vision Transformers and the Segment Anything Model",
    authors: [
      "Md. Fazlay Rabbi",
      "Al Hasib Mahamud",
      "Md. Redwan Hossen",
      "Md. Jakaria Mahmud",
      "Mustofa Ahmed",
    ],
    highlight: "Md. Jakaria Mahmud",
    journal: "Applied AI Letters",
    publisher: "Wiley",
    date: "October 2026",
    details: "Vol. 8, Issue 1, e70045",
    status: "Peer-reviewed journal article",
    summary:
      "An integrated AI pipeline for fruit quality assessment: YOLOv11 first filters images for fruit presence, deep learning classifiers grade ripeness and quality, and the Segment Anything Model localizes potentially spoiled regions at pixel level.",
    tags: ["YOLOv11", "Vision Transformers", "Segment Anything (SAM)", "Computer Vision", "Deep Learning"],
    url: "https://doi.org/10.1002/ail2.70045",
    doi: "10.1002/ail2.70045",
  },
];

export const education = [
  {
    degree: "B.Sc. in Computer Science & Engineering",
    school: "Ahsanullah University of Science and Technology (AUST)",
    period: "2022 – 2026",
    detail: "", // TODO: add CGPA here if you want, e.g. "CGPA: 3.60"
  },
  {
    degree: "Higher Secondary Certificate (Science)",
    school: "Hamdard Public College, Dhaka",
    period: "2019 – 2021",
    detail: "GPA 5.00",
  },
  {
    degree: "Secondary School Certificate (Science)",
    school: "Shambhudia ML High School, Rajshahi",
    period: "2017 – 2018",
    detail: "GPA 5.00",
  },
];

// ============================================================
//  Separate pages. Each one has its own address, and Google shows
//  its title and description in search results.
//  title:       shown in the browser tab and on Google (your name is added after it)
//  description: the grey text under the title on Google (keep it under ~155 characters)
//  label:       the link text in the navbar
// ============================================================
export const pages = [
  {
    path: "/about",
    label: "About",
    title: "About Me – Full Stack & Flutter Developer in Dhaka",
    description:
      "About MD. Jakaria Mahmud: a full stack and Flutter developer at Mariners Group, Dhaka, with 3 apps on Google Play and a peer-reviewed AI research paper.",
  },
  {
    path: "/experience",
    label: "Experience",
    title: "Work Experience – Software & Web Developer at Mariners Group",
    description:
      "MD. Jakaria Mahmud's work experience: building the Mariners Group ERP with Next.js, TypeScript and PostgreSQL, and the Biniyog Club investment app with Flutter.",
  },
  {
    path: "/skills",
    label: "Skills",
    title: "Skills – Next.js, Flutter, ASP.NET Core, Laravel & More",
    description:
      "Technologies MD. Jakaria Mahmud works with: TypeScript, Dart, C#, PHP, Next.js, React, Flutter, ASP.NET Core, Laravel, PostgreSQL, Firebase, Supabase and Nginx.",
  },
  {
    path: "/projects",
    label: "Projects",
    title: "Projects – Mobile Apps & Web Applications",
    description:
      "Projects by MD. Jakaria Mahmud: Flutter apps on Google Play (Biniyog Club, Conscious Student Society, Rojar Alo) and web apps built with ASP.NET Core, Laravel and React.",
  },
  {
    path: "/research",
    label: "Research",
    title: "Research & Publications – Applied AI Letters (Wiley)",
    description:
      "Research by MD. Jakaria Mahmud: co-author of a peer-reviewed paper in Applied AI Letters (Wiley, 2026) on fruit quality assessment with YOLOv11, Vision Transformers and SAM.",
  },
  {
    path: "/education",
    label: "Education",
    title: "Education – B.Sc. in CSE, Ahsanullah University (AUST)",
    description:
      "Education of MD. Jakaria Mahmud: B.Sc. in Computer Science & Engineering at Ahsanullah University of Science and Technology (AUST), Dhaka; HSC and SSC with GPA 5.00.",
  },
  {
    path: "/contact",
    label: "Contact",
    title: "Contact – Hire a Full Stack & Flutter Developer",
    description:
      "Contact MD. Jakaria Mahmud, a full stack and Flutter developer in Dhaka, Bangladesh, by email, LinkedIn or GitHub for jobs, freelance work and collaborations.",
  },
];

export const getPage = (path) => pages.find((page) => page.path === path);

// ============================================================
//  Bangla page (/bn). Google reads this page in Bangla, so Bangla
//  searches (মোঃ জাকারিয়া মাহমুদ, জাকারিয়া ...) can find you.
//  Wrap words in **double stars** to make them bold.
// ============================================================
export const bangla = {
  title: "মোঃ জাকারিয়া মাহমুদ – ফুল স্ট্যাক ও মোবাইল অ্যাপ ডেভেলপার",
  description:
    "মোঃ জাকারিয়া মাহমুদ (MD. Jakaria Mahmud) ঢাকার মেরিনার্স গ্রুপের একজন ফুল স্ট্যাক ও ফ্লাটার ডেভেলপার। গুগল প্লে-তে তার ৩টি অ্যাপ আছে।",
  role: "ফুল স্ট্যাক ও মোবাইল অ্যাপ ডেভেলপার",
  location: "ঢাকা, বাংলাদেশ",
  about: [
    "আমি **মোঃ জাকারিয়া মাহমুদ** (MD. Jakaria Mahmud), ঢাকার একজন সফটওয়্যার ও ওয়েব ডেভেলপার। আমি আইডিয়াকে এমন প্রোডাক্টে রূপ দিই, যা মানুষ সত্যিই ব্যবহার করে।",
    "**মেরিনার্স গ্রুপে** (Mariners Group) আমি **Next.js ও TypeScript** দিয়ে কোম্পানির ERP সিস্টেমের **সেলস ও প্রোডাকশন মডিউল** তৈরি করি, আর **Flutter** দিয়ে **বিনিয়োগ ক্লাব** (Biniyog Club) ইনভেস্টমেন্ট অ্যাপ তৈরি করছি।",
    "**গুগল প্লে-তে আমার তিনটি অ্যাপ** আছে: একটি ফিনটেক ইনভেস্টমেন্ট অ্যাপ, একটি কমিউনিটি ব্লাড ডোনার অ্যাপ এবং একটি ইসলামিক লাইফস্টাইল অ্যাপ। এছাড়া আমি **ASP.NET Core, Laravel ও React** দিয়েও কাজ করি।",
    "আমি Wiley-র **Applied AI Letters** জার্নালে প্রকাশিত একটি **পিয়ার-রিভিউড AI গবেষণাপত্রের** সহ-লেখক। পরিষ্কার, সহজে রক্ষণাবেক্ষণযোগ্য কোড আর নির্ভরযোগ্য প্রোডাক্ট তৈরি করাই আমার লক্ষ্য।",
  ],
  job: {
    role: "জুনিয়র সফটওয়্যার ও ওয়েব ডেভেলপার",
    company: "মেরিনার্স গ্রুপ (Mariners Group)",
    period: "অক্টোবর ২০২৬ – বর্তমান",
    detail: "Next.js, TypeScript ও PostgreSQL দিয়ে কোম্পানির ERP সিস্টেম এবং Flutter দিয়ে বিনিয়োগ ক্লাব অ্যাপ তৈরি।",
  },
  // project slug → short Bangla description
  projects: {
    "biniyog-club": "বিনিয়োগ ক্লাব: ব্যক্তিগত ও গ্রুপ ইনভেস্টমেন্ট, শেয়ার কেনা ও রিয়েল-টাইম প্রফিট ট্র্যাকিংয়ের ফিনটেক অ্যাপ।",
    "conscious-student-society-app": "কনশাস স্টুডেন্ট সোসাইটি: ব্লাড ডোনার নেটওয়ার্ক, AI অ্যাসিস্ট্যান্ট ও ইভেন্ট রেজিস্ট্রেশনসহ কমিউনিটি অ্যাপ।",
    "rojar-alo": "রোজার আলো: নামাজের সময়, কিবলা কম্পাস ও তাসবিহ কাউন্টারসহ ইসলামিক লাইফস্টাইল ও রমজান অ্যাপ।",
    navigator: "নেভিগেটর: যেকোনো দুই স্টপের মধ্যে বাস খুঁজে পাওয়ার ট্রান্সপোর্ট অ্যাপ।",
    thesisnest: "থিসিসনেস্ট: প্রপোজাল থেকে অ্যাপ্রুভাল পর্যন্ত বিশ্ববিদ্যালয়ের থিসিস ও গবেষণা ব্যবস্থাপনা প্ল্যাটফর্ম।",
    "conscious-student-society-web": "কনশাস স্টুডেন্ট সোসাইটি ওয়েব পোর্টাল: নোটিশ, ইভেন্ট, অ্যাডভাইজার ও কমিটি ব্যবস্থাপনা।",
    bookstore: "বুকস্টোর: কার্ট, উইশলিস্ট ও চেকআউটসহ ই-কমার্স বইয়ের দোকান।",
    quickbites: "কুইকবাইটস: মেনু, ক্যাটাগরি ফিল্টার ও কার্টসহ ফুড অর্ডারিং ওয়েব অ্যাপ।",
  },
  research:
    "Wiley-র Applied AI Letters জার্নালে (অক্টোবর ২০২৬) প্রকাশিত গবেষণা: YOLOv11, ভিশন ট্রান্সফরমার ও Segment Anything Model ব্যবহার করে ফলের মান যাচাইয়ের AI পদ্ধতি।",
  education: [
    { degree: "কম্পিউটার সায়েন্স অ্যান্ড ইঞ্জিনিয়ারিং-এ বি.এসসি.", school: "আহ্‌ছানউল্লা বিজ্ঞান ও প্রযুক্তি বিশ্ববিদ্যালয় (AUST)", period: "২০২২ – ২০২৬" },
    { degree: "এইচএসসি (বিজ্ঞান), জিপিএ ৫.০০", school: "হামদর্দ পাবলিক কলেজ, ঢাকা", period: "২০১৯ – ২০২১" },
    { degree: "এসএসসি (বিজ্ঞান), জিপিএ ৫.০০", school: "শম্ভুদিয়া এম এল উচ্চ বিদ্যালয়, রাজশাহী", period: "২০১৭ – ২০১৮" },
  ],
};
