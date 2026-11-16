import { getProfile } from "@/lib/portfolio-data";

export default async function Footer() {
  "use cache";

  const profile = getProfile();
  const displayYear = new Date().getFullYear();

  return (
    <footer className="relative border-t-2 border-foreground/80 py-10 text-foreground sm:py-14">
      <div className="container-editorial">
        <div className="flex flex-col items-center justify-end gap-4 text-xs font-bold uppercase tracking-[0.18em] text-muted sm:flex-row">
          <p>
            © {displayYear} {profile.name.toUpperCase()}.
          </p>
        </div>
      </div>
    </footer>
  );
}
