export type ProjectKind = "desktop" | "web" | "mobile";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: string;
  kind: ProjectKind;
  /** Card image (16:10 works best). */
  cover: string;
  /** Images shown in the details modal. Mobile apps are shown inside a phone frame. */
  gallery: string[];
  /** The idea: what problem it solves and how. */
  idea: string;
  features: string[];
  highlights?: { value: string; label: string }[];
  tags: string[];
  links?: { live?: string; repo?: string };
  featured?: boolean;
}

export const projectsData: Project[] = [
  {
    id: "smart-route-planner",
    title: "Smart Route Planner",
    tagline: "Offline shortest-path navigation on Cairo's real road network.",
    category: "Graduation Project · Desktop",
    kind: "desktop",
    cover: "/projects/route-compare.jpg",
    gallery: [
      "/projects/route-compare.jpg",
      "/projects/route-search.jpg",
      "/projects/route-car-walk.jpg",
      "/projects/route-cover.jpg",
    ],
    idea:
      "Map apps need a constant internet connection, and textbooks only show Dijkstra and A* on graphs with ten nodes. Smart Route Planner downloads Cairo's real road network from OpenStreetMap once, then finds the shortest or fastest route fully offline with six hand-written graph-search algorithms. It compares them side by side and animates how each one explores the map.",
    features: [
      "6 hand-written algorithms: Dijkstra, A*, Bidirectional Dijkstra, Bellman-Ford, Greedy Best-First and BFS",
      "Live search animation showing how each algorithm spreads across the map",
      "Car (fastest / shortest) and walking modes, with ETA by traffic level",
      "Turn-by-turn Arabic directions with real street names, read aloud by voice",
      "Multiple stops with automatic best-order optimisation",
      "Road closures (accidents, works) trigger an instant re-route",
      "Export as PNG, PDF report, GPX track or a Google Maps link",
      "Full Arabic RTL interface with an English toggle and dark mode",
    ],
    highlights: [
      { value: "137K", label: "Intersections" },
      { value: "323K", label: "Road segments" },
      { value: "6", label: "Algorithms" },
      { value: "131", label: "Automated tests" },
    ],
    tags: ["Python", "PyQt6", "OSMnx", "NetworkX", "Folium", "SQLite", "pytest"],
    featured: true,
  },
  {
    id: "zapola",
    title: "Zapola Learning Platform",
    tagline: "Protected e-learning platform for engineering courses.",
    category: "Full-Stack Web App",
    kind: "web",
    cover: "/projects/zapola-cover.jpg",
    gallery: [
      "/projects/zapola-cover.jpg",
      "/projects/zapola-dsp.jpg",
      "/projects/zapola-algo.jpg",
      "/projects/zapola-embedded.jpg",
      "/projects/zapola-os.jpg",
    ],
    idea:
      "Course creators lose revenue when videos and PDFs leak. Zapola is an Arabic platform for Computer & Communications Engineering courses (DSP, Algorithms, Embedded Systems, OS and more) where only subscribed students can watch lessons and read files, and they can't easily download or share them.",
    features: [
      "Protected video player with seek-bar previews and on-request downloads",
      "Protected in-browser PDF viewer built on pdf.js",
      "Google Drive folders browsed inside the platform, without exposing Drive links",
      "Admin and editor dashboards with analytics and a login log",
      "Student sign-up and login with JWT and bcrypt-hashed passwords",
      "Telegram integration for admin notifications",
      "SEO-ready, installable PWA deployed on Vercel",
    ],
    tags: ["React", "Vite", "Node.js", "Express", "Supabase", "JWT", "Vercel"],
    links: { live: "https://zapola-acd.vercel.app/" },
  },
  {
    id: "system-controller",
    title: "System Controller",
    tagline: "Control a Windows laptop from anywhere, even from the lock screen.",
    category: "Remote Control · IoT",
    kind: "desktop",
    cover: "/projects/system-controller-cover.jpg",
    gallery: ["/projects/system-controller-cover.jpg"],
    idea:
      "A personal remote-control system made of three parts: a Windows agent running as SYSTEM, a desktop helper in the user session, and an always-on hub on an old Android tablet (Termux). From a password-protected web page or a Telegram bot you can wake the laptop, view and drive its screen, manage files and get alerts.",
    features: [
      "Wake-on-LAN, shutdown, restart, sleep and scheduled wake-ups",
      "Live screen streaming with mouse and keyboard control, including the Windows lock screen and UAC prompts",
      "File browser with upload/download, process manager, app launcher, volume and camera",
      "Telegram bot with live-location awareness: \"welcome home, turn the laptop on?\"",
      "Alerts for power state, high CPU temperature and logins",
      "Shared-key HMAC authentication and home-network-only firewall rules",
    ],
    tags: ["Python", "Win32 API", "Wake-on-LAN", "Termux", "Telegram Bot API", "HTTP Server"],
  },
  {
    id: "ai-face-lock",
    title: "AI Face Lock",
    tagline: "Locks the PC automatically when someone else sits in front of it.",
    category: "Computer Vision · Security",
    kind: "desktop",
    cover: "/projects/ai-lock-cover.jpg",
    gallery: ["/projects/ai-lock-cover.jpg"],
    idea:
      "Every few minutes the app looks through the webcam and checks that the person at the computer is an enrolled user. If it's a stranger, or nobody is there, it shows a warning, photographs the intruder and locks Windows. It is smart enough not to lock while you're rendering a video, uploading files or actively coding.",
    features: [
      "Face detection with YuNet and face recognition with SFace (OpenCV DNN)",
      "Multiple enrolled people, each stored as a face-embedding profile",
      "Blur and distance checks so only clear frames are judged",
      "Intruder snapshots with a review gallery for the owner",
      "Smart skip rules: video rendering, uploads, disk copies, or an active code editor",
      "Password-protected settings GUI and a background monitor process",
    ],
    tags: ["Python", "OpenCV", "YuNet", "SFace", "NumPy", "Tkinter", "Win32 API"],
  },
  {
    id: "order-tracker",
    title: "Order Tracker",
    tagline: "Orders, habits, study plan and exams in one desktop app with a live widget.",
    category: "Desktop App · Productivity",
    kind: "desktop",
    cover: "/projects/order-tracker-cover.jpg",
    gallery: ["/projects/order-tracker-cover.jpg"],
    idea:
      "Built for a freelance video editor who juggled client orders, daily routines and university at the same time. One Windows app tracks editing orders by month and status, scores daily habits with streaks and a leaderboard, plans study sessions and counts down to exams. A small always-on-top desktop widget shows today's progress at a glance.",
    features: [
      "Orders tab: status filters, monthly grouping, attached files and search",
      "Daily check-ins (prayers, gym, meals, habits) with score, streaks and a leaderboard",
      "Study schedule, progress tracking and exam countdowns with reminders",
      "Rounded, draggable desktop widget that auto-saves changes",
      "Cloud sync with Supabase plus a local SQLite store",
      "Self-updater that verifies RSA-signed release manifests",
      "Packaged as standalone .exe files with PyInstaller",
    ],
    tags: ["Python", "Tkinter", "Supabase", "SQLite", "RSA", "PyInstaller"],
  },
  {
    id: "quiz-app",
    title: "Quiz App",
    tagline: "Timed programming quizzes across six languages.",
    category: "Flutter Mobile App",
    kind: "mobile",
    cover: "/projects/quiz3.jpg",
    gallery: [
      "/projects/quiz1.jpg",
      "/projects/quiz3.jpg",
      "/projects/quiz2.jpg",
      "/projects/quiz4.jpg",
      "/projects/quiz5.jpg",
      "/projects/quiz6.jpg",
      "/projects/quiz7.jpg",
      "/projects/quiz8.jpg",
      "/projects/quiz9.jpg",
      "/projects/quiz11.jpg",
    ],
    idea:
      "A quick way to test your programming knowledge. Pick a language, answer 10 questions against the clock and see your score, then review every answer to learn from your mistakes.",
    features: [
      "Categories for Dart, Python, Java, C++, PHP and Kotlin",
      "10-minute countdown with a half-time alert",
      "Question navigator showing answered and remaining questions",
      "Submit confirmation, result ring with a grade, and answer review",
      "Personalised greeting from the player's name",
    ],
    tags: ["Flutter", "Dart", "Animations", "State Management"],
  },
  {
    id: "news-app",
    title: "Kabar News",
    tagline: "News app with trending stories, categories and a social profile.",
    category: "Flutter Mobile App",
    kind: "mobile",
    cover: "/projects/news6.jpg",
    gallery: [
      "/projects/news1.jpg",
      "/projects/news2.jpg",
      "/projects/news3.jpg",
      "/projects/news4.jpg",
      "/projects/news5.jpg",
      "/projects/news6.jpg",
      "/projects/news7.jpg",
      "/projects/news9.jpg",
      "/projects/news13.jpg",
      "/projects/news11.jpg",
      "/projects/news12.jpg",
    ],
    idea:
      "Kabar brings live headlines from NewsAPI into a clean dark-mode reader, with onboarding, user accounts, saved articles and a profile, so it feels like a real social news product rather than a plain feed.",
    features: [
      "Onboarding screens, email login and Google sign-in",
      "Trending story plus category tabs (Sports, Business, Technology...)",
      "Article search and saved bookmarks",
      "Explore tab with Unsplash image search and post creation",
      "Profile with followers and account settings",
    ],
    tags: ["Flutter", "REST API", "NewsAPI", "Google Sign-In", "Unsplash API"],
  },
];
