import Link from "next/link";
import Image from "next/image";
import Crosshair from "../components/crossHair";
import { getProjects } from "@/lib/portfolio-data";
import {
  PROJECT_CATEGORY_CONFIG,
  PROJECT_STATUS_CONFIG,
} from "@/types/portfolio";

export default function Project() {
  const projects = getProjects();

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="container-editorial section-padding relative overflow-hidden"
    >
      <div className="section-header">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 bg-burgundy" />
          <p className="section-tag">
            SECTION III · SELECTED REPERTORY
          </p>
        </div>

        <span className="section-index">
          WORK
        </span>
      </div>

      <div className="relative z-10 mb-12 grid grid-cols-1 gap-6 sm:mb-14 md:grid-cols-[0.9fr_1.1fr] md:items-end md:gap-10 lg:mb-16 lg:gap-16 xl:gap-24">
        <div>
          <h2 id="work-title" className="heading-2 max-w-xl">
            A selection of things I&apos;ve built.
          </h2>
        </div>

        <div className="relative md:border-l md:border-foreground/15 md:pl-7 lg:pl-10 xl:pl-12">
          <p className="body max-w-xl">
            A curated collection of my work, spanning enterprise applications, independent projects, and technical explorations.
          </p>
        </div>
      </div>

      <div className="relative z-10 grid grid-cols-1 gap-x-10 gap-y-12 sm:gap-y-16 md:grid-cols-2 lg:gap-x-12 lg:gap-y-20">
        {projects.map((project) => (
          <article key={project.id} className="group min-w-0">
            <div className="relative aspect-4/3 overflow-hidden border border-foreground/30 bg-surface">
              <Image
                src={project.image}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                unoptimized
              />

              <div className="pointer-events-none absolute right-3 top-3 opacity-70">
                <Crosshair
                  size={20}
                  color="var(--color-foreground)"
                />
              </div>

              <div className="pointer-events-none absolute left-3 top-3 opacity-40">
                <Crosshair
                  size={14}
                  color="var(--color-foreground)"
                />
              </div>
            </div>

            <div className="mt-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-foreground/20 pb-3">
                <p className="meta text-burgundy">
                  {PROJECT_CATEGORY_CONFIG[project.category].label}
                </p>

                {project.status && (
                  <span className="badge-editorial border-foreground/25 text-muted">
                    {PROJECT_STATUS_CONFIG[project.status].label}
                  </span>
                )}
              </div>

              <h3 className="heading-3 mt-4">
                <Link
                  href={`/project/${project.slug}`}
                  className="transition-colors duration-300 hover:text-burgundy"
                >
                  {project.title}
                </Link>
              </h3>

              <p className="body mt-3 max-w-xl">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="badge-tag border-foreground/25 hover:border-burgundy/50 hover:text-burgundy"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
