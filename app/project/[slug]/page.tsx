import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { FiArrowLeft } from "react-icons/fi";
import Crosshair from "@/app/components/crossHair";
import Footer from "@/app/layouts/footer";
import { getProjectBySlug, getProjects } from "@/lib/portfolio-data";
import {
  PROJECT_CATEGORY_CONFIG,
  PROJECT_STATUS_CONFIG,
} from "@/types/portfolio";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  const projects = getProjects();

  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project not found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  return {
    title: project.title,
    description: project.description,
    alternates: {
      canonical: `/project/${project.slug}`,
    },
    openGraph: {
      type: "article",
      url: `/project/${project.slug}`,
      title: project.title,
      description: project.description,
      images: [
        {
          url: "/assets/images/og-image.png",
          width: 1200,
          height: 630,
          alt: `${project.title} — case study`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: ["/assets/images/og-image.png"],
    },
  };
}

/**
 * Page wrapper: does NOT await params, so Next can prerender the shell
 * instantly and stream the content inside <Suspense>.
 */
export default function ProjectDetailPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <main
          className="container-editorial min-h-screen bg-background"
          aria-busy="true"
        />
      }
    >
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}

async function ProjectDetailContent({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const detail = project.detail;

  const categoryLabel = PROJECT_CATEGORY_CONFIG[project.category].label;

  const statusLabel = project.status
    ? PROJECT_STATUS_CONFIG[project.status].label
    : "Not specified";

  const roleLabel = detail.role || "Frontend Developer";

  return (
    <main className="container-editorial min-h-screen bg-background text-foreground">
      <header className="pt-6 sm:pt-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-foreground/20 pb-3">
          <Link
            href="/#work"
            className="inline-flex min-h-6 items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-burgundy transition-transform hover:-translate-x-1 sm:text-xs"
          >
            <FiArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Portfolio</span>
          </Link>

          <div className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.2em] text-foreground/70 sm:text-[10px]">
            <span>CASE DOSSIER · {project.id}</span>
            {detail.period && (
              <>
                <span>·</span>
                <span>{detail.period}</span>
              </>
            )}
          </div>
        </div>

        <div className="rule-double my-3" aria-hidden="true" />

        <div className="py-6 sm:py-10">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-2 w-2 bg-burgundy" />
            <p className="section-tag">
              {categoryLabel} · SPECIAL ARCHIVAL REPORT
            </p>
          </div>

          <h1 className="heading max-w-4xl font-bold tracking-tight text-foreground">
            {project.title}
          </h1>

          <p className="subtitle mt-4 max-w-2xl text-foreground/80 sm:text-base">
            {project.description}
          </p>
        </div>

        <div
          className={`grid grid-cols-2 divide-y divide-foreground/20 border-y border-foreground/30 sm:grid-cols-4 sm:divide-y-0 ${
            detail.period ? "sm:divide-x" : "sm:grid-cols-3 sm:divide-x"
          }`}
        >
          <div className="p-3 sm:p-4">
            <span className="meta block text-muted">ROLE</span>
            <p className="mt-1 font-serif text-sm font-semibold text-foreground sm:text-base">
              {roleLabel}
            </p>
          </div>

          {detail.period && (
            <div className="p-3 sm:p-4">
              <span className="meta block text-muted">TIMELINE</span>
              <p className="mt-1 font-serif text-sm font-semibold text-foreground sm:text-base">
                {detail.period}
              </p>
            </div>
          )}

          <div className="p-3 sm:p-4">
            <span className="meta block text-muted">STATUS</span>
            <p className="mt-1 font-serif text-sm font-semibold text-burgundy sm:text-base">
              {statusLabel}
            </p>
          </div>

          <div className="p-3 sm:p-4">
            <span className="meta block text-muted">CLIENT / CATEGORY</span>
            <p className="mt-1 font-serif text-sm font-semibold text-foreground sm:text-base">
              {categoryLabel}
            </p>
          </div>
        </div>
      </header>

      <section className="py-8 sm:py-12">
        <div className="relative aspect-video w-full overflow-hidden border-2 border-foreground/80 bg-surface shadow-md">
          <Image
            src={project.image}
            alt={project.imageAlt || project.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
            unoptimized
          />

          <div className="pointer-events-none absolute right-4 top-4 opacity-70">
            <Crosshair size={24} color="var(--color-foreground)" />
          </div>

          <div className="pointer-events-none absolute left-4 top-4 opacity-40">
            <Crosshair size={18} color="var(--color-foreground)" />
          </div>

          <span className="absolute bottom-4 left-4 border border-foreground/40 bg-background/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-foreground sm:text-xs">
            ARCHIVAL PLATE · {project.id}
          </span>
        </div>

        <p className="mt-3 text-right font-serif text-[11px] italic text-muted sm:text-xs">
          Fig. 1.0 — Project visual representation.
        </p>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-10 lg:col-span-8">
            <div>
              <div className="flex items-center gap-3 border-b border-foreground/20 pb-3">
                <span className="h-2 w-2 bg-burgundy" />
                <h2 className="meta text-burgundy">
                  EXECUTIVE SUMMARY & SYSTEM CONTEXT
                </h2>
              </div>

              <div className="mt-6 space-y-4">
                {detail.overview.map((paragraph, index) => (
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

                {/* System Architecture */}
                {detail.diagrams?.length ? (
                  <section className="space-y-6">
                    <div className="flex items-center gap-3 border-b border-foreground/20 pb-3">
                      <span className="h-2 w-2 bg-burgundy" />
                      <h2 className="meta text-burgundy">
                        SYSTEM ARCHITECTURE
                      </h2>
                    </div>

                    {detail.diagrams.map((diagram) => (
                      <div key={diagram.id}>
                        <h3 className="font-serif text-xl font-semibold text-foreground sm:text-2xl">
                          {diagram.title}
                        </h3>

                        {diagram.description && (
                          <p className="body mt-2 max-w-2xl">
                            {diagram.description}
                          </p>
                        )}

                        <figure className="mt-5">
                          <div className="relative aspect-video w-full overflow-hidden border border-foreground/25 bg-surface p-3 sm:p-6">
                            <Image
                              src={diagram.image}
                              alt={diagram.imageAlt || diagram.title}
                              fill
                              sizes="(max-width: 1024px) 100vw, 66vw"
                              className="object-contain"
                              unoptimized
                            />
                          </div>

                          <figcaption className="mt-3 text-right font-serif text-[11px] italic text-muted sm:text-xs">
                            Fig. — {diagram.title}
                          </figcaption>
                        </figure>
                      </div>
                    ))}
                  </section>
                ) : null}
              </div>
            </div>

            {detail.quote && (
              <div className="relative border-y-2 border-burgundy/40 bg-surface/60 p-6 sm:p-8">
                <span className="font-serif text-3xl text-burgundy/60">“</span>
                <p className="font-serif text-lg font-medium italic text-foreground sm:text-xl">
                  {detail.quote.text}
                </p>
                <p className="mt-3 text-right text-[10px] font-bold uppercase tracking-[0.18em] text-burgundy">
                  — {detail.quote.attribution}
                </p>
              </div>
            )}

            {detail.responsibilities && detail.responsibilities.length > 0 && (
              <div>
                <div className="flex items-center gap-3 border-b border-foreground/20 pb-3">
                  <span className="h-2 w-2 bg-burgundy" />
                  <h2 className="meta text-burgundy">
                    SCOPE OF RESPONSIBILITIES
                  </h2>
                </div>

                <ul className="mt-6 space-y-4">
                  {detail.responsibilities.map((item, index) => (
                    <li key={index} className="body flex items-start gap-3">
                      <span className="shrink-0 font-bold text-burgundy">
                        ―
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {detail.challenges && detail.challenges.length > 0 && (
              <div>
                <div className="flex items-center gap-3 border-b border-foreground/20 pb-3">
                  <span className="h-2 w-2 bg-burgundy" />
                  <h2 className="meta text-burgundy">TECHNICAL CHALLENGES</h2>
                </div>

                <ul className="mt-6 space-y-4">
                  {detail.challenges.map((challenge, index) => (
                    <li key={index} className="body flex items-start gap-3">
                      <span className="shrink-0 font-bold text-burgundy">
                        ―
                      </span>
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <div className="flex items-center gap-3 border-b border-foreground/20 pb-3">
                <span className="h-2 w-2 bg-burgundy" />
                <h2 className="meta text-burgundy">
                  KEY DELIVERABLES & TECHNICAL MILESTONES
                </h2>
              </div>

              <ul className="mt-6 space-y-4">
                {detail.highlights.map((highlight, index) => (
                  <li key={index} className="body flex items-start gap-3">
                    <span className="shrink-0 font-bold text-burgundy">―</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {detail.outcomes && detail.outcomes.length > 0 && (
              <div>
                <div className="flex items-center gap-3 border-b border-foreground/20 pb-3">
                  <span className="h-2 w-2 bg-burgundy" />
                  <h2 className="meta text-burgundy">PROJECT OUTCOMES</h2>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {detail.outcomes.map((outcome, index) => (
                    <div
                      key={index}
                      className="border border-foreground/20 bg-surface p-5"
                    >
                      <p className="font-serif text-2xl font-bold text-burgundy">
                        {outcome.value}
                      </p>
                      <h3 className="meta mt-2 text-foreground">
                        {outcome.label}
                      </h3>
                      {outcome.description && (
                        <p className="body mt-2 text-xs">
                          {outcome.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {detail.gallery && detail.gallery.length > 0 && (
              <div>
                <div className="flex items-center gap-3 border-b border-foreground/20 pb-3">
                  <span className="h-2 w-2 bg-burgundy" />
                  <h2 className="meta text-burgundy">PROJECT GALLERY</h2>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                  {detail.gallery.map((item, index) => (
                    <figure key={index}>
                      <div className="relative aspect-video overflow-hidden border border-foreground/25 bg-surface">
                        <Image
                          src={item.image}
                          alt={item.alt}
                          fill
                          sizes="(max-width: 640px) 100vw, 50vw"
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                      {item.caption && (
                        <figcaption className="mt-2 font-serif text-xs italic text-muted">
                          {item.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-8 lg:col-span-4 lg:border-l lg:border-foreground/15 lg:pl-8">
            <div className="border border-foreground/30 bg-surface p-6 shadow-xs">
              <div className="mb-4 border-b border-foreground/20 pb-2">
                <h3 className="meta text-burgundy">SPECIFICATION DOSSIER</h3>
              </div>

              <dl className="space-y-4">
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                    Project Status
                  </dt>
                  <dd className="mt-1 font-serif text-sm font-semibold text-foreground">
                    {statusLabel}
                  </dd>
                </div>

                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                    Engineering Role
                  </dt>
                  <dd className="mt-1 font-serif text-sm font-semibold text-foreground">
                    {roleLabel}
                  </dd>
                </div>
              </dl>
            </div>

            <div>
              <h3 className="meta mb-3 text-foreground">TECHNOLOGY ARSENAL</h3>

              <div className="flex flex-wrap gap-2">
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

            {detail.links && detail.links.length > 0 && (
              <div className="border-t border-foreground/20 pt-6">
                <h3 className="meta mb-3 text-burgundy">PROJECT LINKS</h3>

                <div className="flex flex-col gap-2.5">
                  {detail.links.map((link) => (
                    <a
                      key={`${link.type}-${link.url}`}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary w-full text-center"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            )}

            <div className="border-t border-foreground/20 pt-6">
              <h3 className="meta mb-2 text-burgundy">NEXT STEPS</h3>
              <p className="body text-xs">
                Interested in discussing this implementation or exploring
                collaboration opportunities?
              </p>

              <div className="mt-4 flex flex-col gap-2.5">
                <Link
                  href="/#contact"
                  className="btn-primary w-full text-center"
                >
                  Send Inquiry
                </Link>

                <Link
                  href="/#work"
                  className="btn-secondary w-full text-center"
                >
                  View Other Works
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </main>
  );
}