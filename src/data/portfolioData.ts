// Portfolio content for Harshil Buha.
// Everything the site renders comes from this file — add a project or edit a
// stat here and the UI picks it up with no component changes.

export const personalInfo = {
  name: "HARSHIL BUHA",
  firstName: "HARSHIL",
  lastName: "BUHA",
  title: "SDE-1 · React Native Developer",
  tagline: "Building High-Performance Mobile Experiences",
  location: "Ahmedabad, India",
  availability: "Available for new work",
  email: "harshilbuha119@gmail.com",
  phone: "+91 9898669528",
  linkedin: "https://in.linkedin.com/in/harshil-buha-682630261",
  github: "https://github.com/harshilbuha119",
  twitter: "https://x.com/harshilbuha3",
  resumeUrl: "https://drive.google.com/file/d/1Zu3dH7rf0rCP2xAgMyAmBmW7GAxAT3dD/view?usp=sharing",
  about: "SDE-1 building Cognitii — a React Native learning platform of 27+ educational mini-games for children with special needs. I lead its ground-up Expo to React Native CLI migration, own the shared game-registry architecture behind every game, and build the companion React dashboard. Before that I cut average API latency from 800ms to 280ms in production. I care about clean architecture, measurable performance, and interfaces that feel effortless.",

  /** Rotating words under the landing headline. */
  roles: ["React Native", "Full-Stack", "Mobile-First"],

  /** Headline numbers rendered in the About section. */
  stats: [
    { value: 27, suffix: "+", label: "Mini-games shipped" },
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
      "JavaScript",
      "TypeScript",
      "React",
      "React Native",
      "Next.js",
      "Node.js",
      "Express.js",
      "REST APIs",
      "MongoDB",
      "MySQL",
    ],
  },
  {
    id: "optimize",
    title: "OPTIMIZE",
    description:
      "I make slow things fast. Profiling render paths, memoizing list rows, batching and caching network calls, and reshaping payloads until the numbers move — like cutting average API latency from 800ms to 280ms in production.",
    tags: [
      "React Query",
      "Redux Toolkit",
      "MMKV",
      "Redis",
      "Memoization",
      "FlatList Windowing",
      "Payload Shaping",
      "Profiling",
    ],
  },
  {
    id: "ship",
    title: "SHIP",
    description:
      "I take features all the way out the door — real-time sockets, push notifications, biometric auth, deep links, and release builds. Wired end to end, tested on device, and handed to real users.",
    tags: [
      "Socket.io",
      "WebSockets",
      "Firebase",
      "Supabase",
      "FCM & Notifee",
      "EAS Build",
      "Deep Linking",
      "JWT Auth",
    ],
  },
];

