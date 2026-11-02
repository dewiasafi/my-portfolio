
const projects = [
  {
    number: "01",
    category: "Professional Project",
    status: "Professional",
    title: "Enterprise Microfrontend Application",
    description:
      "Enterprise-scale application with complex business workflows, REST API integrations, and modular frontend architecture.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=85",
    imageAlt: "Analytics dashboard interface",
    technologies: [
      "React.js",
      "TypeScript",
      "Redux",
      "Microfrontend",
      "REST API",
    ],
  },
  {
    number: "02",
    category: "Personal Project",
    status: "In Progress",
    title: "Momentum",
    description:
      "A personal web application currently under development, exploring product design, frontend architecture, and user experience.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=85",
    imageAlt: "Productivity dashboard interface",
    technologies: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
    ],
  },
  {
    number: "03",
    category: "Academic Project",
    status: "Academic",
    title: "Instrumentation & Data Visualization",
    description:
      "An academic project inspired by instrumentation engineering, with a focus on measurement systems and data representation.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=85",
    imageAlt: "Electronic instrumentation circuit board",
    technologies: [
      "Instrumentation",
      "Data Analysis",
      "Measurement Systems",
    ],
  },
];

export default function Project() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="container-editorial py-20 sm:py-28"
    >
      {/* Section Header */}
      <div className="border-t border-border pt-6">
        <p className="text-xs tracking-[0.2em] text-burgundy">
          03 / SELECTED WORK
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-2 md:items-end">
          <h2
            id="work-title"
            className="max-w-xl text-4xl sm:text-5xl"
          >
            A selection of things I`ve built.
          </h2>

          <p className="max-w-md text-sm leading-7 text-muted md:justify-self-end">
            A glimpse into my work, from enterprise applications
            to personal experiments and academic projects.
          </p>
        </div>
      </div>

      {/* Project Grid */}
      <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.number}
            className="group min-w-0"
          >
            {/* Project Image */}
            <div className="relative aspect-[4/3] overflow-hidden border border-border bg-surface">
              <img
                src={project.image}
                alt={project.imageAlt}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />

              <span className="absolute bottom-5 left-5 bg-background/90 px-3 py-2 text-xs tracking-widest text-foreground">
                {project.number} / PROJECT
              </span>
            </div>

            {/* Project Information */}
            <div className="mt-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs tracking-[0.15em] text-burgundy">
                  {project.category}
                </p>

                <span className="text-xs text-muted">
                  {project.status}
                </span>
              </div>

              <h3 className="mt-3 text-2xl sm:text-3xl">
                {project.title}
              </h3>

              <p className="mt-4 max-w-lg text-sm leading-7 text-muted">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="mt-6 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="border border-border px-3 py-1.5 text-xs text-muted"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-6 border-b border-border" />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
