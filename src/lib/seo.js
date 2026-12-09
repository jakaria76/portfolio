import fs from "fs";
import path from "path";
import { site, skills, education, experience, projects, publications } from "@/data/portfolio";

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

// Metadata for one page: its own title, description, canonical address and
// share preview. The layout adds " | MD. Jakaria Mahmud" after the title.
export function pageMetadata({ path: pagePath, title, description }) {
  const fullTitle = `${title} | ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: pagePath },
    openGraph: {
      type: "website",
      url: pagePath,
      siteName: site.name,
      title: fullTitle,
      description,
      locale: "en_US",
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
    inLanguage: "en",
    publisher: { "@id": personId },
  };
}

// crumbs: [{ name, path }] after Home, e.g. [{ name: "Projects", path: "/projects" }]
export function breadcrumbNode(crumbs) {
  const all = [{ name: "Home", path: "/" }, ...crumbs];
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
export function webPageNode({ path: pagePath, title, description, type = "WebPage", crumbs }) {
  const url = pageUrl(pagePath);
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: `${title} | ${site.name}`,
    description,
    inLanguage: "en",
    isPartOf: { "@id": websiteId },
    about: { "@id": personId },
    ...(type === "ProfilePage" || type === "AboutPage" ? { mainEntity: { "@id": personId } } : {}),
    ...(crumbs && { breadcrumb: { "@id": `${url}#breadcrumb` } }),
  };
}

export function projectNode(project) {
  const url = pageUrl(`/projects/${project.slug}`);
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
export function homeJsonLd() {
  return [
    websiteNode(),
    {
      "@type": "ProfilePage",
      "@id": `${site.url}/#profilepage`,
      url: site.url,
      name: `${site.name} | ${site.title}`,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
      dateModified: new Date().toISOString(),
    },
    personNode(),
    ...projects.filter(playStoreUrl).map(projectNode),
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
