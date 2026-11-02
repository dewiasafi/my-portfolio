import OrganicBlob from "../components/originalBlob";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="container-editorial py-20 sm:py-24 lg:py-32"
    >
      <div className="mb-10 flex items-center gap-4 sm:mb-14">
        <span className="h-px w-8 bg-burgundy" />

        <p className="text-xs uppercase tracking-[0.2em] text-burgundy">
          A little about me
        </p>

        <span className="ml-auto font-serif text-sm italic text-muted">
          01 / About
        </span>
      </div>

      <div className="grid grid-cols-1 gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16 lg:gap-24">
        <div>
          <h2
            id="about-title"
            className="max-w-md font-serif text-4xl leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          >
            Thoughtful by nature,
            <span className="italic text-burgundy">
              {" "}technical by craft.
            </span>
               <OrganicBlob
              blur={10}
              className=" absolute z-99 w-72 opacity-30 md:opacity-75"
            />           
          </h2>
        </div>

        {/* Right column */}
        <div className="max-w-2xl">
          <p className="text-base leading-8 text-foreground sm:text-lg sm:leading-9">
            I’m a Frontend Developer with 2+ years of experience
            building and maintaining web applications. I enjoy
            turning complex requirements into interfaces that
            feel clear, intuitive, and reliable.
          </p>

          <p className="mt-5 text-sm leading-7 text-muted sm:mt-6 sm:text-base sm:leading-8">
            My work involves developing React-based applications,
            integrating APIs, troubleshooting production issues,
            and improving application performance. I value
            thoughtful implementation, maintainable code, and
            continuous learning.
          </p>

          <div className="mt-8 grid grid-cols-1 border-y border-border sm:grid-cols-3">
            <div className="border-b border-border py-4 sm:border-b-0 sm:border-r sm:pr-4">
              <span className="text-[10px] uppercase tracking-[0.16em] text-muted">
                Focus
              </span>
              <p className="mt-1 font-serif text-lg">
                User experience
              </p>
            </div>

            <div className="border-b border-border py-4 sm:border-b-0 sm:border-r sm:px-4">
              <span className="text-[10px] uppercase tracking-[0.16em] text-muted">
                Approach
              </span>
              <p className="mt-1 font-serif text-lg">
                Thoughtful code
              </p>
            </div>

            <div className="py-4 sm:pl-4">
              <span className="text-[10px] uppercase tracking-[0.16em] text-muted">
                Interest
              </span>
              <p className="mt-1 font-serif text-lg">
                Web performance
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
