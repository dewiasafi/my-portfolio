import Link from "next/link";

export default function NotFound() {
  return (
    <main className="container-editorial flex min-h-screen flex-col justify-center py-16 text-foreground">
      <div className="mx-auto w-full max-w-2xl text-center">
        <div className="mb-4 flex items-center justify-center gap-3">
          <span className="h-2 w-2 bg-burgundy" />
          <p className="section-tag">404 · ARCHIVE NOT FOUND</p>
        </div>

        <p className="meta text-muted">CASE DOSSIER · UNKNOWN</p>

        <h1 className="heading mt-4">
          This page has
          <br />
          <span className="heading-accent">gone missing.</span>
        </h1>

        <p className="body mx-auto mt-6 max-w-lg">
          The page you are looking for may have been moved, renamed, or never
          existed in this archive. Let&apos;s get you back to the portfolio.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn-primary">
            Return to Portfolio
          </Link>

          <Link href="/#work" className="btn-secondary">
            View Selected Work
          </Link>
        </div>
      </div>
    </main>
  );
}
