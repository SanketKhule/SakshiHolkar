export const profile = {
  name: "Sakshi Bhausaheb Holkar",
  shortName: "Sakshi Holkar",
  role: "Software Developer",
  location: "Chhatrapati Sambhajinagar, Maharashtra",
  email: "sakshiholkar05@gmail.com",
  phoneDisplay: "+91 95450 22957",
  phoneHref: "tel:+919545022957",
  linkedinUrl: "https://www.linkedin.com/in/sakshi-holkar-635a91419",
  linkedinDisplay: "sakshi-holkar-635a91419",
  resumeUrl: "/Sakshi-Holkar-Resume.pdf",
  summary: [
    "Software developer with a strong interest in technology and application development. I enjoy solving real-world problems through practical projects, from a hospital emergency management system to interactive finance dashboards.",
    "A quick learner with solid problem-solving skills and a willingness to pick up new technologies. I'm looking for an entry-level software developer opportunity where I can apply my knowledge and grow professionally.",
  ],
  stats: [
    { value: "7.37", label: "BCA CGPA" },
    { value: "2", label: "Projects built" },
    { value: "4", label: "Certifications" },
    { value: "3", label: "Languages" },
  ],
  languages: ["Hindi", "Marathi", "English"],
  interests: ["Learning new technologies", "Photography"],
} as const;

export type SkillGroup = {
  title: string;
  icon:
    | "code"
    | "chart"
    | "analytics"
    | "database"
    | "libraries"
    | "tools"
    | "core";
  skills: string[];
  wide?: boolean;
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming",
    icon: "code",
    skills: ["Python (Basic)"],
  },
  {
    title: "Data Visualization",
    icon: "chart",
    skills: ["Power BI", "Tableau"],
  },
  {
    title: "Data Analytics",
    icon: "analytics",
    skills: ["Data analysis fundamentals", "Statistical concepts"],
  },
  {
    title: "Databases",
    icon: "database",
    skills: ["MySQL", "PostgreSQL", "MongoDB"],
  },
  {
    title: "Python Libraries",
    icon: "libraries",
    skills: ["Pandas", "NumPy"],
  },
  {
    title: "Productivity Tools",
    icon: "tools",
    skills: ["MS Excel", "PowerPoint"],
  },
  {
    title: "Core Computer Science",
    icon: "core",
    wide: true,
    skills: [
      "Object-Oriented Programming",
      "DBMS",
      "Data Structures & Algorithms",
      "Operating System Fundamentals",
      "Computer Networking",
    ],
  },
];

export type Project = {
  index: string;
  title: string;
  tagline: string;
  stack: string[];
  summary: string;
  highlights: string[];
  visual: "dashboard" | "records";
};

export const projects: Project[] = [
  {
    index: "01",
    title: "Bajaj Finance — Performance Dashboard",
    tagline: "Financial performance at a glance",
    stack: ["Power BI", "Excel"],
    summary:
      "A dashboard project that presents financial performance information in a clear, visual format for quick review and comparison.",
    highlights: [
      "Used charts, visuals, and key performance indicators to support quick review of business data.",
      "Focused on making information easier to understand and compare for data-driven decisions.",
    ],
    visual: "dashboard",
  },
  {
    index: "02",
    title: "Hospital Emergency Management System",
    tagline: "Automated emergency patient records",
    stack: ["Python", "Tkinter", "OpenPyXL", "Excel"],
    summary:
      "A desktop application that registers and manages emergency patient records, reducing manual paperwork and keeping data easily accessible.",
    highlights: [
      "Developed a desktop application using Python and Tkinter to register and manage emergency patient records.",
      "Used OpenPyXL to read and write patient information in Excel files.",
      "Automated record management to reduce manual paperwork and make data easily accessible.",
    ],
    visual: "records",
  },
];

export type EducationItem = {
  degree: string;
  institute: string;
  year?: string;
  score: string;
};

export const education: EducationItem[] = [
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institute: "Kohinoor Arts, Commerce & Science College, Khultabad",
    year: "2026",
    score: "CGPA 7.37",
  },
  {
    degree: "Higher Secondary Certificate (12th)",
    institute: "New High School & Junior College, Gadana",
    score: "73%",
  },
  {
    degree: "Secondary School Certificate (10th)",
    institute: "New High School, Gadana",
    score: "77%",
  },
];

export type Certification = {
  title: string;
  issuer: string;
};

export const certifications: Certification[] = [
  { title: "Python Certification", issuer: "Simplilearn" },
  { title: "Python", issuer: "SkillUp" },
  { title: "Prompt Engineering", issuer: "IBM" },
  { title: "Database Learning", issuer: "LinkedIn Learning" },
];

export const areasOfInterest = [
  "Data analytics and interpretation",
  "Data visualization and reporting",
  "Working with spreadsheets and databases",
  "Database management and SQL",
  "Data cleaning and processing",
];
