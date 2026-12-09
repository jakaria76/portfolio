import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent, localePath, names } from "@/data/content";
import {
  JsonLd,
  breadcrumbNode,
  pageMetadata,
  personNode,
  playStoreUrl,
  projectNode,
  webPageNode,
  websiteNode,
} from "@/lib/seo";
import PageShell from "@/components/PageShell";
import MorePages from "@/components/MorePages";
import { ProjectImage, ProjectLinks } from "@/components/Projects";
import { ArrowRightIcon, PlayIcon } from "@/components/Icons";

// One page per project: /projects/biniyog-club and /bn/projects/biniyog-club ...
// Everything shown here comes from the projects list in portfolio.js / portfolio.bn.js.

export const projectParams = () => getContent("en").projects.map((project) => ({ slug: project.slug }));

const findProject = (lang, slug) => getContent(lang).projects.find((project) => project.slug === slug);

function projectPage(lang, project) {
  const { ui } = getContent(lang);
  const kind = ui.projects.kind[project.category];
  const stack = project.stack.slice(0, 3).join(", ");
  const description =
    lang === "bn"
      ? `${project.title}: ${project.description} ${names("bn").primary}-এর তৈরি, ${stack} দিয়ে।${
          playStoreUrl(project) ? " গুগল প্লে-তে পাওয়া যায়।" : ""
        }`
      : `${project.title}: ${project.description} Built by ${names("en").primary}${
          project.builtAt ? ` at ${project.builtAt}` : ""
        } with ${stack}.${playStoreUrl(project) ? " Available on Google Play." : ""}`;
  return {
    path: `/projects/${project.slug}`,
    title: `${project.title} – ${project.type} ${kind}`,
    description: description.length > 300 ? `${description.slice(0, 297)}...` : description,
  };
}

export async function projectMetadata(lang, params) {
  const { slug } = await params;
  const project = findProject(lang, slug);
  if (!project) return {};
  return pageMetadata({ ...projectPage(lang, project), lang });
}

export default async function ProjectView({ lang, params }) {
  const { slug } = await params;
  const project = findProject(lang, slug);
  if (!project) notFound();

  const { projects, ui } = getContent(lang);
  const t = ui.projects;
  const page = projectPage(lang, project);
  const crumbs = [
    { name: getContent(lang).pages.find((p) => p.path === "/projects").label, path: localePath(lang, "/projects") },
    { name: project.title, path: localePath(lang, page.path) },
  ];
  const others = projects.filter((item) => item.slug !== project.slug);

  return (
    <PageShell lang={lang}>
      <JsonLd
        nodes={[
          websiteNode(),
          webPageNode({ ...page, crumbs, lang }),
          breadcrumbNode(crumbs, lang),
          personNode(),
          projectNode(project, lang),
        ]}
      />

      <article className="relative overflow-hidden pt-28 pb-10 sm:pt-32 sm:pb-12 lg:pt-36">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="animate-float absolute -top-32 left-[10%] h-[380px] w-[380px] rounded-full bg-emerald-500/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          {/* breadcrumb */}
          <nav aria-label={ui.breadcrumb.label} className="text-sm text-faint">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href={localePath(lang, "/")} className="hover:text-heading">
                  {ui.breadcrumb.home}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={crumbs[0].path} className="hover:text-heading">
                  {crumbs[0].name}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-body">
                {project.title}
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
            <div data-reveal="left">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="rounded-full bg-accent/10 px-3 py-1 text-accent">{project.type}</span>
                <span className="rounded-full bg-chip px-3 py-1 text-body ring-1 ring-line">{t.kind[project.category]}</span>
              </div>

              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-heading sm:text-5xl">
                {project.title}
              </h1>

              <p className="mt-3 text-sm text-faint">
                {t.builtBy[0]}
                <Link href={localePath(lang, "/about")} className="font-medium text-body hover:text-accent">
                  {names(lang).primary}
                </Link>
                {project.builtAt && (
                  <>
                    {t.builtBy[1]}
                    <span className="font-medium text-body">{project.builtAt}</span>
                    {t.builtBy[2]}
                  </>
                )}
              </p>

              {project.published && (
                <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  <PlayIcon className="h-4 w-4" />
                  {t.published}
                </p>
              )}

              <p className="mt-5 text-lg leading-relaxed text-body">{project.description}</p>

              <ProjectLinks links={project.links} lang={lang} />
            </div>

            <div data-reveal="right" style={{ "--d": "150ms" }}>
              <ProjectImage project={project} lang={lang} />
            </div>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
            <section data-reveal="up" className="rounded-2xl border border-line bg-card p-5 sm:p-7">
              <h2 className="text-xl font-bold text-heading">{t.features}</h2>
              <ul className="mt-4 space-y-3 text-muted">
                {project.highlights.map((point) => (
                  <li key={point} className="flex gap-3 leading-relaxed">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
            </section>

            <section data-reveal="up" style={{ "--d": "120ms" }} className="rounded-2xl border border-line bg-card p-5 sm:p-7">
              <h2 className="text-xl font-bold text-heading">{t.stack}</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li key={tech} className="rounded-md bg-chip px-3 py-1.5 text-sm text-body ring-1 ring-line">
                    {tech}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* other projects: links between project pages */}
          <section className="mt-14">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 className="text-2xl font-bold text-heading">{t.more}</h2>
              <Link
                href={localePath(lang, "/projects")}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover"
              >
                {t.all}
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={localePath(lang, `/projects/${item.slug}`)}
                    className="group flex h-full items-center justify-between gap-4 rounded-xl border border-line bg-card px-4 py-3.5 transition-colors hover:border-accent/40"
                  >
                    <span>
                      <span className="block font-semibold text-heading">{item.title}</span>
                      <span className="mt-0.5 block text-sm text-muted">
                        {item.type} · {t.kind[item.category]}
                      </span>
                    </span>
                    <ArrowRightIcon className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>

      <MorePages path={page.path} lang={lang} />
    </PageShell>
  );
}
