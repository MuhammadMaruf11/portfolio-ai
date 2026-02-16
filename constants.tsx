import { Stat, Project, TechCategory, Experience, Education } from "./types";

export const BIO =
  "I am a self-taught Software Developer with 3+ years of professional experience. My journey started with a deep curiosity for how things work on the web, which evolved into a career specialized in modern JavaScript frameworks and performance-critical systems. I believe in clean code, rigorous testing, and building interfaces that don't just look good, but solve real business problems. Whether it's leading a team through complex AI-assisted workflows or fine-tuning the last byte of a production bundle, I bring ownership and precision to every project.";

export const SOFT_SKILLS = [
  "Innovative",
  "Problem-Solver",
  "Communicative",
  "Detail-Oriented",
  "Continuous Learner",
  "Passionate",
];

export const EDUCATION: Education[] = [
  {
    title: "Higher Secondary Certificate",
    institution: "Khilgaon Ideal College",
    date: "2015",
  },
  { title: "JavaScript Specialist", institution: "EDUCBA", date: "April 2022" },
  {
    title: "Responsive Web Design",
    institution: "FreeCodeCamp",
    date: "March 2025",
  },
  { title: "Master HTML & CSS", institution: "Udemy", date: "December 2023" },
];

export const STATS: Stat[] = [
  {
    label: "Total Jobs",
    value: "5+",
    description: "Professional Roles",
    icon: "Briefcase",
  },
  {
    label: "Experience",
    value: "3+ Yrs",
    description: "Software Development",
    icon: "Zap",
  },
  {
    label: "APIs Integrated",
    value: "600+",
    description: "REST & GraphQL",
    icon: "Code2",
  },
  {
    label: "Apps Delivered",
    value: "30+",
    description: "Scalable Solutions",
    icon: "Rocket",
  },
];

export const PROJECTS: Project[] = [
  {
    id: "3",
    name: "Frontliner – AI Business Operations Platform",
    tagline: "All-in-One AI Agent SaaS",
    problem:
      "Modern businesses needed an automated platform to manage orders, bookings, courier workflows, and operational tasks without maintaining large manual support teams.",
    solution:
      "Built a complete AI-driven SaaS where businesses only publish products and configure intelligent agents. The AI agents handle order processing, booking flows, courier coordination, and operational automation using multi-language voice capabilities powered by Azure voice libraries.",
    tech: [
      "Next.js",
      "TypeScript",
      "RTK Query",
      "Python",
      "Django",
      "PostgreSQL",
      "Social Medial Connection",
      "Facebook Meta API",
      "Azure API",
      "Tiktok API",
    ],
    achievement:
      "Delivered a production-ready AI operations platform capable of automating end-to-end business workflows through configurable intelligent agents.",
    image:
      "/img/frontliner.png",
  },
  {
    id: "4",
    name: "CareOn – Virtual Call Center Agent",
    tagline: "AI Voice-Based Support Automation",
    problem:
      "Call centers needed a scalable virtual agent capable of handling inbound and outbound calls, understanding customer intent, and reducing dependency on human operators.",
    solution:
      "Developed a trainable AI voice agent that can receive calls, generate outbound calls, schedule bookings, understand user problems through conversational AI, and intelligently forward complex queries to human agents when required.",
    tech: [
      "Next.js",
      "TypeScript",
      "RTK Query",
      "Python",
      "Django",
      "PostgreSQL",
      "Azure AI",
      "WebRTC",
      "Real-time APIs",
    ],
    achievement:
      "Built a fully automated voice support system enabling real-time conversational handling, smart scheduling, and seamless escalation to human representatives.",
    image:
      "/img/careon.png",
  },
  {
    id: "1",
    name: "AI-Powered HRM Platform",
    tagline: "Complete Employee Management SaaS",
    problem:
      "Organizations needed a centralized SaaS platform to manage employee lifecycle, attendance tracking, leave planning, and performance workflows without relying on multiple disconnected tools.",
    solution:
      "Built a full-scale HRM SaaS with leave calendar management, AI-generated CV review and response system, and real-time employee activity tracking using Web Workers to monitor active desk time and app usage. Implemented GraphQL-based architecture for optimized data fetching and scalable product performance.",
    tech: ["Next.js", "GraphQL", "Web Worker", "Node.js", "PostgreSQL"],
    achievement:
      "Delivered a scalable employee management ecosystem with real-time tracking, AI-assisted HR workflows, and highly optimized GraphQL data orchestration.",
    image: "/img/payrun.webp",
  },
  {
    id: "2",
    name: "Accounting Management System",
    tagline: "Advanced Financial Operations Suite",
    problem:
      "Businesses required a comprehensive accounting system capable of handling ledgers, balance sheets, invoices, and financial reports with export and printing capabilities, without adopting a full SaaS model.",
    solution:
      "Developed a full-featured accounting management system covering ledger entries, balance sheets, invoices, and advanced financial reporting. Added PDF print, SQL export, Excel and CSV export features, along with bookkeeping and QuickBooks integration and an individual registration workflow.",
    tech: ["React", "Axios", "NestJS", "Swagger", "PostgreSQL"],
    achievement:
      "Engineered a complete ACCA-compliant accounting platform with robust reporting, export pipelines, and seamless bookkeeping integrations.",
    image:
      "/img/accounting-managment-system.png",
  },
];

