import { site } from "@/data/portfolio";
import { getContent } from "@/data/content";
import { JsonLd, homeJsonLd, pageMetadata, publicFileExists } from "@/lib/seo";
import PageShell from "@/components/PageShell";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Publications from "@/components/Publications";
import Education from "@/components/Education";
import Contact from "@/components/Contact";

// The home page (/ and /bn): the whole portfolio on one page.
export function homeMetadata(lang) {
  const { site: content } = getContent(lang);
  return pageMetadata({ path: "/", title: content.title, description: content.description, lang, home: true });
}

export default function HomeView({ lang }) {
  return (
    <PageShell lang={lang} home>
      <JsonLd nodes={homeJsonLd(lang)} />
      <Hero hasPhoto={publicFileExists(site.photo)} hasResume={publicFileExists(site.resume)} lang={lang} />
      <About lang={lang} />
      <Experience lang={lang} />
      <Skills lang={lang} />
      <Projects lang={lang} />
      <Publications lang={lang} />
      <Education lang={lang} />
      <Contact lang={lang} />
    </PageShell>
  );
}
