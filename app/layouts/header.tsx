"use client";

import { useEffect, useRef } from "react";
import { getNavigation, getProfile } from "@/lib/portfolio-data";

export default function Header() {
  const profile = getProfile();
  const navigation = getNavigation();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    const updateOffset = () => {
      const height = header.getBoundingClientRect().height;
      document.documentElement.style.setProperty(
        "--header-offset",
        `${height}px`
      );
    };

    updateOffset();

    const observer = new ResizeObserver(updateOffset);
    observer.observe(header);

    return () => observer.disconnect();
  }, []);

  return (
    <header ref={headerRef} className="container-editorial site-header pt-4">
      <div className="grid grid-cols-2 items-center gap-2 py-1 lg:grid-cols-3">
        <span className="meta col-span-2 row-start-1 text-center lg:col-span-1 lg:col-start-2">
          PORTFOLIO EDITION
        </span>

        <span className="meta col-start-1 row-start-2 text-left lg:col-start-1 lg:row-start-1">
         VOL. I · NO. 01
        </span>

        <span className="meta col-start-2 row-start-2 text-right lg:col-start-3 lg:row-start-1">
          {profile.location}
        </span>
      </div>

      <div className="rule-double my-3" aria-hidden="true" />

      <div className="py-3 text-center sm:py-4">
        <a
          href="#home"
          aria-label={`${profile.name}, back to front page`}
          className="title max-w-full font-bold transition-opacity hover:opacity-90"
        >
          {profile.name}
        </a>
      </div>

      <div className="rule-double-inverted my-3" aria-hidden="true" />

      <nav
        aria-label="Main navigation"
        className="flex flex-wrap items-center justify-center gap-x-1 gap-y-2 py-2 sm:gap-x-2 md:gap-x-8"
      >
        {navigation.items.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="header-nav"
          >
            {item.label}
          </a>
        ))}

        <a
          href={navigation.cta.href}
          className="header-nav connect-highlight"
        >
          Let&apos;s Connect
        </a>
      </nav>

      <div
        className="mb-6 mt-3 h-px w-full bg-foreground/20"
        aria-hidden="true"
      />
    </header>
  );
}
