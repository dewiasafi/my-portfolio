import DotGrid from "../components/dotGrid";
import OrganicBlob from "../components/originalBlob";
import { getProfile } from "@/lib/portfolio-data";

const highlights = [
  { label: "Focus", value: "User experience" },
  { label: "Approach", value: "Thoughtful code" },
  { label: "Interest", value: "Web performance" },
];

function HighlightsGrid() {
  return (
    <div className="border-y border-foreground/50">
      <div className="grid grid-cols-1 sm:grid-cols-3">
        {highlights.map((item, index) => (
          <div
            key={item.label}
            className={[
              "group relative py-4 sm:py-5 lg:py-6",
              "border-b border-foreground/15 last:border-b-0 sm:border-b-0 sm:border-l sm:border-foreground/15 sm:first:border-l-0",
              index === 0
                ? "sm:pr-3 lg:pr-4"
                : index === 1
                  ? "sm:px-3 lg:px-4"
                  : "sm:pl-3 lg:pl-4",
            ].join(" ")}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="meta font-bold uppercase tracking-[0.16em] text-burgundy! sm:tracking-[0.18em]">
                {item.label}
              </span>
            </div>

            <p className="highlight-value mt-2 warp-break-words transition-colors duration-300 group-hover:text-burgundy sm:mt-3">
              {item.value}
            </p>

            <span className="mt-3 block h-px w-0 bg-burgundy transition-all duration-500 group-hover:w-full sm:mt-4" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function About() {
  const profile = getProfile();

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="container-editorial section-padding relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-4 top-24 opacity-20 sm:top-28"
      >
        <DotGrid rows={6} columns={6} softEdges />
      </div>

      <div className="section-header">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 bg-burgundy" />
          <p className="section-tag">
            SECTION I · BIOGRAPHY & BACKGROUND
          </p>
        </div>

        <span className="section-index">
           ABOUT
        </span>
      </div>

      <div className="grid grid-cols-1 gap-10 sm:gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-10 lg:gap-16 xl:gap-24">
        <div className="about-heading relative flex flex-col items-center md:items-start">
          <div className="relative w-full max-w-lg">
            <OrganicBlob
              blur={12}
              className="pointer-events-none absolute -left-8 -top-8 z-0 w-56 opacity-40 sm:-left-12 sm:-top-10 sm:w-72 md:-left-14 md:-top-12 md:w-80 lg:w-95 xl:w-105"
            />

            <h2
              id="about-title"
              className="heading relative z-10 max-w-lg font-bold text-foreground!"
            >
              Thoughtful by nature,
              <span className="mt-1 block heading-accent">
                technical by craft.
              </span>
            </h2>
          </div>

          <div className="relative z-10 mt-6 flex items-center gap-3 sm:mt-8 sm:gap-4">
            <span className="h-px w-8 bg-burgundy sm:w-12" />
            <span className="subtitle">
              Beyond the code, there&apos;s a story.
            </span>
          </div>
        </div>

        <div className="relative md:border-l md:border-foreground/15 md:pl-7 lg:pl-10 xl:pl-12">
          <div className="space-y-4 sm:space-y-5 lg:space-y-6">
            {profile.aboutParagraphs.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0
                    ? "body font-semibold text-foreground!"
                    : "body"
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <div className="mt-10 hidden lg:block lg:mt-12">
            <HighlightsGrid />
          </div>
        </div>

        <div className="md:col-span-2 lg:hidden">
          <HighlightsGrid />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-0 hidden font-serif text-[10rem] font-bold leading-none text-foreground/2.5 lg:block"
      >
        A.
      </div>
    </section>
  );
}
