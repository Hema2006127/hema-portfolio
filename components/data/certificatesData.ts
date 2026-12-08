export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  program: string;
  date: string;
  image: string;
  skills: string[];
}

export const certificatesData: Certificate[] = [
  {
    id: "depi-mobile",
    title: "Cross-Platform Mobile App Developer",
    issuer: "Digital Egypt Pioneers Initiative (DEPI) · MCIT Egypt",
    program: "Software Development Track · Certificate of Achievement",
    date: "Nov 2025 – Jul 2026",
    image: "/certificates/depi-mobile.jpg",
    skills: ["Flutter", "Dart", "Cross-Platform", "Mobile Architecture"],
  },
  {
    id: "depi-english",
    title: "Business English Track",
    issuer: "Digital Egypt Pioneers Initiative (DEPI) · MCIT Egypt",
    program: "Round 4 · Delivered by SYE English Community",
    date: "Nov 2025 – Jul 2026",
    image: "/certificates/depi-business-english.jpg",
    skills: ["Business Communication", "Presentations", "Professional Writing"],
  },
];
