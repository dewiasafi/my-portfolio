
"use client";

import { useEffect, useState } from "react";
import { getProfile } from "@/lib/portfolio-data";

export default function Footer() {
  const profile = getProfile();
  const [displayYear, setDisplayYear] = useState<number | null>(null);

  useEffect(() => {
    setDisplayYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="relative border-t-2 border-foreground/80 py-10 text-foreground sm:py-14">
      <div className="container-editorial">
        <div className="flex flex-col items-center justify-end gap-4 text-xs font-bold uppercase tracking-[0.18em] text-muted sm:flex-row">
          <p>
            © {displayYear ?? "2026"} {profile.name.toUpperCase()}.
          </p>
        </div>
      </div>
    </footer>
  );
}
