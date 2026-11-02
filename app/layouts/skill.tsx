import Illustration from "../components/illustration";
import Sparkle from "../components/sparkle";
import TornPaperEdge from "../components/tornPaperEdge";

const technologies = [
  "React.js",
  "TypeScript",
  "Next.js",
  "JavaScript",
  "Go (Golang)",
  "Redux",
  "TanStack",
  "Ant Design",
];

const capabilityGroups = [
  {
    number: "01",
    icon: "▱",
    title: "Frontend Development",
    skills: [
      "Responsive Web Development",
      "Reusable UI Components",
      "State Management",
    ],
  },
  {
    number: "02",
    icon: "◎",
    title: "Backend & Integration",
    skills: [
      "REST API Development",
      "API Integration",
      "Go Backend Development",
    ],
  },
  {
    number: "03",
    icon: "◇",
    title: "Architecture & Performance",
    skills: [
      "Microfrontend Architecture",
      "Code Splitting",
      "Performance Optimization",
    ],
  },
  {
    number: "04",
    icon: "⌘",
    title: "Development Tools",
    skills: ["Dynatrace", "SonarQube", "Git"],
  },
];


export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="container-editorial overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      {/* Section label */}
      <div className="mb-12 flex items-center gap-6">
        <p className="shrink-0 text-xs font-medium tracking-[0.2em] text-burgundy">
          04 / SKILLS
        </p>
        <div className="h-px flex-1 bg-border" />
      </div>

      {/* Main composition */}
      <div className="grid items-center gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">

        {/* LEFT COLUMN */}
        <div className="relative min-w-0">
          <div
            aria-hidden="true"
            className="absolute -left-32 top-28 h-80 w-80 rounded-full bg-rose/55"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 top-32 z-0 w-44 opacity-65 sm:-left-20 sm:w-56 lg:-left-28 lg:top-36 lg:w-64"
          >
            <Illustration />
          </div>

          <Sparkle
            aria-hidden="true"
            size={48}
            glow
            className="absolute -right-2 top-0 z-10 font-serif text-5xl text-burgundy sm:right-4"
          />

          <div className="relative z-10">
            <h2
              id="skills-title"
              className="max-w-lg font-serif text-5xl leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-[5.2rem]"
            >
              My tools
              <br />
              of the
              <br />
              <span className="italic text-burgundy">
                trade & craft.
              </span>
            </h2>

            <div className="mt-8 h-px w-20 bg-butter" />

            <p className="mx-auto mt-6 max-w-sm text-sm leading-7 text-muted sm:text-base">
              Technologies and practices I use to build,
              maintain, and improve web applications.
            </p>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="flex min-w-0 flex-col gap-6">

          {/* TECHNOLOGY STACK */}
          <div className="relative rounded-4xl border border-[#DCD5CE]/80 bg-[#F0EBE5]/85 p-6 sm:p-8">
            <div className="mb-7 flex items-center gap-4">
              <h3 className="shrink-0 text-xs font-semibold tracking-[0.16em] text-burgundy sm:text-sm">
                TECHNOLOGY STACK
              </h3>

              <div className="h-px flex-1 bg-[#DCD5CE]" />

            </div>

            <div className="grid grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-4 sm:gap-x-4">
              {technologies.map((technology) => (
                <div
                  key={technology}
                  className="flex min-w-0 items-center gap-2"
                >
                  <Sparkle 
                    size={12}
                    className="shrink-0 text-lg text-burgundy"
                  />

                  <span className="text-xs leading-5 text-foreground sm:text-sm">
                    {technology}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ENGINEERING CAPABILITIES */}
          <div className="relative mt-5 rounded-b-[2.5rem] bg-burgundy p-6 pt-9 text-background sm:p-8 sm:pt-11">
            
           
            <TornPaperEdge />

            {/* Decorative curved line */}
            <svg
              aria-hidden="true"
              viewBox="0 0 180 100"
              className="pointer-events-none absolute -right-4 -top-5 w-36 opacity-50"
              fill="none"
            >
              <path
                d="M10 90C40 10 90 0 130 20C180 45 130 90 95 80C60 70 100 25 170 5"
                stroke="#F8F6F2"
                strokeWidth="1"
              />
            </svg>

            <div className="relative z-10 mb-7 flex items-center gap-4">
              <h3 className="shrink-0 text-xs font-semibold tracking-[0.13em] sm:text-sm">
                ENGINEERING CAPABILITIES
              </h3>

              <div className="h-px flex-1 bg-background/30" />
            </div>

            <div className="relative z-10 grid gap-x-6 sm:grid-cols-2">
              {capabilityGroups.map((group, index) => (
                <article
                  key={group.number}
                  className={[
                    "py-6",
                    index < 2 ? "border-b border-background/25" : "",
                    index % 2 === 0
                      ? "sm:border-r sm:border-background/25 sm:pr-5"
                      : "sm:pl-1",
                    index >= 2
                      ? "sm:border-t sm:border-background/25"
                      : "",
                  ].join(" ")}
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose/70 font-serif text-xl text-burgundy">
                      {group.icon}
                    </span>

                    <div>
                      <h4 className="text-sm font-medium leading-5 sm:text-base">
                        {group.title}
                      </h4>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2 pl-1">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-start gap-2 text-xs leading-5 text-background/85 sm:text-sm"
                      >
                        <span className="text-rose">•</span>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="mt-14 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="font-serif text-2xl text-burgundy">✦</span>
          <p className="text-[10px] tracking-[0.18em] text-muted">
            ALWAYS LEARNING. ALWAYS IMPROVING.
          </p>
        </div>

        <p className="font-serif text-lg italic text-burgundy">
          Built with intention.
        </p>
      </div>
    </section>
  );
}