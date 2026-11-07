import Crosshair from "../components/crossHair";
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
      className="container-editorial relative pb-16 pt-6 sm:pb-20 sm:pt-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 top-0 z-0 hidden opacity-25 lg:block"
      >
        <TechnicalOrb size={340} blur={20} />
      </div>

      <div className="relative z-10 mb-4 sm:mb-5">
        <p className="text-xs font-bold uppercase tracking-[0.22em] text-burgundy">
          FRONT PAGE — DEVELOPER PROFILE
        </p>
      </div>

      <div className="hero-layout relative z-10">
        <div className="relative z-10 min-w-0 pr-0 lg:pr-8">
          <h1 id="hero-title" className="heading font-bold text-foreground mb-4 sm:mb-6">
            Frontend developer
            <br />
            <span className="font-normal italic text-burgundy">
              and craft maker
            </span>
          </h1>

          <p className="connect-highlight my-2 max-w-2xl font-serif leading-relaxed text-foreground/85 subtitle">
            {profile.highlight}
          </p>

          <p className="mt-10 max-w-xl leading-8 text-muted sm:text-base sm:leading-8">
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

        <div className="hero-visual-background">
          <HeroVisual initial={profile.heroInitial} />
        </div>
      </div>

      <div className="hero-bottom">
        <Marquee items={navigation.marquee} duration={90} />
      </div>
    </section>
  );
}
