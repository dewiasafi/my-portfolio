import Marquee from "./marquee";

export default function Home() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="container-editorial py-16 sm:py-24 lg:py-28"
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

        <div
          aria-hidden="true"
          className="hero-visual"
        >
          <div className="relative aspect-4/5 overflow-hidden border border-border bg-surface p-5 sm:p-7">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <span className="text-[10px] tracking-[0.18em] text-muted">
                A DIGITAL PRACTICE
              </span>
            </div>

            <div className="absolute left-[12%] top-[22%] h-40 w-40 rounded-full bg-rose sm:h-48 sm:w-48" />

            <div className="absolute right-[12%] top-[34%] h-36 w-36 rotate-12 border border-burgundy sm:h-44 sm:w-44" />

            <div className="absolute left-[25%] top-[40%] flex h-32 w-32 items-center justify-center rounded-full bg-burgundy sm:h-40 sm:w-40">
              <span className="font-serif text-6xl italic text-background sm:text-7xl">
                D.
              </span>
            </div>

            <div className="absolute bottom-7 left-5 right-5 flex items-end justify-between border-t border-border pt-4 sm:left-7 sm:right-7">
              <div>
                <p className="text-[10px] tracking-[0.16em] text-muted">
                  DESIGN MEETS CODE
                </p>
                <p className="mt-1 font-serif text-lg italic">
                  Thoughtfully built.
                </p>
              </div>

              <span className="h-4 w-4 bg-butter" />
            </div>
          </div>

          <span className="absolute -right-2 top-8 bg-butter px-3 py-2 text-[10px] tracking-wider sm:-right-4">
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
