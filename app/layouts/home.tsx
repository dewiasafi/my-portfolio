import Marquee from "../components/marquee";

export default function Home() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="container-editorial py-16 sm:py-18 lg:py-16"
    >
      <div className="hero-layout">
        <div className="relative z-10 min-w-0">
          <p className="hero-role">
            <span className="flex items-center gap-3">
              <span className="hidden h-px w-8 bg-burgundy sm:block" />
              Frontend Developer
            </span>

            <span className="hero-role-divider hidden sm:inline">·</span>

            <span className="text-foreground">
              Jakarta - Indonesia
            </span>
          </p>
          <h1 id="hero-title" className="hero-title connect-highlight">
            Building digital
            <br />
            experiences with
            <br />
            <span className="italic text-burgundy">
              intention.
            </span>
          </h1>

          <p className="hero-description">
            Frontend Developer with 2+ years of experience
            developing, maintaining, and improving web
            applications with a focus on usability and
            performance.
          </p>
        </div>


        <div aria-hidden="true" className="hero-visual">
          <div className="relative isolate aspect-4/5 overflow-hidden border border-border bg-surface p-[6%]">
            <div className="relative z-10 flex items-center justify-between border-b border-border pb-[6%]">
              <span className="text-[clamp(6px,0.8vw,10px)] tracking-[0.18em] text-muted">
                A DIGITAL PRACTICE
              </span>
            </div>

            <div className="absolute left-[12%] top-[22%] aspect-square w-[72%] rounded-full bg-rose" />

            <div className="absolute right-[8%] top-[32%] aspect-square w-[66%] rotate-12 border border-burgundy" />

            <div className="absolute left-[21%] top-[40%] flex aspect-square w-[58%] items-center justify-center rounded-full bg-burgundy">
              <span className="font-serif text-[clamp(2rem,5vw,4.5rem)] italic text-background">
                D.
              </span>
            </div>

            <div className="absolute bottom-[6%] left-[6%] right-[6%] z-10 flex items-end justify-between border-t border-border pt-[4%]">
              <div className="min-w-0">
                <p className="mb-1 text-[clamp(6px,0.8vw,10px)] tracking-[0.12em] text-muted">
                  DESIGN MEETS CODE
                </p>
                <p className="font-serif text-[clamp(0.7rem,1.5vw,1.125rem)] italic leading-tight">
                  Thoughtfully built.
                </p>
              </div>

              <span className="mb-1 ml-2 h-3 w-3 shrink-0 bg-butter sm:h-4 sm:w-4" />
            </div>
          </div>

          <span className="absolute -right-2 top-[10%] z-20 bg-butter px-2 py-2 text-[clamp(6px,0.7vw,10px)] tracking-wider sm:-right-3 sm:px-3">
            CODE WITH CARE ✳
          </span>
        </div>

      </div>


      <div className="hero-bottom">
        <Marquee
          items={["REACT", "TYPESCRIPT", "WEB DEVELOPMENT"]}
          duration={45}
        />
      </div>

    </section>
  );
}
