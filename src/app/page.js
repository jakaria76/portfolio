import { site } from "@/data/portfolio";
import { JsonLd, homeJsonLd, publicFileExists } from "@/lib/seo";
import Preloader from "@/components/Preloader";
import RevealObserver from "@/components/RevealObserver";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Publications from "@/components/Publications";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

// The home page shows the whole portfolio on one page.
// Each section also has its own page (/about, /projects...) for Google.
export default function Home() {
  const hasPhoto = publicFileExists(site.photo);
  const hasResume = publicFileExists(site.resume);

  return (
    <>
      <JsonLd nodes={homeJsonLd()} />
      {site.preloaderSeconds > 0 && <Preloader hasPhoto={hasPhoto} />}
      <RevealObserver />
      <Navbar hasResume={hasResume} />
      <main>
        <Hero hasPhoto={hasPhoto} hasResume={hasResume} />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Publications />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
