// Portfolio content for Harshil Buha.
// Everything the site renders comes from this file — add a project or edit a
// stat here and the UI picks it up with no component changes.

export const personalInfo = {
  name: "HARSHIL BUHA",
  firstName: "HARSHIL",
  lastName: "BUHA",
  title: "SDE-1 · Software Developer",
  tagline: "Building High-Performance Mobile Experiences",
  location: "Savarkundla, India",
  availability: "Available for new work",
  email: "harshilbuha119@gmail.com",
  phone: "+91 9898669528",
  linkedin: "https://in.linkedin.com/in/harshil-buha-682630261",
  github: "https://github.com/harshilbuha119",
  twitter: "https://x.com/harshilbuha3",
  resumeUrl: "https://www.dropbox.com/scl/fi/dslmd9k00xhqoyq0f5m3o/HARSHIL_RESUME.pdf?rlkey=15n2j71iejnrzivd4to922a6x&st=7vqttwzc&dl=0",
  about: "Software Developer with 2 years of experience shipping production Android and iOS apps in React Native and TypeScript, including a social app live on Google Play and the App Store and a 30+ game learning app at Cognitii. Hands-on with OTA updates, push notifications, deep linking, performance optimization, WebSockets, Firebase, Cloud Functions and Supabase.",

  /** Rotating words under the landing headline. */
  roles: ["React Native", "Full-Stack", "Mobile-First"],

  /** Headline numbers rendered in the About section. */
  stats: [
    { value: 30, suffix: "+", label: "Mini-games shipped" },
    { value: 65, suffix: "%", label: "API latency cut" },
    { value: 8, suffix: "+", label: "Products built" },
    { value: 2, suffix: "yr", label: "Building in prod" },
  ],
};

/**
 * The three things I do, rendered as the expanding cards in the
 * "What I Do" section. Add an entry here to add a card.
 */
export const whatIDo = [
  {
    id: "develop",
    title: "DEVELOP",
    description:
      "I build scalable, high-performance applications with a strong focus on user experience — React Native mobile apps, responsive web interfaces, and secure backend APIs. Clean architecture, optimized performance, real-world usability.",
    tags: [
      "TypeScript",
      "React",
      "React Native",
      "Node.js",
      "Express.js",
      "REST APIs",
      "Vite",
      "Tailwind CSS",
      "Kotlin",
      "Swift",
    ],
  },
  {
    id: "optimize",
    title: "OPTIMIZE",
    description:
      "I make slow things fast. Profiling render paths, memoizing list rows, batching and caching network calls, and reshaping payloads until the numbers move — like cutting average API latency from 800ms to 280ms in production.",
    tags: [
      "TanStack Query",
      "Redux Toolkit",
      "Memoization",
      "FlatList Windowing",
      "Offline Caching",
      "Data Modelling",
      "Profiling",
      "Jest",
    ],
  },
  {
    id: "ship",
    title: "SHIP",
    description:
      "I take features all the way out the door — OTA updates, push notifications, real-time sockets, deep links and app security. Wired end to end, tested on device, and handed to real users on Google Play and the App Store.",
    tags: [
      "OTA Updates",
      "FCM & Notifee",
      "Cloud Functions",
      "App Check",
      "Supabase",
      "WebSockets",
      "Cloud Run",
      "AWS",
      "Deep Linking",
    ],
  },
];

