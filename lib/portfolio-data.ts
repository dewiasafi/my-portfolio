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

const projectsData = projectsJson as unknown as ProjectsData;

export function getProfile(): Profile {
  return profileJson as Profile;
}

export function getExperiences(): ExperienceData {
  return experienceJson as ExperienceData;
}

export function getProjects(): Project[] {
  return projectsData.projects;
}

export function getProjectBySlug(
  slug: string
): Project | undefined {
  return getProjects().find((project) => project.slug === slug);
}

export function getSkills(): SkillsData {
  return skillsJson as SkillsData;
}

export function getNavigation(): NavigationData {
  return navigationJson as NavigationData;
}

export function getContact(): ContactData {
  return contactJson as ContactData;
}
