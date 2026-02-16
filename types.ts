
export interface Stat {
  label: string;
  value: string;
  description: string;
  icon: string;
}

export interface Project {
  id: string;
  name: string;
  tagline: string;
  problem: string;
  solution: string;
  tech: string[];
  achievement: string;
  image: string;
}

export interface Tool {
  name: string;
  reason: string;
}

export interface TechCategory {
  title: string;
  items: Tool[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface Education {
  title: string;
  institution: string;
  date: string;
}
