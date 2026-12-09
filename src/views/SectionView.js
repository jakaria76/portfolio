import { getContent, localePath } from "@/data/content";
import { publications } from "@/data/portfolio";
import {
  JsonLd,
  breadcrumbNode,
  pageMetadata,
  personNode,
  projectNode,
  publicationNode,
  webPageNode,
  websiteNode,
} from "@/lib/seo";
import PageShell from "@/components/PageShell";
import MorePages from "@/components/MorePages";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Publications from "@/components/Publications";
import Education from "@/components/Education";
import Contact from "@/components/Contact";

// One section as its own page: /about, /projects ... and /bn/about, /bn/projects ...
// Titles and descriptions come from `pages` in portfolio.js / portfolio.bn.js.
const sections = {
  "/about": { Component: About, type: "AboutPage" },
  "/experience": { Component: Experience },
  "/skills": { Component: Skills },
  "/projects": { Component: Projects, type: "CollectionPage" },
  "/research": { Component: Publications },
  "/education": { Component: Education },
  "/contact": { Component: Contact, type: "ContactPage" },
};

const findPage = (lang, path) => getContent(lang).pages.find((page) => page.path === path);

export function sectionMetadata(lang, path) {
  return pageMetadata({ ...findPage(lang, path), lang });
}

export default function SectionView({ lang, path }) {
  const page = findPage(lang, path);
  const { Component, type = "WebPage" } = sections[path];
  const crumbs = [{ name: page.label, path: localePath(lang, path) }];

  const extra =
    path === "/projects"
      ? getContent(lang).projects.map((project) => projectNode(project, lang))
      : path === "/research"
        ? publications.map(publicationNode)
        : [];

  return (
    <PageShell lang={lang}>
      <JsonLd
        nodes={[
          websiteNode(),
          webPageNode({ ...page, type, crumbs, lang }),
          breadcrumbNode(crumbs, lang),
          personNode(),
          ...extra,
        ]}
      />
      <Component standalone lang={lang} />
      <MorePages current={path} lang={lang} />
    </PageShell>
  );
}
