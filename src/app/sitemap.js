import { site, pages, projects } from "@/data/portfolio";

// Every page of the site, so Google finds them all.
// New pages in `pages` or new projects in src/data/portfolio.js are added automatically.
export default function sitemap() {
  const lastModified = new Date();

  return [
    // English home page and the Bangla page, linked as two languages of the same profile
    ...[site.url, `${site.url}/bn`].map((url) => ({
      url,
      lastModified,
      changeFrequency: "monthly",
      priority: url === site.url ? 1 : 0.9,
      alternates: { languages: { en: site.url, bn: `${site.url}/bn` } },
    })),
    ...pages.map((page) => ({
      url: `${site.url}${page.path}`,
      lastModified,
      changeFrequency: "monthly",
      priority: page.path === "/projects" || page.path === "/about" ? 0.9 : 0.8,
    })),
    ...projects.map((project) => ({
      url: `${site.url}/projects/${project.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    })),
  ];
}