export const projects = [
  {
    id: 8,
    title: "Cognitii App",
    category: "EdTech · Mobile App",
    subtitle: "Learning Games for Children with Special Needs",
    description:
      "A React Native learning app with 30+ TypeScript educational games for children with special needs, running on a shared game engine and registry, with over-the-air updates and push notifications.",
    image: "/images/projects/cognitii-thumb.jpg",
    gallery: [
      "/images/projects/cognitii-thumb.jpg",
      "/images/projects/cognitii-app/01.jpg",
      "/images/projects/cognitii-app/02.jpg",
      "/images/projects/cognitii-app/03.jpg",
      "/images/projects/cognitii-app/04.jpg",
      "/images/projects/cognitii-app/05.jpg",
      "/images/projects/cognitii-app/06.jpg",
      "/images/projects/cognitii-app/07.jpg",
      "/images/projects/cognitii-app/08.jpg",
    ],
    techStack: [
      "React Native CLI",
      "TypeScript",
      "Firebase",
      "Supabase",
      "Cloud Functions",
      "Hot Updater",
      "React Native Skia",
      "Reanimated",
      "TanStack Query",
      "Kotlin",
      "Swift",
      "React 19",
    ],
    highlights: [
      "Led the Expo to bare React Native CLI (0.85) migration with 1:1 UI parity",
      "Built a shared game engine and registry reused by every game",
      "OTA updates with Hot Updater on Firebase, with automatic crash rollback and forced updates",
      "Redesigned the Firestore data model to stop scores being lost on slow networks",
      "Push notifications end to end with Cloud Functions, per-school FCM topics and Notifee",
      "Real-time Hindi-English voice dictation over WebSockets through a Node.js relay on Cloud Run",
      "Cut Home screen re-renders by 70% and Firestore lookups by 75%",
    ],
    metrics: {
      scale: "30+ games on one shared engine",
      performance: "70% fewer Home screen re-renders, 75% fewer Firestore lookups",
    },
    liveLink: "https://play.google.com/store/apps/details?id=com.cognitii.app",
    githubLink: "#",
  },
  {
    id: 9,
    title: "Cognitii Dashboard",
    category: "EdTech · Web Dashboard",
    subtitle: "IEP Goals, Observations & Reports",
    description:
      "The staff dashboard for Cognitii: IEP goals, classroom observations, progress reports and PDF export, built on the same data as the learning app.",
    image: "/images/projects/dashboard-thumb.jpg",
    gallery: [
      "/images/projects/dashboard-thumb.jpg",
      "/images/projects/cognitii-dashboard/01.jpg",
      "/images/projects/cognitii-dashboard/02.jpg",
      "/images/projects/cognitii-dashboard/03.jpg",
      "/images/projects/cognitii-dashboard/04.jpg",
    ],
    techStack: ["React 19","TypeScript","TanStack Query","Firestore","Supabase"],
    highlights: [
      "Refactored the dashboard into a typed per-feature API layer over Firestore and Supabase",
      "TanStack Query caching and lazy-loaded routes",
      "IEP goals checked against both staff notes and game play",
      "Gemini-powered IEP progress checks that verify every quote against staff notes and strip personal data",
      "Learning reports per child with a parent summary and PDF export",
    ],
    metrics: {},
    liveLink: "#",
    githubLink: "#",
  },
  {
    id: 10,
    title: "Cognitii Screening",
    category: "EdTech · Screening",
    subtitle: "Screening Games & Parent Questionnaire",
    description:
      "Short screening games for children and a questionnaire for the parents and teachers who know them best, answered by typing or voice.",
    image: "/images/projects/screening-thumb.jpg",
    gallery: [
      "/images/projects/screening-thumb.jpg",
      "/images/projects/cognitii-screening/01.jpg",
      "/images/projects/cognitii-screening/02.jpg",
      "/images/projects/cognitii-screening/03.jpg",
      "/images/projects/cognitii-screening/04.jpg",
      "/images/projects/cognitii-screening/05.jpg",
      "/images/projects/cognitii-screening/06.jpg",
      "/images/projects/cognitii-screening/07.jpg",
    ],
    techStack: [],
    highlights: [
      "Short games covering attention, joint attention, working memory and number sense",
      "Conversational questionnaire for parents and teachers, with typed or voice replies",
      "Organization sign-in with a verification code emailed to its admin",
      "Student registration and per-child reports",
    ],
    metrics: {},
    liveLink: "#",
    githubLink: "#",
  },
  {
    id: 7,
    title: "QueueLess",
    category: "Full-Stack Web",
    subtitle: "Real-Time Virtual Queue Management System",
    description:
      "A full-stack virtual queue management platform that eliminates physical line-waiting. Businesses create and manage queues through dedicated dashboards while customers join remotely and track their position live via WebSockets — with role-based access for users, businesses, and admins.",
    image: "/images/projects/queueless-thumb.jpg",
    gallery: [
      "/images/projects/queueless-thumb.jpg",
      "/images/projects/queueless/inside/01.jpg",
      "/images/projects/queueless/inside/02.jpg",
      "/images/projects/queueless/inside/03.jpg",
      "/images/projects/queueless/inside/04.jpg",
      "/images/projects/queueless/inside/05.jpg",
      "/images/projects/queueless/inside/06.jpg",
      "/images/projects/queueless/inside/07.jpg",
      "/images/projects/queueless/01.jpg",
      "/images/projects/queueless/02.jpg",
      "/images/projects/queueless/03.jpg",
      "/images/projects/queueless/04.jpg",
      "/images/projects/queueless/05.jpg",
      "/images/projects/queueless/06.jpg",
    ],
    techStack: [
      "Next.js",
      "React 19",
      "Node.js",
      "Express.js",
      "MySQL",
      "Redis",
      "Socket.io",
      "Clerk Auth",
      "Tailwind CSS",
      "Framer Motion",
    ],
    highlights: [
      "Real-time queue position tracking via Socket.io WebSockets, updated live for every customer",
      "Role-based access control with separate secure portals for users, businesses, and admins via Clerk",
      "Business dashboard to advance queues, manage service times, and handle customers",
      "MySQL connection pooling and Redis-backed rate limiting for high-performance API throughput",
      "Responsive minimalist UI with Tailwind CSS v4 and Framer Motion micro-interactions",
      "Webhook integration via Svix for Clerk auth events on the backend",
    ],
    metrics: {
      realtime: "Live queue updates via WebSocket on every position change",
      performance: "Redis caching + MySQL connection pooling for optimized API response",
    },
    liveLink: "https://queue-less-coral.vercel.app/",
    githubLink: "#", // Add your GitHub repo URL here
  },
  {
    id: 5,
    title: "Ashirwad Jewellers",
    category: "Mobile Commerce",
    subtitle: "Luxury Jewellery E-Commerce Platform",
    description:
      "Engineered a premium dark-editorial jewellery e-commerce app for Ashirwad Jewellers with cinematic animated splash/login flows, live gold & silver price engine, smart product discovery, cart management, multi-method checkout, deep linking, and an admin banner upload system.",
    image: "https://res.cloudinary.com/ds3x2mbi3/image/upload/v1772018369/Frame_1_3_fjqyqy.png",
    techStack: [
      "React Native",
      "Firebase Auth",
      "Supabase",
      "TanStack Query",
      "React Navigation",
      "Notifee",
      "Linear Gradient",
      "FastImage",
    ],
    highlights: [
      "Cinematic 7-stage animated splash & letter-by-letter brand reveal on login",
      "Live metal price engine: rate_per_gm_24k × purity multiplier × 10% duty + 3% GST",
      "Deep link product sharing with carat, color & width params encoded in URL",
      "Admin panel: festival banner upload to Supabase Storage with animated progress bar",
      "Staggered FlatList animations, gold shimmer dividers & spring-physics interactions throughout",
      "Supabase-backed cart, favourites, orders & real-time jewellery catalog",
      "Google Sign-In via Firebase Auth with full session persistence",
      "Custom floating pill tab bar with keyboard-aware hide/show logic",
    ],
    metrics: {
      animation: "7-stage cinematic entrance sequence per screen",
      pricing: "Live price = rate_per_gm_24k × purity × weight + 13% taxes",
    },
    liveLink: "#",
    githubLink: "https://github.com/HarshilBuha119/Ashirwad-Jewellers",
  },
  {
    id: 4,
    title: "Porralia",
    category: "Live on Android & iOS",
    subtitle: "Social Sports & TV Prediction App",
    description:
      "Built a cross-platform React Native social pools and prediction app where users create contests around sports and TV events, make picks together, and compete using a virtual points system instead of real money.",
    image: "https://res.cloudinary.com/ds3x2mbi3/image/upload/v1771336096/Thumbnail_2_up2ude.png",
    gallery: [
      "https://res.cloudinary.com/ds3x2mbi3/image/upload/v1771336096/Thumbnail_2_up2ude.png",
      "/images/projects/porralia/01.jpg",
      "/images/projects/porralia/02.jpg",
      "/images/projects/porralia/03.jpg",
      "/images/projects/porralia/04.jpg",
      "/images/projects/porralia/05.jpg",
    ],
    techStack: [
      "React Native",
      "Expo",
      "Redux Toolkit",
      "React Query",
      "REST APIs",
      "JWT Authentication"
    ],
    highlights: [
      "Published and live on both Google Play and the App Store",
      "Guided 5-step pool creation flow",
      "Deep-linked invites that open the right pool in the app",
      "Monthly virtual points system (100 per user) with balances, history and winnings",
      "Split-pot or podium payouts for season-long leaderboards",
    ],
    metrics: {
      gamification: "100 monthly virtual points per user",
      flexibility: "Multiple reward distribution modes"
    },
    liveLink: "https://play.google.com/store/apps/details?id=com.porraliaapp",
    githubLink: "#",
  },
  {
    id: 11,
    title: "Daily Shepherd",
    category: "Silver Sky · Team project",
    subtitle: "Daily Bible Verses, Reflections & Podcasts",
    description:
      "A faith app that brings a Bible verse every day, along with reflections, devotional videos, podcasts and offline favourites.",
    image: "/images/projects/daily-shepherd-thumb.jpg",
    gallery: [
      "/images/projects/daily-shepherd-thumb.jpg",
      "/images/projects/daily-shepherd/01.jpg",
      "/images/projects/daily-shepherd/02.jpg",
      "/images/projects/daily-shepherd/03.jpg",
    ],
    techStack: ["React Native", "Firebase Auth", "Cloud Messaging", "Cloud Storage"],
    highlights: [
      "Daily Bible verse and prayer of the day, delivered by push notification",
      "Devotional videos and podcasts",
      "Offline favourites and a searchable archive",
      "Text-to-speech, with light and dark themes",
      "Comments on verses, with Google and Apple sign-in",
    ],
    metrics: {},
    liveLink: "#",
    githubLink: "#",
  },
  {
    id: 12,
    title: "Black Excellence Daily",
    category: "Silver Sky · Team project",
    subtitle: "Daily Inspiration from Black Figures",
    description:
      "A daily inspiration app with 366 profiles of influential Black figures, their quotes and reflections, and a passcode-protected journal.",
    image: "/images/projects/black-excellence-thumb.jpg",
    gallery: [
      "/images/projects/black-excellence-thumb.jpg",
      "/images/projects/black-excellence/01.jpg",
      "/images/projects/black-excellence/02.jpg",
      "/images/projects/black-excellence/03.jpg",
      "/images/projects/black-excellence/04.jpg",
      "/images/projects/black-excellence/05.jpg",
      "/images/projects/black-excellence/06.jpg",
      "/images/projects/black-excellence/07.jpg",
      "/images/projects/black-excellence/08.jpg",
    ],
    techStack: [],
    highlights: [
      "366 profiles of influential Black figures, with quotes and reflections",
      "Journal prompts to start and end each day",
      "Passcode-protected journal entries that can be exported",
      "Calendar view, and search by country or keyword",
      "Daily reminders",
    ],
    metrics: {},
    liveLink: "https://play.google.com/store/apps/details?id=com.blackexcellencedailyquotes",
    githubLink: "#",
  },
  {
    id: 1,
    title: "ActSafe Emergency Response",
    category: "Mission Critical",
    subtitle: "Emergency Management & Operations Platform",
    description: "Engineered a cross-platform emergency management app for incident reporting, real-time team coordination, and field operations with Firebase-powered messaging and geolocation workflows.",
    image: "https://res.cloudinary.com/ds3x2mbi3/image/upload/v1769675055/Poster_for_act_safe_1_edavt1.jpg",
    techStack: ["React Native", "Firebase", "React Query", "Context API", "Geolocation", "WebSockets"],
    highlights: [
      "Real-time group messaging on Firebase Realtime Database with atomic transactions and offline sync",
      "Incident reporting and map-based assembly points with react-native-maps",
      "Eliminated chat scroll lag with memoization, windowing and debounced updates",
    ],
    metrics: {
      performance: "Optimized rendering with debounced updates",
      scale: "Handles 100+ concurrent users"
    },
    liveLink: "#",
    githubLink: "https://github.com/harshilbuha119"
  },
  {
    id: 2,
    title: "InvoiceApp",
    category: "Productivity",
    subtitle: "High-Performance Invoice Management",
    description: "Developed a full-featured invoice management app with CRUD operations, offline persistence, biometric authentication, and lightning-fast PDF/HTML export capabilities.",
    image: "https://res.cloudinary.com/ds3x2mbi3/image/upload/v1771403151/Cover_1_ypvna9.png",
    techStack: ["Expo", "React Native", "MMKV", "TanStack Query", "Biometric Auth", "expo-print"],
    highlights: [
      "Sub-second data operations (244ms write, 27ms read)",
      "Secure biometric/fingerprint authentication",
      "O(1) HashMap lookups for instant search",
      "Offline-first architecture with background sync"
    ],
    metrics: {
      performance: "244ms write for 10K records",
      speed: "27ms read for 13K records"
    },
    liveLink: "#",
    githubLink: "#"
  },
  {
    id: 3,
    title: "Crypto Trading Simulator",
    category: "Realtime / Fintech",
    subtitle: "Real-Time Trading Platform with AI Assistant",
    description: "Developed a full-stack paper trading simulator leveraging Binance WebSocket API for real-time cryptocurrency data across 50+ trading pairs with AI-powered trading insights.",
    image: "https://res.cloudinary.com/ds3x2mbi3/image/upload/v1771416196/Untitled_scttao.png",
    techStack: ["React Native", "WebSocket", "OpenRouter AI", "Chart Kit", "Node.js", "Binance API"],
    highlights: [
      "AI trading assistant with personalized insights",
      "WebSocket with auto-reconnection & data throttling",
      "Processes 1,000+ price updates per second",
      "Interactive charts with 8 timeframes & real-time candlesticks"
    ],
    metrics: {
      realtime: "1,000+ updates/second",
      coverage: "50+ trading pairs"
    },
    liveLink: "#",
    githubLink: "#"
  },
];

