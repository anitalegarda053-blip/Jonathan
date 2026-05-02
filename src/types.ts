export interface Project {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  stats?: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
  location?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
}
