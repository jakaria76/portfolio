import { site, pages, projects } from "@/data/portfolio";
import { languages, localePath } from "@/data/content";

// Every page of the site in both languages, so Google finds them all.
// Each entry lists its English and Bangla versions (hreflang).
// New pages in `pages` or new projects in src/data/portfolio.js are added automatically.
export default function sitemap() {
  const lastModified = new Date();
  const paths = [
    { path: "/", priority: 1 },
    ...pages.map((page) => ({
      path: page.path,
      priority: page.path === "/projects" || page.path === "/about" ? 0.9 : 0.8,
    })),
    ...projects.map((project) => ({ path: `/projects/${project.slug}`, priority: 0.7 })),
  ];
  const url = (lang, path) => `${site.url}${localePath(lang, path) === "/" ? "" : localePath(lang, path)}`;

  return languages.flatMap((lang) =>
    paths.map(({ path, priority }) => ({
      url: url(lang, path),
      lastModified,
      changeFrequency: "monthly",
      priority: lang === "en" ? priority : Math.round((priority - 0.1) * 10) / 10,
      alternates: { languages: Object.fromEntries(languages.map((l) => [l, url(l, path)])) },
    }))
  );
}
