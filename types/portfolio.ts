export interface NavItem {
  label: string;
  href: string;
}

export interface NavigationData {
  items: NavItem[];
  marquee: string[];
  cta: {
    label: string;
    href: string;
  };
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  shortLocation: string;
  resumeUrl: string;
  description: string;
  aboutParagraphs: string[];
}

export interface CurrentRole {
  period: string;
  title: string;
  company: string;
  description: string;
}

export interface ExperienceMilestone {
  year: string;
  title: string;
  description: string;
  achievements: string[];
  label?: string;
}

export interface EarlyExperience {
  period: string;
  year: string;
  title: string;
  company: string;
  description: string;
  achievements: string[];
}

export interface ExperienceData {
  currentRole: CurrentRole;
  milestones: ExperienceMilestone[];
  earlyExperience: EarlyExperience;
  technologies: string[];
}

export interface SkillCapabilityGroup {
  number: string;
  icon: string;
  title: string;
  skills: string[];
}

export interface SkillsData {
  techStack: string[];
  capabilityGroups: SkillCapabilityGroup[];
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
}

export interface ContactData {
  socialLinks: SocialLink[];
}

export type ProjectCategory =
  | "enterprise-applications"
  | "independent-projects"
  | "technical-explorations";

export const PROJECT_CATEGORY_CONFIG = {
  "enterprise-applications": {
    label: "Enterprise Applications",
  },
  "independent-projects": {
    label: "Independent Projects",
  },
  "technical-explorations": {
    label: "Technical Explorations",
  },
} satisfies Record<ProjectCategory, { label: string }>;

export type ProjectStatus =
  | "production"
  | "completed"
  | "in-progress"
  | "prototype"
  | "archived";

export const PROJECT_STATUS_CONFIG = {
  production: { label: "Production" },
  completed: { label: "Completed" },
  "in-progress": { label: "In Progress" },
  prototype: { label: "Prototype" },
  archived: { label: "Archived" },
} satisfies Record<ProjectStatus, { label: string }>;

export interface ProjectLink {
  label: string;
  url: string;
  type: "github" | "demo" | "documentation" | "external";
}

export interface ProjectQuote {
  text: string;
  attribution: string;
}

export interface ProjectMetric {
  label: string;
  value: string;
  description?: string;
}

export interface ProjectGallery {
  image: string;
  alt: string;
  caption?: string;
}

export interface ProjectDiagram {
  id: string;
  title: string;
  description?: string;
  image: string;
  imageAlt?: string;
}

export interface ProjectCard {
  id: string;
  slug: string;
  category: ProjectCategory;
  status?: ProjectStatus;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  technologies: string[];
}

export interface ProjectDetail {
  role?: string;
  period?: string;
  overview: string[];
  responsibilities?: string[];
  challenges?: string[];
  highlights: string[];
  outcomes?: ProjectMetric[];
  quote?: ProjectQuote | null;
  gallery?: ProjectGallery[];
  links?: ProjectLink[];
  diagrams?: ProjectDiagram[]
}

export interface Project extends ProjectCard {
  detail: ProjectDetail;
}

export interface ProjectsData {
  projects: Project[];
}
