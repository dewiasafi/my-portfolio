import Header from "./layouts/header";
import Home from "./layouts/home";

const navigation = [
  { label: "Experience", href: "#experience" },
  { label: "Selected Work", href: "#work" },
  { label: "About", href: "#about" },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Header />
      <Home />

      <section
        id="experience"
        aria-label="Experience section placeholder"
        className="container-editorial border-t border-border py-8"
      >
        <p className="text-xs text-muted">
          01 / Experience — coming next
        </p>
      </section>

      <section
        id="work"
        aria-label="Selected work section placeholder"
        className="container-editorial border-t border-border py-8"
      >
        <p className="text-xs text-muted">
          02 / Selected Work — coming next
        </p>
      </section>

      <section
        id="about"
        aria-label="About section placeholder"
        className="container-editorial border-t border-border py-8"
      >
        <p className="text-xs text-muted">
          03 / About — coming next
        </p>
      </section>

      <section
        id="contact"
        aria-label="Contact section placeholder"
        className="container-editorial border-t border-border py-8"
      >
        <p className="text-xs text-muted">
          Contact — coming next
        </p>
      </section>
    </main>
  );
}
