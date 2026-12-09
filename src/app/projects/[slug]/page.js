import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, site } from "@/data/portfolio";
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

// One page per project: /projects/biniyog-club, /projects/rojar-alo ...
// Everything shown here comes from the projects list in src/data/portfolio.js.

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

const findProject = (slug) => projects.find((project) => project.slug === slug);

const kind = (project) => (project.category === "mobile" ? "Flutter Mobile App" : "Web Application");

function projectPage(project) {
  const where = project.builtAt ? ` at ${project.builtAt}` : "";
  const onPlay = playStoreUrl(project) ? " Available on Google Play." : "";
  const description = `${project.title}: ${project.description} Built by ${site.name}${where} with ${project.stack
    .slice(0, 3)
    .join(", ")}.${onPlay}`;
  return {
    path: `/projects/${project.slug}`,
    title: `${project.title} – ${project.type} ${kind(project)}`,
    description: description.length > 300 ? `${description.slice(0, 297)}...` : description,
  };
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) return {};
  return pageMetadata(projectPage(project));
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();

  const page = projectPage(project);
  const crumbs = [
    { name: "Projects", path: "/projects" },
    { name: project.title, path: page.path },
  ];
  const others = projects.filter((item) => item.slug !== project.slug);

  return (
    <PageShell>
      <JsonLd
        nodes={[
          websiteNode(),
          webPageNode({ ...page, crumbs }),
          breadcrumbNode(crumbs),
          personNode(),
          projectNode(project),
        ]}
      />

      <article className="relative overflow-hidden pt-28 pb-10 sm:pt-32 sm:pb-12 lg:pt-36">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="animate-float absolute -top-32 left-[10%] h-[380px] w-[380px] rounded-full bg-emerald-500/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          {/* breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-sm text-faint">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-heading">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/projects" className="hover:text-heading">
                  Projects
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
                <span className="rounded-full bg-chip px-3 py-1 text-body ring-1 ring-line">{kind(project)}</span>
              </div>

              <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-heading sm:text-5xl">
                {project.title}
              </h1>

              <p className="mt-3 text-sm text-faint">
                Built by{" "}
                <Link href="/about" className="font-medium text-body hover:text-accent">
                  {site.name}
                </Link>
                {project.builtAt && (
                  <>
                    {" "}
                    at <span className="font-medium text-body">{project.builtAt}</span>
                  </>
                )}
              </p>

              {project.published && (
                <p className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  <PlayIcon className="h-4 w-4" />
                  Published on Google Play
                </p>
              )}

              <p className="mt-5 text-lg leading-relaxed text-body">{project.description}</p>

              <ProjectLinks links={project.links} />
            </div>

            <div data-reveal="right" style={{ "--d": "150ms" }}>
              <ProjectImage project={project} />
            </div>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
            <section data-reveal="up" className="rounded-2xl border border-line bg-card p-5 sm:p-7">
              <h2 className="text-xl font-bold text-heading">Key features</h2>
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
              <h2 className="text-xl font-bold text-heading">Tech stack</h2>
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
              <h2 className="text-2xl font-bold text-heading">More projects</h2>
              <Link href="/projects" className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover">
                All projects
                <ArrowRightIcon className="h-4 w-4" />
              </Link>
            </div>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/projects/${item.slug}`}
                    className="group flex h-full items-center justify-between gap-4 rounded-xl border border-line bg-card px-4 py-3.5 transition-colors hover:border-accent/40"
                  >
                    <span>
                      <span className="block font-semibold text-heading">{item.title}</span>
                      <span className="mt-0.5 block text-sm text-muted">
                        {item.type} · {kind(item)}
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

      <MorePages />
    </PageShell>
  );
}
