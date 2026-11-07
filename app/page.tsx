import About from "./layouts/about";
import Contact from "./layouts/contact";
import Experience from "./layouts/experience";
import Footer from "./layouts/footer";
import Header from "./layouts/header";
import Home from "./layouts/home";
import Project from "./layouts/project";
import Skills from "./layouts/skill";

export default function Page() {
  return (
    <main className="container-editorial min-h-screen bg-background text-foreground">
      <Header />
      <div className="site-content">
        <Home />
        <About />
        <Experience />
        <Project />
        <Skills />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
