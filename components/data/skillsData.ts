export type Skill = {
  name: string;
  level: number;
};

export type SkillCategory = {
  category: string;
  skills: Skill[];
};

export const skillsData: SkillCategory[] = [
  {
    category: "Mobile Development",
    skills: [
      { name: "Flutter", level: 90 },
      { name: "Dart", level: 85 },
      { name: "State Management (Bloc / Provider)", level: 80 },
      { name: "Responsive UI & Animations", level: 85 },
    ],
  },
  {
    category: "Python, Desktop & AI",
    skills: [
      { name: "Python", level: 88 },
      { name: "PyQt6 / Tkinter", level: 82 },
      { name: "OpenCV & Computer Vision", level: 72 },
      { name: "Automation & Win32 API", level: 78 },
    ],
  },
  {
    category: "Web & Backend",
    skills: [
      { name: "React / Next.js", level: 78 },
      { name: "Node.js & Express", level: 75 },
      { name: "REST APIs", level: 88 },
      { name: "Tailwind CSS", level: 80 },
    ],
  },
  {
    category: "Data & Cloud",
    skills: [
      { name: "Firebase", level: 82 },
      { name: "Supabase", level: 78 },
      { name: "SQLite / SQL", level: 78 },
      { name: "Vercel Deployment", level: 75 },
    ],
  },
  {
    category: "CS Foundations & Tools",
    skills: [
      { name: "Algorithms & Data Structures", level: 85 },
      { name: "Clean Architecture & SOLID", level: 82 },
      { name: "Git & GitHub", level: 85 },
      { name: "Testing (pytest)", level: 72 },
    ],
  },
  {
    category: "Soft Skills",
    skills: [
      { name: "Problem Solving", level: 90 },
      { name: "Business English", level: 82 },
      { name: "Teamwork", level: 85 },
      { name: "Time Management", level: 80 },
    ],
  },
];
