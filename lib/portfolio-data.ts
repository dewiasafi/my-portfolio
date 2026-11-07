import contactJson from "@/data/contact.json";
import experienceJson from "@/data/experience.json";
import navigationJson from "@/data/navigation.json";
import profileJson from "@/data/profile.json";
import projectsJson from "@/data/projects.json";
import skillsJson from "@/data/skills.json";
import type {
  ContactData,
  ExperienceData,
  NavigationData,
  Profile,
  Project,
  ProjectsData,
  SkillsData,
} from "@/types/portfolio";

/**
 * Returns personal profile and about information.
 */
export function getProfile(): Profile {
  return profileJson as Profile;
}

/**
 * Returns full section data for projects including title, description, and project list.
 */
export function getProjectsSection(): ProjectsData {
  return projectsJson as ProjectsData;
}

/**
 * Returns all portfolio projects.
 */
export function getProjects(): Project[] {
  return (projectsJson as ProjectsData).projects;
}

/**
 * Returns featured portfolio projects.
 */
export function getFeaturedProjects(): Project[] {
  return (projectsJson as ProjectsData).projects.filter(
    (project) => project.featured === true
  );
}

/**
 * Returns a single project by its unique slug.
 */
export function getProjectBySlug(slug: string): Project | undefined {
  return (projectsJson as ProjectsData).projects.find(
    (project) => project.slug === slug
  );
}

/**
 * Returns experience milestones, current role, and tech stack details.
 */
export function getExperiences(): ExperienceData {
  return experienceJson as ExperienceData;
}

/**
 * Returns technical tools, technologies, and engineering capabilities.
 */
export function getSkills(): SkillsData {
  return skillsJson as SkillsData;
}

/**
 * Returns navigation links, marquee keywords, and header CTA.
 */
export function getNavigation(): NavigationData {
  return navigationJson as NavigationData;
}

/**
 * Returns contact details, form labels, social links, and toast configurations.
 */
export function getContact(): ContactData {
  return contactJson as ContactData;
}
