import fs from "fs";
import path from "path";
import { site, skills, education, experience, projects, publications } from "@/data/portfolio";
import { getContent, localePath, names } from "@/data/content";

// Shows your photo / resume button only when the file exists in /public
export function publicFileExists(file) {
  return fs.existsSync(path.join(process.cwd(), "public", file));
}

export const pageUrl = (pagePath = "/") => (pagePath === "/" ? site.url : `${site.url}${pagePath}`);

// The share card made by app/opengraph-image.js. Listed on every page because a
// page that sets its own openGraph would otherwise drop the image.
const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${site.name} | ${site.title}`,
};

// The same page in both languages, for hreflang: { en: "/about", bn: "/bn/about" }
export const languageAlternates = (pagePath) => ({
  en: localePath("en", pagePath),
  bn: localePath("bn", pagePath),
  "x-default": localePath("en", pagePath),
});

// Metadata for one page: its own title, description, canonical address,
// language versions (hreflang) and share preview.
// path is the English form ("/about"); lang "bn" serves it at /bn/about.
// home: true puts your name first ("MD. Jakaria Mahmud (মোঃ জাকারিয়া মাহমুদ) | ...").
export function pageMetadata({ path: pagePath, title, description, lang = "en", home = false }) {
  const name = names(lang);
  const fullTitle = home
    ? `${name.primary} (${name.secondary}) | ${title}`
    : `${title} | ${name.primary}`;
  const url = localePath(lang, pagePath);
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url, languages: languageAlternates(pagePath) },
    openGraph: {
      type: home ? "profile" : "website",
      url,
      siteName: site.name,
      title: fullTitle,
      description,
      locale: lang === "bn" ? "bn_BD" : "en_US",
      alternateLocale: [lang === "bn" ? "en_US" : "bn_BD"],
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  };
}

// ---------------- Structured data (JSON-LD) ----------------
// Tells Google, in its own language, who this site is about.
// Every page repeats the same Person (same @id) so Google ties all pages to you.

export const personId = `${site.url}/#person`;
export const websiteId = `${site.url}/#website`;

export const playStoreUrl = (project) =>
  project.links.find((link) => link.type === "playstore" && link.url)?.url;
export const githubUrl = (project) =>
  project.links.find((link) => link.type === "github" && link.url)?.url;

export function personNode() {
  return {
    "@type": "Person",
    "@id": personId,
    name: site.name,
    alternateName: site.alternateNames,
    url: site.url,
    image: `${site.url}${site.photo}`,
    jobTitle: site.title,
    description: site.description,
    email: `mailto:${site.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dhaka",
      addressCountry: "BD",
    },
    alumniOf: education.map((item) => ({
      "@type": "EducationalOrganization",
      name: item.school,
    })),
    knowsAbout: [...new Set(skills.flatMap((group) => group.items))],
    worksFor: experience
      .filter((job) => job.current)
      .map((job) => ({
        "@type": "Organization",
        name: job.company,
        ...(job.companyUrl && { url: job.companyUrl }),
      })),
    sameAs: [site.github, site.linkedin, site.orcid].filter(Boolean),
    ...(site.orcid && {
      identifier: {
        "@type": "PropertyValue",
        propertyID: "ORCID",
        value: site.orcid.replace("https://orcid.org/", ""),
      },
    }),
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: site.url,
    name: site.name,
    alternateName: site.alternateNames,
    inLanguage: ["en", "bn"],
    publisher: { "@id": personId },
  };
}

// crumbs: [{ name, path }] after Home, e.g. [{ name: "Projects", path: "/projects" }].
// Paths are the page's real address (already /bn/... for Bangla).
export function breadcrumbNode(crumbs, lang = "en") {
  const all = [{ name: getContent(lang).ui.breadcrumb.home, path: localePath(lang, "/") }, ...crumbs];
  return {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl(all.at(-1).path)}#breadcrumb`,
    itemListElement: all.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: pageUrl(crumb.path),
    })),
  };
}

// A web page node. type: WebPage, AboutPage, ContactPage, CollectionPage, ProfilePage
export function webPageNode({ path: pagePath, title, description, type = "WebPage", crumbs, lang = "en" }) {
  const url = pageUrl(localePath(lang, pagePath));
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: `${title} | ${names(lang).primary}`,
    description,
    inLanguage: lang,
    isPartOf: { "@id": websiteId },
    about: { "@id": personId },
    ...(type === "ProfilePage" || type === "AboutPage" ? { mainEntity: { "@id": personId } } : {}),
    ...(crumbs && { breadcrumb: { "@id": `${url}#breadcrumb` } }),
  };
}

export function projectNode(project, lang = "en") {
  const url = pageUrl(localePath(lang, `/projects/${project.slug}`));
  const play = playStoreUrl(project);
  const repo = githubUrl(project);
  const common = {
    "@id": `${url}#software`,
    name: project.title,
    description: project.description,
    url,
    author: { "@id": personId },
    keywords: project.stack.join(", "),
    ...(project.logo && { image: `${site.url}${project.logo}` }),
  };

  if (project.category === "mobile") {
    return {
      "@type": "MobileApplication",
      ...common,
      operatingSystem: "Android",
      applicationCategory: `${project.type}Application`,
      ...(play && { installUrl: play, sameAs: [play, repo].filter(Boolean) }),
      ...(!play && repo && { sameAs: repo }),
    };
  }
  return {
    "@type": "SoftwareSourceCode",
    ...common,
    ...(repo && { codeRepository: repo }),
    programmingLanguage: project.stack,
  };
}

export function publicationNode(paper) {
  return {
    "@type": "ScholarlyArticle",
    headline: paper.title,
    url: paper.url,
    sameAs: `https://doi.org/${paper.doi}`,
    datePublished: "2026-10-26",
    abstract: paper.summary,
    keywords: paper.tags.join(", "),
    author: paper.authors.map((name) =>
      name === paper.highlight ? { "@id": personId } : { "@type": "Person", name }
    ),
    isPartOf: {
      "@type": "Periodical",
      name: paper.journal,
      publisher: { "@type": "Organization", name: paper.publisher },
    },
  };
}

// Home page: the full profile with every app and the paper.
export function homeJsonLd(lang = "en") {
  const content = getContent(lang);
  const url = pageUrl(localePath(lang, "/"));
  const name = names(lang);
  return [
    websiteNode(),
    {
      "@type": "ProfilePage",
      "@id": `${url}#profilepage`,
      url,
      name: `${name.primary} (${name.secondary}) | ${content.site.title}`,
      description: content.site.description,
      inLanguage: lang,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
      dateModified: new Date().toISOString(),
    },
    personNode(),
    ...content.projects.filter(playStoreUrl).map((project) => projectNode(project, lang)),
    ...publications.map(publicationNode),
  ];
}

export function JsonLd({ nodes }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }),
      }}
    />
  );
}
