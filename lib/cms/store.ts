import fs from 'fs';
import path from 'path';
import { initialCMSData } from './initial-data';
import {
  CMSData,
  Project,
  Profile,
  Technology,
  Experience,
  Education,
  Certification,
  ContactMessage,
  SiteSettings,
} from './types';

const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'cms-data.json');

// In-memory cache for ultra-fast access with write-through file persistence
let cachedData: CMSData | null = null;

function ensureDataFile(): CMSData {
  if (cachedData) return cachedData;

  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    if (fs.existsSync(DATA_FILE)) {
      const fileContent = fs.readFileSync(DATA_FILE, 'utf-8');
      cachedData = JSON.parse(fileContent);
      return cachedData as CMSData;
    }
  } catch (error) {
    console.error('Error reading CMS data file, falling back to initial data:', error);
  }

  // If file doesn't exist or read fails, initialize with initialCMSData
  cachedData = JSON.parse(JSON.stringify(initialCMSData));
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(cachedData, null, 2), 'utf-8');
  } catch (err) {
    console.error('Error writing initial CMS data file:', err);
  }

  return cachedData as CMSData;
}

function persistData(data: CMSData): void {
  cachedData = data;
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    const tempFile = `${DATA_FILE}.tmp.${Date.now()}`;
    fs.writeFileSync(tempFile, JSON.stringify(data, null, 2), 'utf-8');
    fs.renameSync(tempFile, DATA_FILE);
  } catch (error) {
    console.error('Failed to persist CMS data to disk:', error);
  }
}

export async function getCMSData(): Promise<CMSData> {
  return ensureDataFile();
}

export async function saveCMSData(data: CMSData): Promise<void> {
  persistData(data);
}

// ----------------- Projects -----------------
export async function getProjects(options?: {
  onlyPublished?: boolean;
  category?: string;
  featuredOnly?: boolean;
  search?: string;
}): Promise<Project[]> {
  const data = ensureDataFile();
  let list = [...data.projects];

  if (options?.onlyPublished) {
    list = list.filter((p) => p.status === 'published');
  }

  if (options?.featuredOnly) {
    list = list.filter((p) => p.featured);
  }

  if (options?.category && options.category !== 'All') {
    const targetCat = options.category.toLowerCase();
    list = list.filter(
      (p) =>
        p.projectType.toLowerCase() === targetCat ||
        p.categories.some((c) => c.toLowerCase() === targetCat)
    );
  }

  if (options?.search) {
    const q = options.search.toLowerCase().trim();
    list = list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q) ||
        p.client?.toLowerCase().includes(q) ||
        p.technologies.frontend.some((t) => t.toLowerCase().includes(q)) ||
        p.technologies.backend.some((t) => t.toLowerCase().includes(q)) ||
        p.technologies.database.some((t) => t.toLowerCase().includes(q))
    );
  }

  // Sort by sortOrder
  list.sort((a, b) => (a.sortOrder || 999) - (b.sortOrder || 999));
  return list;
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const data = ensureDataFile();
  const project = data.projects.find((p) => p.slug === slug);
  return project || null;
}

export async function getProjectById(id: string): Promise<Project | null> {
  const data = ensureDataFile();
  const project = data.projects.find((p) => p.id === id);
  return project || null;
}

export async function createProject(input: Partial<Project>): Promise<Project> {
  const data = ensureDataFile();
  const now = new Date().toISOString();
  const id = `proj-${Date.now()}`;
  const slug =
    input.slug ||
    (input.name || 'new-project')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

  const newProject: Project = {
    id,
    slug,
    name: input.name || 'Untitled Project',
    tagline: input.tagline || '',
    shortDescription: input.shortDescription || '',
    longDescription: input.longDescription || '',
    projectType: input.projectType || 'Web Application',
    categories: input.categories || ['Web Application'],
    status: input.status || 'draft',
    visibility: input.visibility || 'public',
    featured: input.featured ?? false,
    sortOrder: input.sortOrder ?? data.projects.length + 1,
    featuredOrder: input.featuredOrder,
    client: input.client || '',
    industry: input.industry || '',
    startDate: input.startDate || '',
    endDate: input.endDate || '',
    myRole: input.myRole || 'Full Stack Developer',
    personalContribution: input.personalContribution || {
      overview: '',
      frontend: '',
      backend: '',
      architecture: '',
    },
    problemSolutionOutcome: input.problemSolutionOutcome || {
      problem: '',
      solution: '',
      outcome: '',
      metrics: [],
    },
    technologies: input.technologies || {
      frontend: [],
      backend: [],
      database: [],
      infrastructure: [],
      other: [],
    },
    media: input.media || {
      coverImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
      gallery: [],
    },
    technicalDetails: input.technicalDetails || {
      architectureOverview: '',
      folderStructure: '',
      codeSnippets: [],
      technicalDecisions: [],
    },
    links: input.links || {},
    seo: input.seo || {},
    createdAt: now,
    updatedAt: now,
  };

  data.projects.push(newProject);
  persistData(data);
  return newProject;
}

