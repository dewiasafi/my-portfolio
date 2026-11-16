import CircuitTrace from "../components/circuitTrace";
import Illustration from "../components/illustration";
import Sparkle from "../components/sparkle";
import TornPaperEdge from "../components/tornPaperEdge";
import { getSkills } from "@/lib/portfolio-data";

export default async function Skills() {
  "use cache";

  const { techStack, capabilityGroups } = getSkills();
  const currentYear = new Date().getFullYear();

  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="container-editorial section-padding relative overflow-hidden"
    >
      <div className="section-header">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 bg-burgundy" />

          <p className="section-tag">
            SECTION IV · APPARATUS & CAPABILITIES
          </p>
        </div>

        <span className="section-index">
           SKILLS
        </span>
      </div>

      <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-12">
        <div className="relative min-w-0">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-6 top-20 h-72 w-72 rounded-full bg-rose/45 blur-2xl"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 top-32 z-0 w-44 opacity-60 sm:-left-20 sm:w-56 lg:-left-28 lg:top-36 lg:w-64"
          >
            <Illustration />
          </div>

          <Sparkle
            aria-hidden="true"
            size={44}
            glow
            className="absolute -right-2 top-0 z-10 font-serif text-5xl text-burgundy sm:right-4"
          />

          <div className="relative z-10">
            <h2 id="skills-title" className="heading-2 max-w-lg">
              My tools
              <br />
              of the
              <br />
              <span className="heading-accent">
                trade & craft.
              </span>
            </h2>

            <p className="body mt-6 max-w-sm">
              Technologies and practices I use to build, maintain, and improve web applications.
            </p>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-6">
          <div className="card-editorial relative border border-foreground/50 p-6 shadow-xs sm:p-8">
            <div className="mb-6 flex items-center justify-between border-b border-foreground/20 pb-3">
              <h3 className="meta text-burgundy">
                Technologies
              </h3>

              <span className="meta text-muted">
                VER. {currentYear}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-4 sm:gap-x-4">
              {techStack.map((technology) => (
                <div
                  key={technology}
                  className="flex min-w-0 items-center gap-2"
                >
                  <span className="shrink-0 font-serif text-xs text-burgundy">
                    ✦
                  </span>

                  <span className="text-xs font-semibold leading-5 text-foreground sm:text-sm">
                    {technology}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mt-4 rounded-b-[2.5rem] bg-burgundy p-6 pt-9 text-background shadow-xl sm:p-8 sm:pt-11">
            <TornPaperEdge />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-1 right-4 z-10 hidden w-44 opacity-60 sm:block"
            >
              <CircuitTrace
                color="var(--color-rose)"
                accentColor="var(--color-butter)"
              />
            </div>

            <div className="relative z-10 mb-6 flex items-center justify-between border-b border-background/30 pb-3">
              <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-background sm:text-sm">
                Engineering Specifications
              </h3>

              <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-rose sm:text-[10px]">
                Systems & Architecture
              </span>
            </div>

            <div className="relative z-10 grid gap-x-6 sm:grid-cols-2">
              {capabilityGroups.map((group, index) => (
                <article
                  key={group.number}
                  className={[
                    "py-5",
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
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose font-serif text-xl font-bold text-burgundy shadow-xs">
                      {group.icon}
                    </span>

                    <h4 className="text-sm font-bold leading-5 text-background sm:text-base">
                      {group.title}
                    </h4>
                  </div>

                  <ul className="mt-3.5 space-y-2 pl-1">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-start gap-2 text-xs leading-5 text-background/85 sm:text-sm"
                      >
                        <span className="shrink-0 text-butter">•</span>
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-12 flex flex-col gap-4 border-t border-foreground/50 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="font-serif text-xl text-burgundy">✦</span>

          <p className="meta text-foreground">
            ALWAYS LEARNING. ALWAYS IMPROVING.
          </p>
        </div>

        <p className="body font-serif italic text-burgundy!">
          Built with intention.
        </p>
      </div>
    </section>
  );
}