export const skills = {
  languages: ["TypeScript", "JavaScript (ES6+)", "SQL", "Python", "Java"],
  mobile: ["React Native (CLI, Expo)", "React Navigation", "Deep Linking", "OTA Updates (Hot Updater)", "Reanimated", "Gesture Handler", "Skia", "FCM", "Notifee", "Native Android/iOS (Kotlin, Swift)"],
  webAndBackend: ["React.js", "Vite", "Tailwind CSS", "Node.js", "Express.js", "REST APIs", "WebSockets", "JWT"],
  stateAndData: ["TanStack Query", "Redux Toolkit", "Context API", "AsyncStorage", "Firestore", "Supabase"],
  cloudAndTools: ["Firebase (Auth, Cloud Functions, App Check)", "AWS", "Google Cloud Run", "Git", "Postman", "Jest"],
};

export const experience = [
  {
    id: 0,
    company: "Cognitii",
    location: "Remote",
    position: "Software Development Engineer I",
    period: "May 2026 - Present",
    type: "Full-time",
    achievements: [
      "Work across three Cognitii platforms in parallel: the mobile app, dashboard and screening dashboard",
      "Led the Expo to bare React Native CLI (0.85) migration of a 30+ game learning app with 1:1 UI parity, and built a shared game engine and registry",
      "Implemented OTA updates with Hot Updater on Firebase, including Kotlin and Swift bundle loading, crash rollback and forced updates",
      "Eliminated lost scores on slow networks by redesigning the Firestore data model around single-transaction writes",
      "Cut Home screen re-renders by 70% and Firestore lookups by 75%, and cached audio on device for offline play",
      "Built push notifications end to end with Cloud Functions, per-school FCM topics and Notifee",
      "Secured data with Firebase App Check, moved API keys into Secret Manager and enforced Supabase row-level security",
      "Built real-time Hindi-English voice dictation and Gemini-powered IEP progress checks",
      "Refactored the React 19 + TypeScript dashboard into a typed API layer with TanStack Query and PDF reports",
    ],
    impact: "30+ game learning app",
  },
  {
    id: 1,
    company: "DotPitch Technologies",
    location: "Ahmedabad",
    position: "React Native Developer",
    period: "Jul 2025 - May 2026",
    type: "Full-time",
    achievements: [
      "Built and deployed REST APIs with JWT auth, Joi validation, and rate limiting, significantly reducing unauthorized access",
      "Integrated FCM and Notifee for local, scheduled, and push notifications, improving user engagement and delivery reliability",
      "Added voice features using expo-av and expo-speech for audio recording, playback, and text-to-speech powered interactions",
      "Improved API performance using React Query caching, batching, and retry logic, cutting average latency from 800ms to 280ms"
    ],
    impact: "65% latency reduction"
  },
  {
    id: 2,
    company: "Silver Sky Technology",
    location: "Ahmedabad",
    position: "React Native Intern",
    period: "Dec 2024 - Jul 2025",
    type: "Internship",
    achievements: [
      "Integrated 10+ REST APIs with pagination, skeleton loaders, and optimistic UI updates, improving perceived performance",
      "Implemented Redux Toolkit for centralized state management across 8 feature modules, reducing prop drilling and state-related bugs by 60%",
      "Collaborated with backend team to optimize API payloads using field filtering and data compression, reducing response size by 40% and improving load time by 18%"
    ],
    impact: "60% bug reduction"
  }
];

export const education = {
  degree: "Bachelor of Technology in Computer Science and Engineering",
  university: "LJ University",
  location: "Ahmedabad",
  period: "2022 - 2026"
};

export const certifications = [
  "React Native Bootcamp - LetsUpgrade",
  "Exploratory Data Analysis for Machine Learning - IBM (Coursera)",
  "Inheritance and Data Structures in Java - Coursera",
  "Introduction to Java - LearnQuest"
];
