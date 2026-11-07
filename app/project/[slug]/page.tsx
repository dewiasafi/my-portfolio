import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiExternalLink, FiGithub, FiCheckCircle } from "react-icons/fi";
import Crosshair from "@/app/components/crossHair";
import Footer from "@/app/layouts/footer";
import { getProjectBySlug, getProjects } from "@/lib/portfolio-data";
import type { Project } from "@/types/portfolio";

export async function generateStaticParams() {
  const projects = getProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

const fallbackDummyProject: Project = {
  id: "demo-project",
  slug: "demo",
  number: "01",
  category: "Featured Showcase",
  status: "Production Ready",
  role: "Lead Frontend Engineer",
  period: "2024 — 2026",
  title: "Enterprise Web Architecture & Performance System",
  description: "A comprehensive case study exploring scalable interface engineering, microfrontend state isolation, and modern web telemetry.",
  image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=85",
  imageAlt: "Interface analytics and performance monitoring dashboard",
  technologies: ["React.js", "TypeScript", "Next.js", "Redux", "Tailwind CSS", "REST API"],
  overview: [
    "This project represents a mission-critical initiative designed to optimize frontend delivery pipelines and elevate user ergonomics across distributed module architectures.",
    "Engineered with strict accessibility standards, predictable state synchronizations, and sub-second asset hydration, ensuring seamless workflows under high concurrency."
  ],
  highlights: [
    "Reduced initial JavaScript payload footprint by over 22% through aggressive tree-shaking and module code-splitting.",
    "Formulated modular state boundary contracts preventing memory leaks and cross-module re-renders.",
    "Integrated automated telemetry and error-tracking monitoring to achieve rapid incident root-cause diagnosis."
  ]
};

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug) || fallbackDummyProject;

  return (
    <main className="container-editorial min-h-screen bg-background text-foreground">
      <header className="pt-6 sm:pt-8">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-foreground/20 pb-3">
          <Link
            href="/#work"
            className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-burgundy transition-transform hover:-translate-x-1 sm:text-xs"
          >
            <FiArrowLeft className="h-3.5 w-3.5" />
            <span>Return to Portfolio</span>
          </Link>

          <div className="flex items-center gap-3 text-[9px] font-bold uppercase tracking-[0.2em] text-foreground/70 sm:text-[10px]">
            <span>CASE DOSSIER · NO. {project.number}</span>
            <span>·</span>
            <span>{project.period || "2024 — 2026"}</span>
          </div>
        </div>

        <div className="rule-double my-3" aria-hidden="true" />

        <div className="py-6 sm:py-10">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-2 w-2 bg-burgundy" />
            <p className="section-tag">
              {project.category} · SPECIAL ARCHIVAL REPORT
            </p>
          </div>

          <h1 className="heading max-w-4xl font-bold tracking-tight text-foreground">
            {project.title}
          </h1>

          <p className="subtitle mt-4 max-w-2xl text-foreground/80 sm:text-base">
            {project.description}
          </p>
        </div>

        <div className="grid grid-cols-2 divide-y divide-foreground/20 border-y border-foreground/30 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          <div className="p-3 sm:p-4">
            <span className="meta block text-muted">ROLE</span>
            <p className="mt-1 font-serif text-sm font-semibold text-foreground sm:text-base">
              {project.role || "Frontend Developer"}
            </p>
          </div>

          <div className="p-3 sm:p-4">
            <span className="meta block text-muted">TIMELINE</span>
            <p className="mt-1 font-serif text-sm font-semibold text-foreground sm:text-base">
              {project.period || "2024 — Present"}
            </p>
          </div>

          <div className="p-3 sm:p-4">
            <span className="meta block text-muted">STATUS</span>
            <p className="mt-1 font-serif text-sm font-semibold text-burgundy sm:text-base">
              {project.status || "Production"}
            </p>
          </div>

          <div className="p-3 sm:p-4">
            <span className="meta block text-muted">CLIENT / CATEGORY</span>
            <p className="mt-1 font-serif text-sm font-semibold text-foreground sm:text-base">
              {project.category}
            </p>
          </div>
        </div>
      </header>

      <section className="py-8 sm:py-12">
        <div className="relative aspect-16/9 w-full overflow-hidden border-2 border-foreground/80 bg-surface shadow-md">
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
            ARCHIVAL PLATE NO. {project.number}
          </span>
        </div>

        <p className="mt-3 text-right font-serif text-[11px] italic text-muted sm:text-xs">
          Fig. 1.0 — Visual interface telemetry and architectural layout representation.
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
                {project.overview && project.overview.length > 0 ? (
                  project.overview.map((paragraph, index) => (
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
                  ))
                ) : (
                  <>
                    <p className="body font-semibold text-foreground!">
                      Designed and engineered to resolve high-complexity enterprise workflows, modernizing client-side interaction patterns while safeguarding runtime predictability.
                    </p>
                    <p className="body">
                      The core architecture isolates critical feature dependencies, minimizing bundle overhead and maintaining strict type boundaries across REST API endpoints.
                    </p>
                  </>
                )}
              </div>
            </div>

            <div className="relative border-y-2 border-burgundy/40 bg-surface/60 p-6 sm:p-8">
              <span className="font-serif text-3xl text-burgundy/60">“</span>
              <p className="font-serif text-lg font-medium italic text-foreground sm:text-xl">
                Thoughtful digital interfaces are not merely styled code; they are disciplined systems built for clarity, speed, and lasting maintainability.
              </p>
              <p className="mt-3 text-right text-[10px] font-bold uppercase tracking-[0.18em] text-burgundy">
                — ENGINEERING OBSERVATION NOTE
              </p>
            </div>

            <div>
              <div className="flex items-center gap-3 border-b border-foreground/20 pb-3">
                <span className="h-2 w-2 bg-burgundy" />
                <h2 className="meta text-burgundy">
                  KEY DELIVERABLES & TECHNICAL MILESTONES
                </h2>
              </div>

              <ul className="mt-6 space-y-4">
                {project.highlights && project.highlights.length > 0 ? (
                  project.highlights.map((highlight, index) => (
                    <li key={index} className="body flex items-start gap-3">
                      <span className="shrink-0 font-bold text-burgundy">―</span>
                      <span>{highlight}</span>
                    </li>
                  ))
                ) : (
                  [
                    "Engineered reusable interface components conforming strictly to high contrast accessibility guidelines.",
                    "Improved runtime performance and reduced render latency across data-intensive table views.",
                    "Implemented end-to-end type safety and deterministic data-fetching caching policies."
                  ].map((highlight, index) => (
                    <li key={index} className="body flex items-start gap-3">
                      <span className="shrink-0 font-bold text-burgundy">―</span>
                      <span>{highlight}</span>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </div>

          <aside className="space-y-8 lg:col-span-4 lg:border-l lg:border-foreground/15 lg:pl-8">
            <div className="border border-foreground/30 bg-surface p-6 shadow-xs">
              <div className="mb-4 border-b border-foreground/20 pb-2">
                <h3 className="meta text-burgundy">
                  SPECIFICATION DOSSIER
                </h3>
              </div>

              <dl className="space-y-4">
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                    Deployment
                  </dt>
                  <dd className="mt-1 font-serif text-sm font-semibold text-foreground">
                    {project.status} Environment
                  </dd>
                </div>

                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                    Engineering Scope
                  </dt>
                  <dd className="mt-1 font-serif text-sm font-semibold text-foreground">
                    Frontend Architecture, REST API, UI Ergonomics
                  </dd>
                </div>

                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                    Verification
                  </dt>
                  <dd className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-foreground">
                    <FiCheckCircle className="h-3.5 w-3.5 text-burgundy" />
                    <span>Peer-reviewed & Tested</span>
                  </dd>
                </div>
              </dl>
            </div>

            <div>
              <h3 className="meta mb-3 text-foreground">
                TECHNOLOGY ARSENAL
              </h3>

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

            <div className="border-t border-foreground/20 pt-6">
              <h3 className="meta mb-2 text-burgundy">
                NEXT STEPS
              </h3>
              <p className="body text-xs">
                Interested in discussing this implementation or exploring collaboration opportunities?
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
