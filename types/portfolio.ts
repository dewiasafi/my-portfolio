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

export interface AboutHighlight {
  label: string;
  value: string;
}

export interface AboutSection {
  sectionNumber: string;
  sectionBadge: string;
  title: string;
  titleHighlight: string;
  paragraphs: string[];
  highlights: AboutHighlight[];
}

export interface Profile {
  name: string;
  wordmarkFirst: string;
  wordmarkLast: string;
  heroInitial: string;
  role: string;
  location: string;
  shortLocation: string;
  resumeUrl: string;
  description: string;
  about: AboutSection;
  highlight:string;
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
  sectionNumber: string;
  title: string;
  description: string;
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
  sectionNumber: string;
  title: string;
  titleHighlight: string;
  description: string;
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
  sectionNumber: string;
  title: string;
  titleSub: string;
  titleHighlight: string;
  description: string;
  footerMotto: string;
  footerSubtext: string;
  techStack: string[];
  capabilityGroups: SkillCapabilityGroup[];
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
}

export interface ToastSuccess {
  title: string;
  message: string;
}

export interface ContactData {
  badge: string;
  title: string;
  titleHighlight: string;
  description: string;
  formTitle: string;
  formSubtitle: string;
  socialHeading: string;
  socialLinks: SocialLink[];
  toastSuccess: ToastSuccess;
}