export const projects = [
  {
    id: 8,
    title: "Cognitii",
    category: "EdTech · Mobile + Web",
    subtitle: "Learning Platform for Children with Special Needs",
    description:
      "A React Native learning platform delivering 27+ level-based, TypeScript-first educational mini-games across math, language, emotions and shapes, paired with a React web dashboard that gives parents and educators content control and per-child progress tracking on the same Firebase backend.",
    image:
      "https://res.cloudinary.com/ds3x2mbi3/image/upload/v1776840436/Html_Body_l8kxjc.png",
    techStack: [
      "React Native CLI",
      "TypeScript",
      "React Native Skia",
      "Reanimated",
      "TanStack Query",
      "React Navigation",
      "Firebase",
      "Firestore",
      "React",
      "twrnc",
    ],
    highlights: [
      "27+ level-based mini-games driven by a per-game LEVELS data-driven configuration system",
      "Led the ground-up migration from Expo to React Native CLI (0.85.3) with zero visual or behavioural regression",
      "Own the GAME_REGISTRY architecture centralising registration, shared hooks (useGameSubmit, useAudioPlayer) and shared UI across every game",
      "Built the companion React + Firebase web dashboard for game configuration, content management and per-child progress",
      "Draw screen built on React Native Skia with Reanimated gestures — fixed a critical stroke-disappearing bug from a SharedValue/React state mismatch",
      "feelingsScheduler service using stratified random sampling to power a Zone of Regulation emotional check-in overlay",
      "Child-friendly UI: large touch targets, twrnc styling, consistent Splash → Gameplay → Success → Retry flow with mute and quick-home on every game",
      "Systematic game-by-game audits fixing missing auto-resets, absent disabled guards and missing retry flows",
    ],
    metrics: {
      scale: "27+ mini-games on one shared registry",
      migration: "Expo → React Native CLI at 1:1 gameplay parity",
    },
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
    image: "https://res.cloudinary.com/ds3x2mbi3/image/upload/v1776842616/Screenshot_2026-04-22_125252_berboy.png", // Add your image URL here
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
    liveLink: "#",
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
    title: "Porralia - Betting App",
    category: "Social / Fantasy",
    subtitle: "Social Pools & Sports Prediction Platform",
    description:
      "Built a cross-platform React Native social pools and prediction app where users create contests around sports and TV events, make picks together, and compete using a virtual points system instead of real money.",
    image: "https://res.cloudinary.com/ds3x2mbi3/image/upload/v1771336096/Thumbnail_2_up2ude.png",
    techStack: [
      "React Native",
      "Expo",
      "Redux Toolkit",
      "React Query",
      "REST APIs",
      "JWT Authentication"
    ],
    highlights: [
      "Designed guided 5-step pool creation flow with validation and structured API payloads",
      "Implemented monthly 100 virtual points allocation system with balance tracking",
      "Built flexible reward distribution: Points Split & Podium (1st/2nd/3rd) modes",
      "Season-long rankings with leaderboard & recurring competitive challenges"
    ],
    metrics: {
      gamification: "100 monthly virtual points per user",
      flexibility: "Multiple reward distribution modes"
    },
    liveLink: "#",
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
      "Real-time messaging with Firebase Realtime Database",
      "Atomic transactions & offline sync",
      "Geolocation with react-native-maps integration",
      "Optimized FlatList with memoization & windowing"
    ],
    metrics: {
      performance: "Optimized rendering with debounced updates",
      scale: "Handles 100+ concurrent users"
    },
    liveLink: "#",
    githubLink: "https://github.com/harshilbuha119"
  },
  {
    id: 6,
    title: "FruitSplash",
    category: "Mobile Game",
    subtitle: "Fruit-Tapping Game for Children",
    description:
      "A React Native fruit-tapping game built for a Cognitii assignment. Children are shown multiple fruits on screen and instructed to tap only the target fruit. The app tracks every interaction — correct, incorrect, and background taps — and saves full session data to Firebase Firestore, including front-camera captures during gameplay.",
    // TODO: add a FruitSplash screenshot. Until then this renders the designed
    // fallback tile — the old image here was actually Cognitii artwork.
    image: "",
    techStack: [
      "React Native",
      "Firebase Firestore",
      "React Native Reanimated",
      "Vision Camera",
      "Orientation Locker",
      "Gifted Charts",
    ],
    highlights: [
      "4 fruits spawn per second across fixed slots with no consecutive repeat in the same position",
      "Tracks correct, incorrect & background taps with per-session accuracy stored to Firestore",
      "Front camera captures a photo every 500ms while target fruit is visible; paths saved to Firestore, cache cleared post-session",
      "3-2-1-GO! countdown, landscape lock during gameplay, portrait on Home & History screens",
      "Accuracy trend chart and recent session cards on Home screen via Gifted Charts",
      "Full Firestore schema: taps array, fruitSpawns array, stats, cameraCaptures per session",
    ],
    metrics: {
      gameplay: "2-minute sessions, 1 fruit batch per second",
      tracking: "Every tap logged with coordinates, fruit type & target status",
    },
    liveLink: "#",
    githubLink: "https://github.com/HarshilBuha119/Metvy-Assignment-main",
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
  languages: ["JavaScript", "TypeScript", "SQL", "Python", "Java"],
  mobile: [
    "React Native (CLI & Expo)",
    "React.js",
    "React Navigation",
    "Reanimated",
    "Gesture Handler",
    "React Native Skia",
    "Notifee",
    "FCM"
  ],
  stateManagement: [
    "TanStack Query",
    "Redux Toolkit",
    "Context API",
    "AsyncStorage",
    "Firebase Realtime DB",
    "Firestore"
  ],
  backend: [
    "Node.js",
    "Express.js",
    "MySQL",
    "REST APIs",
    "WebSockets",
    "JWT Authentication",
    "Flask"
  ],
  tools: [
    "Git",
    "GitHub",
    "Android Studio",
    "VS Code",
    "Postman",
    "EAS Build"
  ],
  dataScience: ["Pandas", "NumPy", "Exploratory Data Analysis"]
};

export const experience = [
  {
    id: 0,
    company: "Cognitii",
    location: "Remote",
    position: "SDE-1",
    period: "May 2026 - Present",
    type: "Full-time",
    achievements: [
      "Building Cognitii, a React Native app delivering 27+ level-based, TypeScript-first educational mini-games for children with special needs across math, language, emotions and shapes",
      "Leading the ground-up migration from Expo to React Native CLI, swapping expo-router, Redux, Expo icons, expo-linear-gradient and expo-screen-orientation for CLI-native equivalents at strict 1:1 UI and gameplay parity",
      "Own a GAME_REGISTRY architecture centralising game registration, shared hooks (useGameSubmit, useAudioPlayer) and shared UI reused across all 27+ games",
      "Developing the companion React web dashboard for parents and educators, extending game configuration, content management and progress tracking on the same Firebase/Firestore backend",
      "Ran game-by-game code audits that surfaced and fixed real defects — missing auto-reset on wrong answers, absent disabled guards, missing retry flows — and centralised orientation locking",
      "Built the Draw screen on React Native Skia with Reanimated gestures, fixing a critical stroke-disappearing bug caused by a SharedValue/React state mismatch",
    ],
    impact: "27+ games shipped",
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
