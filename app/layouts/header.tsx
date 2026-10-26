type NavItem = {
  label: string;
  href: `#${string}`;
};

const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
];

export default function Header() {
  return (
    <header className="container-editorial border-b border-border py-5 sm:py-6">
      {/* Main row */}
      <div className="flex items-center justify-between gap-4">
        {/* Wordmark */}
        <a
          href="#home"
          aria-label="Dewi Ayu, back to home"
          className="underline-reveal shrink-0 font-serif text-xl font-semibold tracking-tight sm:text-2xl"
        >
          Dewi<span className="text-burgundy">Ayu.</span>
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 sm:flex lg:gap-8"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="underline-reveal whitespace-nowrap text-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="underline-reveal ml-auto shrink-0 font-medium text-sm sm:ml-0 sm:text-base up"
        >
           <span className="connect-highlight">
                Let's <span className="text-burgundy">Connect</span>
            </span>
        </a>
      </div>

      <nav
        aria-label="Mobile navigation"
        className="mt-5 flex items-center justify-center gap-7 border-t border-border pt-4 sm:hidden"
      >
        {navItems.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="underline-reveal whitespace-nowrap text-sm"
          >
            {item.label}
          </a>
        ))}
      </nav>
    </header>
  );
}