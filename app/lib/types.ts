export interface Project {
  id: number;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  url: string;
  github?: string;
  tags: string[];
  featured: boolean;
  previewImage: string;
  mockupType: "desktop" | "mobile";
  color: string;
  year: string;
}

export interface Certification {
  id: number;
  title: string;
  issuer: string;
  issuedAt: string;
  expiresAt: string;
  credentialId: string;
  skills: string[];
  description: string;
  skillColor: string;
  icon: string;
  category: string;
  certificateUrl: string;
}

export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  tag: string;
  tagColor: string;
  coverGradient: string;
  coverImage?: string;
}

export interface Skill {
  name: string;
  icon: string;
  color: string;
  category: "frontend" | "backend" | "database" | "mobile" | "tools";
}

export interface Profile {
  name: string;
  degree: string;
  title: string;
  specialization: string;
  subtitle: string;
  bio: string;
  bioExtended: string;
  location: string;
  available: boolean;
  avatar: string;
  email: string;
  whatsapp: string;
  instagram: string;
  github: string;
  linkedin: string;
  education: { school: string; major: string; degree: string; year: string };
  experience: {
    company: string;
    role: string;
    period: string;
    current: boolean;
    description: string;
  }[];
  skills: Skill[];
}