export const TECH_ARSENAL: TechCategory[] = [
  {
    title: "Core & Logic",
    items: [
      {
        name: "TypeScript & JavaScript (ES6+)",
        reason: "Strong typing for scalable code and modern logic.",
      },
      {
        name: "Node.js & Express.js",
        reason: "Building robust, API-driven server-side logic.",
      },
    ],
  },
  {
    title: "Frameworks",
    items: [
      {
        name: "React.js & Next.js",
        reason: "SSR, SEO, and high-performance component architecture.",
      },
      {
        name: "Tailwind CSS & Bootstrap",
        reason: "Responsive design and rapid UI prototyping.",
      },
    ],
  },
  {
    title: "Database",
    items: [
      {
        name: "MongoDB & Mongoose",
        reason: "Flexible NoSQL data modeling for dynamic applications.",
      },
    ],
  },
  {
    title: "State & APIs",
    items: [
      {
        name: "GraphQL & REST",
        reason: "Efficient data fetching strategies for complex systems.",
      },
      {
        name: "TanStack Query / Redux",
        reason: "Expert state management and server-cache handling.",
      },
    ],
  },
  {
    title: "Infrastructure",
    items: [
      {
        name: "VPS, Vercel & Netlify",
        reason: "Deployment, DNS management, and CI/CD pipelines.",
      },
      {
        name: "Git & GitHub",
        reason: "Version control and collaborative development.",
      },
    ],
  },
];

export const WORK_EXPERIENCE: Experience[] = [
  {
    role: "Senior Frontend Developer",
    company: "HSBLCO LLC",
    period: "Oct 2025 - Present",
    highlights: [
      "Leading frontend architecture and development for production-grade applications.",
      "Acting as team lead, overseeing AI-assisted workflows and CI/CD pipelines.",
      "Driving technical decisions, code quality, and system scalability for core products.",
    ],
  },
  {
    role: "Frontend JavaScript Developer",
    company: "Gain Solutions Ltd",
    period: "Apr 2025 - May 2025",
    highlights: [
      "Orchestrated development for an AI-powered HRM platform with a 20+ member team.",
      "Integrated 50+ GraphQL APIs for efficient data fetching and seamless communication.",
      "Managed Agile workflows through Jira, lead sprint planning and stand-ups.",
    ],
  },
  {
    role: "Frontend Developer (Contract)",
    company: "Infolook",
    period: "Aug 2024 - Feb 2025",
    highlights: [
      "Converted 5+ high-fidelity Figma designs into pixel-perfect, responsive interfaces.",
      "Designed custom animations and scroll-triggered interactions to increase engagement.",
    ],
  },
  {
    role: "Frontend Developer (Part-time)",
    company: "DATA Envelope",
    period: "Aug 2024 - Nov 2024",
    highlights: [
      "Worked on 8+ projects built on monolithic Laravel systems using modern frontend stacks.",
      "Developed an ePaper newspaper platform supporting multi-language content.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Digital Decoder Ltd",
    period: "Oct 2022 - July 2024",
    highlights: [
      "Integrated 350+ REST APIs from Laravel and Nest.js backends across multiple systems.",
      "Delivered 5+ large-scale applications and 15+ websites, including E-commerce platforms.",
    ],
  },
];
