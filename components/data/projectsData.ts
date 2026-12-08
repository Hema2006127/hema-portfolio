export type ProjectKind = "desktop" | "web" | "mobile" | "embedded";
export type ProjectStatus = "completed" | "in-progress";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  category: string;
  kind: ProjectKind;
  status: ProjectStatus;
  /** AI / computer-vision work, shown under the "AI" filter. */
  ai?: boolean;
  /** Small label on the card image, e.g. "Graduation Project". */
  badge?: string;
  /** Card image (16:10 works best). */
  cover: string;
  /** Images shown in the details modal. */
  gallery: string[];
  /** "phone" shows the gallery inside a phone frame (portrait app screenshots). */
  screens?: "phone";
  /** The idea: what problem it solves and how. */
  idea: string;
  features: string[];
  highlights?: { value: string; label: string }[];
  tags: string[];
  links?: { live?: string; repo?: string; more?: { label: string; url: string }[] };
  /** Spans two grid columns on large screens. */
  wide?: boolean;
}

export const projectsData: Project[] = [
  {
    id: "eshara",
    title: "Eshara: AI Sign Language Bridge",
    tagline: "Real-time Arabic Sign Language ⇄ text and voice translator for the Deaf community.",
    category: "Graduation Project · AI + Mobile",
    kind: "mobile",
    status: "in-progress",
    ai: true,
    badge: "Graduation Project · Team Lead",
    wide: true,
    cover: "/projects/eshara-cover.jpg",
    gallery: [
      "/projects/eshara-cover.jpg",
      "/projects/eshara-camera.jpg",
      "/projects/eshara-avatar.jpg",
      "/projects/eshara-what.jpg",
      "/projects/eshara-architecture.jpg",
      "/projects/eshara-studio.jpg",
      "/projects/eshara-app.jpg",
      "/projects/eshara-landing.jpg",
      "/projects/eshara-prototype.jpg",
      "/projects/eshara-review.jpg",
    ],
    idea:
      "Millions of Deaf and hard-of-hearing people in the Arab world struggle to talk with a hearing majority that doesn't know sign language, and almost all sign-translation research targets American Sign Language, not Arabic. Eshara translates both ways: point the phone camera at a signing hand and it writes Arabic text live, or type or speak Arabic and an animated avatar signs it back. I lead the team and own the AI and backend: the data pipeline, model training and the inference server.",
    features: [
      "Sign → text: MediaPipe extracts 21 landmarks per hand (126 features) and a PyTorch network classifies 31 Arabic sign letters",
      "Text / voice → sign with an animated signing avatar, falling back to finger-spelling letter by letter",
      "30,400+ training samples collected by the team with a custom desktop collector app and a browser-based Data Studio",
      "FastAPI inference server in Docker on Railway, with word and sentence prediction and an AI chat assistant",
      "Flutter app with live camera translation, confidence bars, Kids Mode with guardian consent and emergency numbers",
      "Live Data Studio dashboard (Supabase Realtime) tracking every member's and every letter's progress",
      "Secured online model tester: the encrypted model runs in a serverless function, so the model file never reaches the browser",
    ],
    highlights: [
      { value: "93.3%", label: "Test accuracy" },
      { value: "31", label: "Arabic letters" },
      { value: "30.4K", label: "Samples collected" },
      { value: "126", label: "Landmark features" },
    ],
    tags: ["Python", "PyTorch", "MediaPipe", "FastAPI", "Flutter", "Supabase", "Docker", "Railway", "OpenCV", "Claude API"],
    links: {
      live: "https://ui-ux-eshara.vercel.app/",
      more: [
        { label: "Graduation Defense", url: "https://ashara-frontend-project-71uh.vercel.app/" },
        { label: "Progress Review", url: "https://eshara-progress-review.vercel.app/" },
        { label: "Data Studio", url: "https://ashara-admin-dashboard.vercel.app/" },
        { label: "App Prototype", url: "https://ui-ux-iota-seven.vercel.app/" },
      ],
    },
  },
  {
    id: "ai-face-lock",
    title: "AI Face Lock",
    tagline: "Locks the PC automatically when someone else sits in front of it.",
    category: "Computer Vision · Security",
    kind: "desktop",
    status: "completed",
    ai: true,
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
    id: "smart-route-planner",
    title: "Smart Route Planner",
    tagline: "Offline shortest-path navigation on Cairo's real road network.",
    category: "Algorithms Project · Desktop",
    kind: "desktop",
    status: "completed",
    wide: true,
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
  },
  {
    id: "smart-inventory",
    title: "Smart Inventory & Price Engine",
    tagline: "Multi-branch inventory with automatic, stock-driven pricing.",
    category: "Java Desktop · Team Lead",
    kind: "desktop",
    status: "completed",
    cover: "/projects/inventory-cover.jpg",
    gallery: [
      "/projects/inventory-cover.jpg",
      "/projects/inventory-architecture.jpg",
      "/projects/inventory-pricing.jpg",
      "/projects/inventory-clamps.jpg",
      "/projects/inventory-schema.jpg",
    ],
    idea:
      "Shops lose money in two ways: slow-moving stock ties up capital while its price stays fixed, and popular items keep selling at base price even when they're scarce. Branches also can't see the central warehouse stock in real time. This Java desktop system keeps the central store and its branches in sync and reprices products automatically from their stock levels. I led the 8-person EELU team that built it.",
    features: [
      "Dynamic pricing: +20% when stock drops below 10, −10% when it goes over 50",
      "Boundary clamps keep every price between 50% and 200% of its base price",
      "ACID-compliant UPSERT transactions sync stock between the central warehouse and branches",
      "One login, three apps: Admin dashboard, Branch POS terminal and a customer storefront (role-based access)",
      "Branch stock requests with a PENDING / APPROVED workflow",
      "Immutable price-history log and an order audit trail",
      "3-tier architecture (GUI / services / data access) with prepared statements against SQL injection",
    ],
    highlights: [
      { value: "3", label: "User roles" },
      { value: "6", label: "DB tables" },
      { value: "3", label: "Pricing algorithms" },
      { value: "8", label: "Team members" },
    ],
    tags: ["Java 17", "Swing", "FlatLaf", "SQL Server", "JDBC", "JUnit 5", "Maven"],
    links: { more: [{ label: "Technical Defense", url: "https://prs-adsw-i7im.vercel.app/" }] },
  },
  {
    id: "zapola",
    title: "Zapola Learning Platform",
    tagline: "Protected e-learning platform for engineering courses.",
    category: "Full-Stack Web App",
    kind: "web",
    status: "completed",
    wide: true,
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
    id: "fusion-mesotherapy",
    title: "Fusion Mesotherapy Store",
    tagline: "Bilingual online store and admin dashboard for a skincare brand.",
    category: "E-commerce · Client Project",
    kind: "web",
    status: "completed",
    wide: true,
    cover: "/projects/fusion-cover.jpg",
    gallery: [
      "/projects/fusion-cover.jpg",
      "/projects/fusion-collection.jpg",
      "/projects/fusion-product.jpg",
      "/projects/fusion-featured.jpg",
    ],
    idea:
      "A real mesotherapy and aesthetics brand needed its own store, and a way to run it without calling a developer. The storefront is a fast static site backed by Supabase. A full admin dashboard manages products, prices, orders, delivery zones, discounts and every text on the site, and order totals are always recalculated on the server.",
    features: [
      "Storefront with hero carousel, categories, product pages, quick view, cart and checkout (EGP)",
      "Admin dashboard: orders, products, categories, delivery zones, discounts, site texts and newsletter",
      "Server-side place_order() recalculates every price and delivery fee, so totals can't be tampered with",
      "Row-level security: only users in the admins table can change data",
      "Arabic / English with full RTL layout, plus light and dark themes",
      "SEO and PWA basics: sitemap, robots.txt and web manifest",
    ],
    tags: ["JavaScript", "Supabase", "PostgreSQL", "Row-Level Security", "i18n", "PWA"],
    links: { live: "https://fusionmesotherapy.org/" },
  },
  {
    id: "stockpilot",
    title: "StockPilot",
    tagline: "Inventory, orders and profit tracking SaaS for small online shops.",
    category: "SaaS Web App",
    kind: "web",
    status: "completed",
    cover: "/projects/stockpilot-cover.jpg",
    gallery: ["/projects/stockpilot-cover.jpg"],
    idea:
      "Small shops that sell through Instagram and WhatsApp usually track stock and orders in spreadsheets. StockPilot gives each business its own workspace (multi-tenant) to manage products, stock, orders, customers and suppliers, and shows real sales and profit on a dashboard.",
    features: [
      "Multi-tenant SaaS: every business signs up and gets its own isolated data",
      "Dashboard with total sales, total profit and net profit after expenses",
      "Products, inventory, orders and order tracking, plus purchase requests and returns",
      "Customers (with WhatsApp and Instagram links), suppliers and expenses",
      "Quick-reply templates for answering customers faster",
      "Excel and PDF export, English / Arabic interface",
    ],
    tags: ["JavaScript", "Supabase", "Supabase Auth", "i18n", "Vercel"],
    links: { live: "https://stock-oinkk.vercel.app/" },
  },
  {
    id: "nexbank",
    title: "NEXBANK Smart Service Hub",
    tagline: "Bank branch queue, appointment booking and staff portal.",
    category: "Full-Stack Web App",
    kind: "web",
    status: "completed",
    cover: "/projects/nexbank-cover.jpg",
    gallery: ["/projects/nexbank-cover.jpg", "/projects/nexbank-portal.jpg"],
    idea:
      "Bank branches lose time to crowded halls and paper tickets. NEXBANK lets customers take a queue number or book an appointment from their phone and track their turn live, while managers, supervisors and tellers each get their own portal to serve the queue.",
    features: [
      "Customer portal: choose a branch and service, take a number and track it with a QR code",
      "Appointment booking by branch, service, date and time slot",
      "Priority queue for elderly, disabled and VIP customers",
      "Live queue display screen and service ratings",
      "Role-based staff login: Manager, Branch Supervisor and Teller",
      "Arabic / English, light and dark themes, and mini-games while you wait",
    ],
    tags: ["Node.js", "Express", "REST API", "JavaScript", "Vercel"],
    links: { live: "https://smart-service-hub-seven.vercel.app/" },
  },
  {
    id: "system-controller",
    title: "System Controller",
    tagline: "Control a Windows laptop from anywhere, even from the lock screen.",
    category: "Remote Control · IoT",
    kind: "desktop",
    status: "completed",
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
    id: "ipc-chat",
    title: "Dual-IPC Chat Systems",
    tagline: "Two multi-user chat apps that show how operating systems share data between processes.",
    category: "Operating Systems · C++ / Qt",
    kind: "desktop",
    status: "completed",
    cover: "/projects/os-chat-cover.jpg",
    gallery: ["/projects/os-chat-cover.jpg"],
    idea:
      "Threads, mutexes and semaphores are hard to picture from slides. This OS project turns them into two working chat apps. System A is a client/server chat over TCP sockets with one thread per client. System B has no server at all: processes share one chat room in POSIX shared memory, protected by a readers-writers lock built from three semaphores. A benchmark then compares the two approaches.",
    features: [
      "TCP chat server with a thread per client, a mutex-protected client list and a timestamped log",
      "Serverless shared-memory chat (shm_open / mmap) with a starvation-free readers-writers lock",
      "Qt 6 GUI clients with an online-users list; also works across two machines",
      "Live \"OS Inspector\" tab: readers inside, semaphore state, max write wait and thread count",
      "Crashed peers are detected and cleaned up automatically",
      "fork()-based benchmark: 20,000 ping-pongs for latency and 200,000 verified messages for throughput, exported to CSV",
    ],
    tags: ["C++17", "Qt 6", "POSIX Threads", "Shared Memory", "Semaphores", "TCP Sockets", "CMake", "Linux"],
  },
  {
    id: "order-tracker",
    title: "Order Tracker",
    tagline: "Orders, habits, study plan and exams in one desktop app with a live widget.",
    category: "Desktop App · Productivity",
    kind: "desktop",
    status: "completed",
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
    id: "teamtrack",
    title: "TeamTrack PRO",
    tagline: "Attendance and weekly-task dashboard for a large graduation team.",
    category: "Web Dashboard",
    kind: "web",
    status: "completed",
    cover: "/projects/teamtrack-cover.jpg",
    gallery: ["/projects/teamtrack-cover.jpg"],
    idea:
      "Running a large graduation team across AI, backend, mobile, web and security tracks means a lot of sessions and tasks to follow up. TeamTrack PRO records attendance for every session and tracks each track's weekly tasks, with a public view-only mode so supervisors and members can check progress any time.",
    features: [
      "Attendance per session: present, late, excused and absent",
      "Charts for attendance over time, by member and by specialization",
      "Automatic list of members below the 75% attendance threshold",
      "Weekly tasks and to-dos per track with completion progress",
      "Upcoming sessions schedule",
      "Staff sign-in for editing and a view-only mode for everyone else",
    ],
    tags: ["JavaScript", "Charts", "Dashboard", "Vercel"],
    links: { live: "https://graduation-project-team-track.vercel.app/" },
  },
  {
    id: "youssef-portfolio",
    title: "Cinematic Film Editor Portfolio",
    tagline: "Luxury bilingual portfolio for a wedding film editor, with a built-in CMS.",
    category: "Web · Client Project",
    kind: "web",
    status: "completed",
    cover: "/projects/youssef-cover.jpg",
    gallery: ["/projects/youssef-cover.jpg", "/projects/youssef-contact.jpg"],
    idea:
      "A wedding film editor needed a high-end showcase he could update himself, without a developer. The site has a \"Cinematic Noir\" look (black and champagne gold) and an ivory light mode. A password-protected admin studio edits every section and publishes changes instantly through a serverless API.",
    features: [
      "YouTube film gallery with lazy-loaded players, a modal and an auto-scrolling video marquee",
      "Before / after colour-grading comparison slider",
      "Admin CMS for hero, films, services, stats, testimonials and contacts, with JSON backup and restore",
      "Serverless API on Vercel with timing-safe password checks, storing content in Upstash Redis",
      "Arabic / English with real RTL, plus dark and light themes",
      "Hero video loop and scroll animations with Framer Motion",
    ],
    tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "Vercel Functions", "Upstash Redis"],
  },
  {
    id: "smart-parking",
    title: "Smart Parking Garage",
    tagline: "Arduino garage that counts cars and controls barriers automatically.",
    category: "Embedded Systems · Arduino",
    kind: "embedded",
    status: "in-progress",
    cover: "/projects/parking-cover.jpg",
    gallery: ["/projects/parking-cover.jpg"],
    idea:
      "A garage needs to know how many spaces are free and must stop cars from entering when it's full. Ultrasonic sensors at the entry and exit lanes detect vehicles, each lane runs its own state machine, and the system opens the servo barriers, updates the count and shows the status on an LCD and coloured LEDs. The real firmware is tested automatically in an AVR emulator.",
    features: [
      "Two HC-SR04 sensors with debouncing to avoid false counts",
      "Separate entry and exit state machines; the count never goes below 0 or over capacity",
      "Servo barriers, green / yellow / red availability LEDs through a 74HC595 shift register",
      "16x2 I2C LCD status screen and non-blocking buzzer alerts",
      "Automated tests that run the compiled firmware in the avr8js emulator",
      "Coming next: keypad admin menu and saving settings to EEPROM",
    ],
    tags: ["Arduino C++", "HC-SR04", "Servo", "I2C LCD", "74HC595", "Wokwi", "avr8js"],
  },
  {
    id: "telegram-archiver",
    title: "Telegram Group Archiver",
    tagline: "One safe command that cleans up your Telegram chat list.",
    category: "Automation · Python CLI",
    kind: "desktop",
    status: "completed",
    cover: "/projects/telegram-archiver-cover.jpg",
    gallery: ["/projects/telegram-archiver-cover.jpg"],
    idea:
      "Heavy Telegram users end up with a chat list buried under groups. This tool signs in to your own account through the Telegram API and moves only groups into the archive. Private chats, bots and channels are left alone, and no message is ever read or deleted.",
    features: [
      "Preview mode by default; --apply asks you to type ARCHIVE before changing anything",
      "Precise filters for basic groups, supergroups and forums",
      "--channels mode mutes channels forever and archives them",
      "Sign in by QR code or phone code with 2FA",
      "Verifies the result, writes a private JSON report and respects Telegram rate limits",
      "Unit tests and an Arabic README",
    ],
    tags: ["Python", "Telethon", "asyncio", "MTProto API"],
  },
  {
    id: "quiz-app",
    title: "Quiz App",
    tagline: "Timed programming quizzes across six languages.",
    category: "Flutter Mobile App",
    kind: "mobile",
    status: "completed",
    screens: "phone",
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
    status: "completed",
    screens: "phone",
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

/** Smaller live deployments, listed as links under the project grid. */
export const moreDeployments: { title: string; description: string; url: string }[] = [
  { title: "Frame & Aisle", description: "Wedding video studio manager", url: "https://copiolat-tracking-editor-mqtj.vercel.app/" },
  { title: "DuoTrack", description: "Gym progress tracker", url: "https://tracking-gym-silk.vercel.app/" },
];
