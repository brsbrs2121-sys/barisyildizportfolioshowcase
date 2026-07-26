export interface Project {
  id: string;
  name: string;
  company?: string;
  description: string;
  technologies: string[];
  year: string;
  liveUrl?: string;
  githubUrl?: string;
  storeUrl?: string;
  appStoreUrl?: string;
  googlePlayUrl?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "hasan-ongen",
    name: "Hasan Ongen Mobile Application",
    company: "Hasan Ongen Beauty Saloon",
    description: "Developed a cross-platform mobile application. Implemented Firebase Authentication and user management. Built responsive user interfaces and application workflows. Published the application on both App Store and Google Play.",
    technologies: ["React", "Capacitor", "Firebase Auth", "Firestore", "Swift", "Tailwind CSS"],
    year: "2025",
    appStoreUrl: "https://apps.apple.com/tr/app/hasan-%C3%B6ngen/id6755895288?l=tr",
    googlePlayUrl: "https://play.google.com/store/apps/details?id=com.hasanongen.barber"
  },
  {
    id: "voidygames",
    name: "VoidyGames Platform",
    company: "VoidyGameStudio",
    description: "Developed frontend components for an online gaming platform. Built responsive layouts and integrated backend services.",
    technologies: ["React", "Tailwind CSS", "Motion", "REST APIs"],
    year: "2026",
    liveUrl: "https://voidygames.com"
  },
  {
    id: "zazagutter",
    name: "ZazaGutter Website",
    company: "ZazagutterLLC",
    description: "Developed a responsive business website. Improved usability and mobile compatibility.",
    technologies: ["React", "HTML5", "CSS3", "JavaScript"],
    year: "2026",
    liveUrl: "https://zazagutter.com"
  },
  {
    id: "gs-gutter",
    name: "GS Gutter Website",
    company: "GsGutterLLC",
    description: "Developed a corporate website focused on responsive design. Optimized layout and user experience.",
    technologies: ["React", "Tailwind CSS", "Responsive Design"],
    year: "2026",
    liveUrl: "https://gsgutter.com"
  },
  {
    id: "luckybite",
    name: "NewMarketplaceApp",
    description: "Developing a high-performance marketplace and listing platform featuring secure multi-tier user authentication, dynamic listing workflows, and customized user roles. Building a scalable, secure cloud-based backend infrastructure.",
    technologies: ["React", "Firebase Auth", "Firestore", "Node.js", "Express"],
    year: "Ongoing"
  }
];

export const SKILLS: string[] = [
  "JavaScript",
  "React",
  "Node.js",
  "Firebase",
  "Java",
  "Swift",
  "Git",
  "Express",
  "HTML",
  "CSS",
  "Capacitor",
  "REST APIs"
];

export const CONTACT = {
  email: "brsbrs2121@gmail.com",
  
  linkedin: "https://www.linkedin.com/in/brsyldz",
  github: "https://github.com/brsbrs2121-sys",
  resumeUrl: "#resume"
};
