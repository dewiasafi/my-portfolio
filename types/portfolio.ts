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

export interface Project {
  id: string;
  slug: string;
  number: string;
  category: string;
  status: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  link?: string;
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  role?: string;
  period?: string;
  overview?: string[];
  highlights?: string[];
}

export interface ProjectsData {
  projects: Project[];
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
