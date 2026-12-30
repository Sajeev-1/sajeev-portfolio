/**
 * Single source of truth for all portfolio content.
 * Everything here comes from the CV. Edit this file to update the site.
 */

export const profile = {
  name: "Nanthakumar Sajeevan",
  firstName: "Nanthakumar",
  lastName: "Sajeevan",
  initials: "NS",
  role: "Software Engineer Undergraduate Intern",
  location: "Sri Lanka",
  email: "sajeesajee621@gmail.com",
  linkedin: "https://www.linkedin.com/in/sajeevan-nanthakumar",
  linkedinHandle: "sajeevan-nanthakumar",
  github: "https://github.com/Sajeev-1",
  githubHandle: "Sajeev-1",
  cv: "/Nanthakumar_Sajeevan_CV.pdf",
  /** Rotating lines in the hero typewriter. */
  roles: [
    "Software Engineering Intern",
    "Full-Stack Developer",
    "React & Next.js Engineer",
    "NestJS & Node.js Builder",
  ],
  intro:
    "IT undergraduate at SLIIT building full-stack web applications with React, Next.js, NestJS and TypeScript, from finance ERPs to multi-view task platforms.",
  objective:
    "Motivated and enthusiastic Software Engineering Intern with a strong foundation in software development, programming, and problem-solving. Eager to apply technical knowledge to real-world projects, develop practical skills, and gain industry experience. A quick learner with good teamwork, communication, and analytical skills, passionate about learning new technologies and building efficient software solutions.",
  traits: [
    "Quick learner",
    "Team player",
    "Clear communicator",
    "Analytical thinker",
    "Problem solver",
  ],
} as const;

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "awards", label: "Awards" },
  { id: "contact", label: "Contact" },
] as const;

export const stats = [
  { value: 3, suffix: "", prefix: "", label: "Full-stack projects" },
  { value: 30, suffix: "+", prefix: "", label: "Technologies" },
  { value: 6, suffix: "", prefix: "", label: "Skill domains" },
  { value: 1, suffix: "st", prefix: "", label: "Place, Yarl Geek Challenge Jr." },
] as const;

export type SkillCategory = {
  id: "languages" | "frontend" | "backend" | "databases" | "tools" | "concepts";
  title: string;
  blurb: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    blurb: "Typed and dynamic languages across the stack.",
    items: ["JavaScript", "TypeScript", "Java", "Python", "PHP"],
  },
  {
    id: "frontend",
    title: "Frontend",
    blurb: "Responsive, accessible interfaces.",
    items: ["HTML5", "CSS3", "React.js", "Next.js", "Tailwind CSS", "Bootstrap"],
  },
  {
    id: "backend",
    title: "Backend",
    blurb: "APIs and server-side architecture.",
    items: ["Node.js", "Laravel", "Nest.js", "Express.js", "Spring Boot", "RESTful APIs"],
  },
  {
    id: "databases",
    title: "Databases",
    blurb: "Relational, document and realtime stores.",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Firebase", "Supabase"],
  },
  {
    id: "tools",
    title: "Developer Tools & AI",
    blurb: "AI-assisted workflows and version control.",
    items: [
      "Claude",
      "Cursor",
      "GitHub Copilot",
      "Windsurf",
      "Git",
      "GitHub",
      "GitLab",
      "VS Code",
      "Postman",
      "npm",
      "pnpm",
    ],
  },
  {
    id: "concepts",
    title: "Software Engineering",
    blurb: "Principles behind maintainable software.",
    items: [
      "Object-Oriented Programming",
      "Data Structures & Algorithms",
      "SDLC",
      "MVC Architecture",
      "Agile Methodology",
      "Debugging",
    ],
  },
];

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  category: string;
  summary: string;
  tools: string[];
  features: string[];
  highlights: string[];
  preview: "erp" | "kanban" | "map";
  /** Gradient used by the project's preview and accents. */
  gradient: string;
  github?: string;
  live?: string;
};

