import BlueprintGrid from "../components/blueprintGrid";
import { getExperiences } from "@/lib/portfolio-data";
import type { ExperienceMilestone } from "@/types/portfolio";

function TimelineItem({
  year,
  title,
  description,
  achievements,
  label,
}: ExperienceMilestone) {
  return (
    <article className="relative pl-5 sm:pl-7 lg:pl-8">
      <span className="absolute -left-1 top-2 h-2.5 w-2.5 rounded-full bg-burgundy ring-4 ring-background" />

      <div className="mb-2 flex flex-wrap items-center gap-2 sm:gap-3">
        <span className="meta text-burgundy">{year}</span>

        {label && (
          <span className="badge-editorial">
            {label}
          </span>
        )}
      </div>

      <h4 className="heading-3">{title}</h4>

      <p className="body mt-2 max-w-xl">{description}</p>

      <ul className="mt-3 space-y-2 border-l border-foreground/15 pl-3 sm:mt-4 sm:pl-4">
        {achievements.map((achievement) => (
          <li key={achievement} className="body flex gap-2">
            <span className="shrink-0 font-bold text-burgundy">―</span>
            <span>{achievement}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function Experience() {
  const { currentRole, milestones, earlyExperience, technologies } = getExperiences();

  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="container-editorial section-padding relative"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-1/4 hidden h-80 w-64 opacity-10 sm:block md:h-96 md:w-72 lg:w-80 lg:opacity-15"
      >
        <BlueprintGrid spacing={24} opacity={0.25} className="h-full w-full" />
      </div>

      <div className="section-header">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 bg-burgundy" />

          <p className="section-tag">
            SECTION II · CHRONICLE & MILESTONES
          </p>
        </div>

        <span className="section-index">
           EXPERIENCE
        </span>
      </div>

      <div className="relative z-10 mb-12 grid grid-cols-1 gap-6 sm:mb-14 md:grid-cols-[0.9fr_1.1fr] md:items-end md:gap-10 lg:mb-16 lg:gap-16 xl:gap-24">
        <div>
          <h2 id="experience-title" className="heading-2">
            A journey of
            <br />
            <span className="heading-accent">
              learning and building.
            </span>
          </h2>
        </div>

        <div className="relative md:border-l md:border-foreground/15 md:pl-7 lg:pl-10 xl:pl-12">
          <p className="body max-w-xl">
            From my first steps in frontend development to building, maintaining, and optimizing enterprise web applications.
          </p>
        </div>
      </div>

      <div className="relative z-10 grid gap-6 border-b border-foreground/20 py-8 sm:gap-8 sm:py-9 md:grid-cols-[0.85fr_1.15fr] md:gap-6 md:py-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-8">
        <div>
          <p className="meta text-burgundy">
            {currentRole.period}
          </p>

          <h3 className="heading-3 mt-2">{currentRole.title}</h3>

          <p className="mt-1 text-sm font-semibold text-foreground/80">
            {currentRole.company}
          </p>

          <p className="body mt-3 max-w-xs sm:mt-4">
            {currentRole.description}
          </p>
        </div>

        <div className="relative space-y-8 before:absolute before:bottom-0 before:left-0 before:top-2 before:w-px before:bg-foreground/25 sm:space-y-10">
          {milestones.map((experience, index) => (
            <TimelineItem
              key={experience.year}
              {...experience}
              label={index === 0 ? "LATEST" : undefined}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 grid gap-6 border-b border-foreground/20 py-8 sm:gap-8 sm:py-9 md:grid-cols-[0.85fr_1.15fr] md:gap-6 md:py-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-8">
        <div>
          <p className="meta text-muted">
            {earlyExperience.period}
          </p>

          <h3 className="heading-3 mt-2">
            {earlyExperience.title}
          </h3>

          <p className="mt-1 text-sm font-medium text-burgundy">
            {earlyExperience.company}
          </p>
        </div>

        <div className="relative before:absolute before:bottom-0 before:left-0 before:top-2 before:w-px before:bg-foreground/25">
          <TimelineItem
            year={earlyExperience.year}
            title={earlyExperience.title}
            description={earlyExperience.description}
            achievements={earlyExperience.achievements}
            label="FOUNDATION"
          />
        </div>
      </div>

      <div className="relative z-10 grid gap-3 pt-7 sm:gap-4 sm:pt-8 md:grid-cols-[0.85fr_1.15fr] md:gap-6 lg:grid-cols-[0.7fr_1.3fr] lg:gap-8">
        <p className="meta text-foreground">TECHNOLOGIES</p>

        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="badge-tag"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
