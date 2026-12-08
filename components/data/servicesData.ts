export type Service = {
  id: string;
  title: string;
  description: string;
  features: string[];
  icon: string;
};

export const servicesData: Service[] = [
  {
    id: "mobile-development",
    title: "Mobile App Development",
    description: "Building scalable, high-performance mobile applications from concept to deployment.",
    features: [
      "Flutter Cross-Platform Apps",
      "Android & iOS Deployment",
      "App Store & Play Store Publishing",
      "Performance Optimization",
    ],
    icon: "mobile", // ✅ شغال (موجود في الماب)
  },
  {
    id: "desktop-automation",
    title: "Desktop Apps, Automation & AI",
    description: "Python tools that automate real workflows, from desktop apps to computer vision.",
    features: [
      "Windows Desktop Apps (PyQt6 / Tkinter)",
      "Computer Vision with OpenCV",
      "Bots & Remote-Control Systems",
      "Packaging & Auto-Updates (.exe)",
    ],
    icon: "development",
  },
  {
    id: "web-development",
    title: "Full-Stack Web Development",
    description: "Fast, secure web platforms with modern React front-ends and Node.js APIs.",
    features: [
      "React / Next.js Front-Ends",
      "Node.js & Express APIs",
      "Auth, Dashboards & Analytics",
      "Deployment on Vercel",
    ],
    icon: "web",
  },
  {
    id: "app-architecture",
    title: "App Architecture & System Design",
    description: "Designing clean, maintainable, and scalable application structures for long-term growth.",
    features: [
      "Clean Architecture",
      "SOLID Principles",
      "State Management Setup (Bloc / Provider)",
      "Scalable Project Structure",
    ],
    icon: "architecture", // 👈 عدلتها من "Layers" لـ "architecture" عشان تطابق الـ Map
  },
  {
    id: "backend-integration",
    title: "Backend & API Integration",
    description: "Connecting applications with backend systems and real-time services.",
    features: [
      "REST API Integration",
      "Firebase (Auth, Firestore)",
      "Push Notifications",
      "Secure Authentication Systems",
    ],
    icon: "backend", // ✅ شغال (موجود في الماب)
  },
  {
    id: "ui-ux",
    title: "UI Implementation & Animations",
    description: "Crafting pixel-perfect interfaces with smooth animations and modern UX principles.",
    features: [
      "Responsive Layouts",
      "Custom Animations",
      "Micro-Interactions",
      "UX Optimization",
    ],
    icon: "ui", // ✅ شغال (موجود في الماب باسم ui و ui-ux)
  },
];