export async function updateProject(id: string, updates: Partial<Project>): Promise<Project> {
  const data = ensureDataFile();
  const index = data.projects.findIndex((p) => p.id === id);
  if (index === -1) {
    throw new Error(`Project with ID ${id} not found`);
  }

  const existing = data.projects[index];
  const updated: Project = {
    ...existing,
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  data.projects[index] = updated;
  persistData(data);
  return updated;
}

export async function deleteProject(id: string): Promise<boolean> {
  const data = ensureDataFile();
  const index = data.projects.findIndex((p) => p.id === id);
  if (index === -1) return false;

  data.projects.splice(index, 1);
  persistData(data);
  return true;
}

// ----------------- Profile -----------------
export async function getProfile(): Promise<Profile> {
  const data = ensureDataFile();
  return data.profile;
}

export async function updateProfile(updates: Partial<Profile>): Promise<Profile> {
  const data = ensureDataFile();
  data.profile = { ...data.profile, ...updates };
  persistData(data);
  return data.profile;
}

// ----------------- Technologies -----------------
export async function getTechnologies(): Promise<Technology[]> {
  const data = ensureDataFile();
  return [...data.technologies].sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function updateTechnologies(technologies: Technology[]): Promise<Technology[]> {
  const data = ensureDataFile();
  data.technologies = technologies;
  persistData(data);
  return data.technologies;
}

export async function createTechnology(tech: Partial<Technology>): Promise<Technology> {
  const data = ensureDataFile();
  const newTech: Technology = {
    id: `t-${Date.now()}`,
    name: tech.name || 'New Technology',
    category: tech.category || 'frontend',
    proficiency: tech.proficiency || 'Proficient',
    featured: tech.featured ?? false,
    sortOrder: tech.sortOrder ?? data.technologies.length + 1,
    description: tech.description || '',
  };
  data.technologies.push(newTech);
  persistData(data);
  return newTech;
}

export async function deleteTechnology(id: string): Promise<boolean> {
  const data = ensureDataFile();
  const index = data.technologies.findIndex((t) => t.id === id);
  if (index === -1) return false;
  data.technologies.splice(index, 1);
  persistData(data);
  return true;
}

// ----------------- Experience -----------------
export async function getExperience(): Promise<Experience[]> {
  const data = ensureDataFile();
  return [...data.experience].sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function updateExperience(items: Experience[]): Promise<Experience[]> {
  const data = ensureDataFile();
  data.experience = items;
  persistData(data);
  return data.experience;
}

// ----------------- Education & Certs -----------------
export async function getEducation(): Promise<Education[]> {
  const data = ensureDataFile();
  return [...data.education].sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function updateEducation(items: Education[]): Promise<Education[]> {
  const data = ensureDataFile();
  data.education = items;
  persistData(data);
  return data.education;
}

export async function getCertifications(): Promise<Certification[]> {
  const data = ensureDataFile();
  return [...data.certifications].sort((a, b) => a.sortOrder - b.sortOrder);
}

export async function updateCertifications(items: Certification[]): Promise<Certification[]> {
  const data = ensureDataFile();
  data.certifications = items;
  persistData(data);
  return data.certifications;
}

// ----------------- Messages -----------------
export async function getMessages(): Promise<ContactMessage[]> {
  const data = ensureDataFile();
  return [...data.messages].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function addMessage(
  input: Omit<ContactMessage, 'id' | 'createdAt' | 'status'>
): Promise<ContactMessage> {
  const data = ensureDataFile();
  const msg: ContactMessage = {
    ...input,
    id: `msg-${Date.now()}`,
    status: 'unread',
    createdAt: new Date().toISOString(),
  };
  data.messages.unshift(msg);
  persistData(data);
  return msg;
}

export async function updateMessageStatus(
  id: string,
  status: 'unread' | 'read' | 'archived'
): Promise<ContactMessage> {
  const data = ensureDataFile();
  const index = data.messages.findIndex((m) => m.id === id);
  if (index === -1) {
    throw new Error(`Message ${id} not found`);
  }
  data.messages[index].status = status;
  persistData(data);
  return data.messages[index];
}

export async function deleteMessage(id: string): Promise<boolean> {
  const data = ensureDataFile();
  const index = data.messages.findIndex((m) => m.id === id);
  if (index === -1) return false;
  data.messages.splice(index, 1);
  persistData(data);
  return true;
}

// ----------------- Settings -----------------
export async function getSettings(): Promise<SiteSettings> {
  const data = ensureDataFile();
  return data.settings;
}

export async function updateSettings(updates: Partial<SiteSettings>): Promise<SiteSettings> {
  const data = ensureDataFile();
  data.settings = { ...data.settings, ...updates };
  persistData(data);
  return data.settings;
}

// ----------------- Reset -----------------
export async function resetToInitialData(): Promise<CMSData> {
  const fresh = JSON.parse(JSON.stringify(initialCMSData));
  persistData(fresh);
  return fresh;
}