export const projects: Project[] = [
  {
    slug: "finance-erp",
    title: "Finance Company ERP",
    subtitle: "Lending, Accounting & HR System",
    date: "Dec 2026",
    category: "Full-Stack · Enterprise",
    summary:
      "A modular monorepo ERP (NestJS REST API + React PWA) for a Sri Lankan finance company, covering lending lifecycles, double-entry accounting and HR/payroll workflows.",
    tools: [
      "NestJS 12",
      "React 19",
      "TypeScript",
      "MongoDB Atlas",
      "Tailwind CSS",
      "shadcn/ui",
      "TanStack Query",
      "Vitest",
      "Docker",
    ],
    features: ["Argon2id + RBAC", "Double-entry ledger", "Maker-checker approvals", "Unit + e2e tests"],
    highlights: [
      "Developed a modular monorepo ERP (NestJS REST API and React PWA) for a Sri Lankan finance company supporting lending lifecycles, double-entry accounting, and HR/payroll workflows.",
      "Implemented Argon2id password hashing, rotating HttpOnly SameSite=Strict refresh tokens, and RBAC permissions for secure authentication and tiered maker-checker approvals, achieving strict session and authorization controls.",
      "Created an accounting core with chart of accounts, journal vouchers, fiscal periods, trial balance, P&L, balance sheet, and general ledger reporting, ensuring accurate financial tracking.",
      "Applied MongoDB Atlas multi-document transactions and automated Vitest unit and e2e test suites to validate data integrity across loan disbursements, repayments, and payroll postings.",
    ],
    preview: "erp",
    github: "https://github.com/Sajeev-1/ERP-finance",
    gradient: "from-violet-500 via-fuchsia-500 to-indigo-500",
  },
  {
    slug: "tc-ticketing",
    title: "TC Ticketing Tool",
    subtitle: "Asana-Style Task Platform",
    date: "Aug 2026",
    category: "Frontend · Productivity",
    summary:
      "A multi-view ticketing and task-management app (List, Kanban, Calendar, Timeline/Gantt and Analytics) that streamlines team project tracking and workflow visibility.",
    tools: [
      "React 18",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "shadcn/ui",
      "Zustand",
      "dnd-kit",
      "TipTap",
      "Recharts",
      "jsPDF",
      "SheetJS",
    ],
    features: ["5 synced views", "Drag & drop", "Rich-text editor", "PDF & Excel export"],
    highlights: [
      "Developed a full-featured, multi-view ticketing and task-management web application (List, Kanban Board, Calendar, Timeline/Gantt, and Analytics Dashboard) to streamline team project tracking and workflow visibility.",
      "Implemented drag-and-drop task prioritization and section management using dnd-kit alongside persistent client-side state management with Zustand, achieving seamless real-time UI updates across views.",
      "Created a rich-text task editor and interactive detail drawer using TipTap and Radix UI, ensuring structured collaboration with mentions, checklists, tables, and deep-linked task URLs.",
      "Applied Recharts data visualizations and jsPDF / SheetJS export utilities to analyze project burn-up, team workload, and priority distribution while enabling one-click PDF and Excel reporting.",
    ],
    preview: "kanban",
    github: "https://github.com/Sajeev-1/asana-ticketing",
    gradient: "from-cyan-500 via-sky-500 to-blue-600",
  },
  {
    slug: "nilam-realty",
    title: "Nilam Realty Holdings",
    subtitle: "Property Management Platform",
    date: "Jul 2026",
    category: "Full-Stack · Real Estate",
    summary:
      "A full-stack property listing and inquiry platform with fast server-rendered pages, secure media uploads and interactive maps for exploring locations.",
    tools: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Supabase",
      "AWS S3",
      "Google Maps API",
      "React Hook Form",
      "Zod",
      "Framer Motion",
    ],
    features: ["Server-side rendering", "S3 presigned uploads", "Geospatial maps", "Typed forms"],
    highlights: [
      "Developed a full-stack property listing and inquiry platform, achieving fast server-rendered page loads and seamless client navigation.",
      "Implemented AWS S3 presigned media upload pipelines, processing high-resolution property image and document assets securely.",
      "Created interactive geospatial map visualizations with @vis.gl/react-google-maps for exploring property locations and surrounding neighborhoods.",
      "Developed modular form and authentication components with React Hook Form, Zod, and Supabase SSR for easy integration with backend data and storage services.",
    ],
    preview: "map",
    github: "https://github.com/Sajeev-1/Nilam-Realty",
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
  },
];

export type EducationItem = {
  institution: string;
  qualification: string;
  detail?: string;
  period: string;
  location: string;
  current?: boolean;
  icon: "university" | "diploma" | "school";
};

export const education: EducationItem[] = [
  {
    institution: "Sri Lanka Institute of Information Technology",
    qualification: "BSc (Hons) in Information Technology",
    detail: "Specializing in Information Technology",
    period: "2023 – Present",
    location: "Colombo, Sri Lanka",
    current: true,
    icon: "university",
  },
  {
    institution: "IDM Nations Campus",
    qualification: "Diploma in English",
    period: "Sep 2022",
    location: "Vavuniya, Sri Lanka",
    icon: "diploma",
  },
  {
    institution: "Vavuniya Tamil Madhya Maha Vidyalayam",
    qualification: "G.C.E. Advanced Level, Physical Science Stream",
    detail: "G.C.E. Ordinary Level",
    period: "Aug 2019",
    location: "Vavuniya, Sri Lanka",
    icon: "school",
  },
];

export const awards = [
  {
    title: "Yarl Geek Challenge Junior",
    result: "First Place & Winner",
    organization: "Yarl IT Hub",
    year: "2023",
  },
] as const;
