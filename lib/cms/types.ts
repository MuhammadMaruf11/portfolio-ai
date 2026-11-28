export type ProjectType = 
  | 'Full Stack'
  | 'Frontend'
  | 'Web Application'
  | 'Mobile Application'
  | 'Website'
  | 'SaaS'
  | 'AI System'
  | 'E-commerce'
  | 'E-Commerce'
  | 'Dashboard'
  | 'SaaS & ERP'
  | 'FinTech & Web3'
  | 'AI & Automation'
  | 'Agro & Industrial'
  | 'Agency & Portfolios'
  | string;

export type ProjectAtmosphere = 'sage' | 'ocean' | 'terracotta' | 'lavender' | 'amber' | 'slate';
export type ThemeMode = 'light' | 'dark' | 'system';

export type ProjectStatus = 'published' | 'draft' | 'archived';
export type ProjectVisibility = 'public' | 'private' | 'confidential';

export interface ProjectMediaItem {
  id: string;
  url: string;
  publicId?: string;
  alt: string;
  caption?: string;
  isCover?: boolean;
  type: 'image' | 'screenshot' | 'architecture' | 'mobile';
  sortOrder: number;
}

export interface ProjectCodeSnippet {
  id: string;
  title: string;
  language: string;
  code: string;
  description?: string;
}

export interface ProjectPersonalContribution {
  overview: string;
  frontend: string;
  backend?: string;
  architecture?: string;
  keyLearnings?: string;
}

export interface ProjectProblemSolutionOutcome {
  problem: string;
  solution: string;
  outcome: string;
  metrics?: string[];
}

export interface ProjectTechnologies {
  frontend: string[];
  backend: string[];
  database: string[];
  infrastructure: string[];
  other: string[];
  devops?: string[];
  [key: string]: any;
}

export interface ProjectLinks {
  liveUrl?: string;
  githubUrl?: string;
  adminUrl?: string;
  caseStudyUrl?: string;
  demoUrl?: string;
  productionUrl?: string;
}

export interface Project {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  shortDescription: string;
  longDescription: string;
  projectType: ProjectType;
  categories: string[];
  status: ProjectStatus;
  visibility?: ProjectVisibility;
  featured: boolean;
  starred?: boolean;
  priority?: number;
  sortOrder: number;
  featuredOrder?: number;
  projectAtmosphere?: ProjectAtmosphere;
  projectAccent?: string;
  client?: string;
  industry?: string;
  year?: string;
  startDate?: string;
  endDate?: string;
  myRole: string;
  personalContribution: ProjectPersonalContribution;
  problemSolutionOutcome: ProjectProblemSolutionOutcome;
  technologies: ProjectTechnologies;
  media: {
    coverImage: string;
    coverPublicId?: string;
    gallery: ProjectMediaItem[];
    videoUrl?: string;
    videoType?: 'youtube' | 'vimeo' | 'direct';
  };
  thumbnailImage?: {
    url: string;
    alt?: string;
    caption?: string;
  };
  images?: Array<{ id: string; url: string; alt?: string; caption?: string; type?: string }>;
  deliverables?: string[];
  keyFeatures?: string[];
  liveUrl?: string;
  technicalDetails: {
    architectureOverview?: string;
    folderStructure?: string;
    codeSnippets?: ProjectCodeSnippet[];
    technicalDecisions?: string[];
  };
  links: ProjectLinks;
  seo?: {
    title?: string;
    description?: string;
    ogImage?: string;
  };
  createdAt?: string;
  updatedAt?: string;
  [key: string]: any;
}

export interface Profile {
  name: string;
  title: string;
  subtitle: string;
  shortBio: string;
  bio: string;
  aboutMarkdown: string;
  yearsOfExperience: number;
  availabilityStatus: 'Available for Hire' | 'Open to Select Opportunities' | 'Unavailable';
  availabilityNote: string;
  email: string;
  phones: string[];
  whatsapp: string;
  address: string;
  location: string;
  linkedin: string;
  github: string;
  portfolioUrl: string;
  resumeUrl: string;
  avatarUrl: string;
  avatarPublicId?: string;
  avatarAlt?: string;
  aboutImageUrl?: string;
  aboutImagePublicId?: string;
  aboutImageAlt?: string;
  stats: {
    label: string;
    value: string;
    description: string;
  }[];
  galleryImages?: {
    id: string;
    url: string;
    rawUrl?: string;
    alt: string;
    caption?: string;
    tag?: string;
  }[];
}

export type TechCategory = 
  | 'frontend'
  | 'backend'
  | 'database'
  | 'mobile'
  | 'ai_agentic'
  | 'infrastructure'
  | 'tools';

export interface Technology {
  id: string;
  name: string;
  category: TechCategory;
  proficiency: 'Proficient' | 'Familiar' | 'Exploring';
  iconName?: string;
  description?: string;
  featured: boolean;
  sortOrder: number;
}

export interface Experience {
  id: string;
  company: string;
  companyUrl?: string;
  role: string;
  employmentType: 'Full-time' | 'Contractual' | 'Freelance' | 'Part-time';
  location: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  description: string;
  responsibilities: string[];
  technologies: string[];
  keyAchievements?: string[];
  sortOrder: number;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  subject: string;
  field?: string;
  startYear: string;
  endYear: string;
  startDate?: string;
  endDate?: string;
  location?: string;
  description?: string;
  sortOrder: number;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialUrl?: string;
  sortOrder: number;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  company?: string;
  subject: string;
  message: string;
  status: 'unread' | 'read' | 'archived';
  createdAt: string;
}

export interface SiteSettings {
  siteTitle: string;
  siteDescription: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  textColor: string;
  mutedColor?: string;
  borderColor?: string;
  logoText: string;
  logoUrl?: string;
  logoPublicId?: string;
  lightLogoUrl?: string;
  lightLogoPublicId?: string;
  darkLogoUrl?: string;
  darkLogoPublicId?: string;
  faviconUrl?: string;
  faviconPublicId?: string;
  email?: string;
  whatsapp?: string;
  github?: string;
  linkedin?: string;
  enableReducedMotionOption: boolean;
  themePreset?: 'warm_linen' | 'soft_ocean' | 'sage_botanical' | 'terracotta_earth' | 'slate_minimal';
  defaultThemeMode?: ThemeMode;
  analyticsGoogleId?: string;
  analyticsMetaPixel?: string;
  customCss?: string;
}

export interface ServiceCapability {
  id: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
  technologies: string[];
  icon: string;
}

export interface CMSData {
  profile: Profile;
  projects: Project[];
  technologies: Technology[];
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
  services: ServiceCapability[];
  messages: ContactMessage[];
  settings: SiteSettings;
}
