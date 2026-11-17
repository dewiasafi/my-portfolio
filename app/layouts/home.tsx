import HeroVisual from "../components/heroVisual";
import Marquee from "../components/marquee";
import TechnicalOrb from "../components/technicalOrb";
import { getNavigation, getProfile } from "@/lib/portfolio-data";

export default function Home() {
  const profile = getProfile();
  const navigation = getNavigation();

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="container-editorial relative overflow-x-clip pb-16 pt-6 sm:pb-20 sm:pt-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-0 z-0 hidden opacity-25 lg:block"
      >
        <TechnicalOrb size={340} blur={20} />
      </div>

      <div className="relative z-10 mb-4 flex items-center gap-3 sm:mb-5">
        <span className="h-2 w-2 bg-burgundy" />
        <p className="section-tag">
          FRONT PAGE · DEVELOPER PROFILE
        </p>
      </div>

      <div className="relative z-10 grid grid-cols-1 items-center pb-24 md:min-h-[30rem] md:pb-8 lg:grid-cols-[1.3fr_0.7fr] lg:gap-8 lg:pb-0">
        <div className="relative z-10 min-w-0 pr-0 lg:col-start-1 lg:row-start-1 lg:pr-8">
          <h1 id="hero-title" className="heading mb-4 font-bold text-foreground sm:mb-6">
            Frontend developer
            <br />
            <span className="heading-accent">
              and craft maker
            </span>
          </h1>

          <p className="subtitle connect-highlight my-2 max-w-2xl leading-relaxed text-foreground/85">
            Building things for the web that feel quiet, intentional, and high-performing
          </p>

          <p className="body mt-10 max-w-xl leading-8 sm:leading-8">
            <span className="font-semibold uppercase tracking-wider text-foreground">
              {profile.shortLocation} —{" "}
            </span>
            {profile.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#work" className="btn-primary">
              Explore
            </a>

            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              Curriculum Vitae (PDF)
            </a>
          </div>
        </div>

        <div className="pointer-events-none absolute right-0 top-24 flex h-[22rem] w-4/5 items-start justify-end opacity-15 md:w-[19rem] lg:pointer-events-auto lg:relative lg:inset-auto lg:col-start-2 lg:row-start-1 lg:h-auto lg:w-auto lg:items-center lg:opacity-100">
          <HeroVisual initial="D." />
        </div>
      </div>

      <div className="relative z-10 mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-foreground/20 pt-5">
        <Marquee items={navigation.marquee} duration={90} />
      </div>
    </section>
  );
}
