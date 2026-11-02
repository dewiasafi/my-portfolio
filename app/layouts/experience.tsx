
const professionalExperience = [
  {
    year: "2026",
    title: "Application Maintenance & Performance Optimization",
    description:
      "Focused on application stability, production issue resolution, and frontend performance improvements.",
    achievements: [
      "Maintained enterprise React.js microfrontend modules through bug fixes, feature enhancements, and code optimization.",
      "Reduced initial JavaScript bundle size from approximately 9 MB to 7 MB (22%) through bundle analysis, dependency cleanup, and code splitting.",
      "Conducted production Root Cause Analysis using Dynatrace, including investigating an Out-of-Memory issue during Excel export with backend engineers.",
      "Improved application performance and Apdex based on user feedback and monitoring insights.",
    ],
  },
  {
    year: "2025",
    title: "R&D & Application Maintenance",
    description:
      "Contributed to an R&D application development initiative before transitioning to the maintenance of an existing enterprise application.",
    achievements: [
      "Joined the R&D team to contribute to a new application development initiative.",
      "Transitioned to maintaining an existing application, handling bug fixes and feature enhancements across its modules.",
    ],
  },
  {
    year: "2024",
    title: "Frontend Application Development",
    description:
      "Started contributing to enterprise web application development, focusing on selected frontend modules.",
    achievements: [
      "Developed selected application modules using React.js.",
      "Implemented frontend features and integrated REST APIs to support application workflows.",
    ],
  },
];

const internship = {
  year: "2024",
  title: "Frontend Developer Intern",
  company: "Internship Company",
  description:
    "Supported frontend development by translating UI/UX designs into functional interfaces and assisting the development team.",
  achievements: [
    "Translated UI/UX designs into frontend interfaces.",
    "Assisted developers with frontend implementation and application development tasks.",
    "Collaborated with the development team throughout the development process.",
  ],
};

const technologies = [
  "React.js",
  "TypeScript",
  "Redux",
  "TanStack",
  "Microfrontend",
  "REST API",
  "Ant Design",
  "Dynatrace",
  "SonarQube",
];

function TimelineItem({
  year,
  title,
  description,
  achievements,
  label,
}: {
  year: string;
  title: string;
  description: string;
  achievements: string[];
  label?: string;
}) {
  return (
    <article className="relative pl-6 sm:pl-8">
      <span className="absolute -left-1.25 top-1.5 h-2.5 w-2.5 rounded-full bg-burgundy ring-4 ring-background" />

      <div className="mb-3 flex flex-wrap items-center gap-3">
        <span className="text-xs font-medium tracking-[0.16em] text-burgundy">
          {year}
        </span>

        {label && (
          <span className="bg-surface px-3 py-1 text-[10px] tracking-[0.14em] text-muted">
            {label}
          </span>
        )}
      </div>

      <h4 className="font-serif text-xl leading-snug sm:text-2xl">
        {title}
      </h4>

      <p className="mt-3 max-w-xl text-sm leading-7 text-muted">
        {description}
      </p>

      <ul className="mt-5 space-y-3">
        {achievements.map((achievement) => (
          <li
            key={achievement}
            className="flex gap-3 text-sm leading-7 text-foreground/80"
          >
            <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-burgundy/60" />
            <span>{achievement}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="container-editorial py-20 sm:py-24 lg:py-28"
    >
      {/* Section heading */}
      <div className="mb-14 grid gap-5 md:mb-20 md:grid-cols-[0.7fr_1.3fr]">
        <p className="text-xs font-medium tracking-[0.2em] text-burgundy">
          02 / EXPERIENCE
        </p>

        <div>
          <h2
            id="experience-title"
            className="max-w-2xl font-serif text-4xl leading-[1.05] tracking-[-0.045em] sm:text-5xl lg:text-6xl"
          >
            A journey of
            <br />
            <span className="italic text-burgundy">
              learning and building.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-7 text-muted sm:text-base">
            From my first steps in frontend development to building,
            maintaining, and optimizing enterprise web applications.
          </p>
        </div>
      </div>

      {/* Professional experience */}
      <div className="grid gap-8 border-t border-border py-9 md:grid-cols-[0.7fr_1.3fr] md:gap-5 md:py-12">
        <div>
          <p className="text-xs tracking-[0.16em] text-muted">
            MAY 2024 — PRESENT
          </p>

          <h3 className="mt-3 font-serif text-2xl">
            Frontend Developer
          </h3>

          <p className="mt-2 text-sm text-muted">
            Your Company Name
          </p>

          <p className="mt-5 max-w-xs text-sm leading-7 text-muted">
            Enterprise application development, maintenance, and
            performance optimization.
          </p>
        </div>

        <div className="relative space-y-10 before:absolute before:bottom-0 before:left-0 before:top-1.5 before:w-px before:bg-border">
          {professionalExperience.map((experience, index) => (
            <TimelineItem
              key={experience.year}
              {...experience}
              label={index === 0 ? "LATEST" : undefined}
            />
          ))}
        </div>
      </div>

      {/* Internship experience */}
      <div className="grid gap-8 border-t border-border py-9 md:grid-cols-[0.7fr_1.3fr] md:gap-5 md:py-12">
        <div>
          <p className="text-xs tracking-[0.16em] text-muted">
            BEFORE MAY 2024
          </p>

          <h3 className="mt-3 font-serif text-2xl">
            Internship
          </h3>

          <p className="mt-2 text-sm text-muted">
            {internship.company}
          </p>
        </div>

        <div className="relative before:absolute before:bottom-0 before:left-0 before:top-1.5 before:w-px before:bg-border">
          <TimelineItem
            year={internship.year}
            title={internship.title}
            description={internship.description}
            achievements={internship.achievements}
            label="EARLY EXPERIENCE"
          />
        </div>
      </div>

      {/* Technologies */}
      <div className="grid gap-5 border-t border-border pt-8 md:grid-cols-[0.7fr_1.3fr] md:gap-5">
        <p className="text-xs tracking-[0.16em] text-muted">
          TOOLS & TECHNOLOGIES
        </p>

        <div className="flex flex-wrap gap-2">
          {technologies.map((technology) => (
            <span
              key={technology}
              className="border border-border px-3 py-2 text-xs text-muted transition-colors duration-300 hover:border-burgundy hover:text-burgundy"
            >
              {technology}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
