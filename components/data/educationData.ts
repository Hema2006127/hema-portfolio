export interface Education {
  title: string;
  institution: string;
  logo: string; // path inside /public, e.g. /iti.jpg
  duration: string;
  description: string;
  isCompleted: boolean;
}

export const educationData: Education[] = [
  {
    title: "Bachelor of Computer Science",
    institution: "Egyptian E-Learning University (EELU)",
    logo: "/eelu.jpg",
    duration: "2020 — Present",
    description:
      "Specializing in Software Engineering, with strong foundations in algorithms, data structures and computer systems. Graduation project: Eshara, an AI Arabic sign-language translator, where I lead the team and build the AI and backend.",
    isCompleted: false,
  },
  {
    title: "Cross-Platform Mobile App Developer",
    institution: "Digital Egypt Pioneers Initiative (DEPI) · MCIT",
    logo: "/depi.jpg",
    duration: "Nov 2025 — Jul 2026",
    description:
      "Ministry-sponsored software development track focused on building production-ready cross-platform mobile apps with Flutter. Graduation project: Eshara (Team Lead). Certificate of Achievement.",
    isCompleted: true,
  },
  {
    title: "Business English Track (Round 4)",
    institution: "Digital Egypt Pioneers Initiative (DEPI) · SYE English Community",
    logo: "/depi.jpg",
    duration: "Nov 2025 — Jul 2026",
    description:
      "Professional communication for the workplace: meetings, presentations, emails and business writing. Certificate of Completion.",
    isCompleted: true,
  },
  {
    title: "Mobile App Development (Flutter) Track",
    institution: "Information Technology Institute (ITI)",
    logo: "/iti.jpg",
    duration: "2024",
    description:
      "Intensive training on Flutter, Dart, state management (Bloc/Riverpod) and clean architecture principles.",
    isCompleted: true,
  },
];
