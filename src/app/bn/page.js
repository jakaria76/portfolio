import Link from "next/link";
import { bangla, projects, publications, site } from "@/data/portfolio";
import {
  JsonLd,
  breadcrumbNode,
  pageMetadata,
  personNode,
  webPageNode,
  websiteNode,
} from "@/lib/seo";
import PageShell from "@/components/PageShell";
import { RichText } from "@/components/About";
import { ArrowRightIcon, GitHubIcon, LinkedInIcon, MailIcon, MapPinIcon } from "@/components/Icons";

// The Bangla version of the profile (/bn). All Bangla text is in
// src/data/portfolio.js (bangla), so it can be edited in one place.

const page = { path: "/bn", title: bangla.title, description: bangla.description };
const base = pageMetadata(page);

export const metadata = {
  ...base,
  // hreflang: the English home page and this page are the same profile in two languages
  alternates: { canonical: "/bn", languages: { en: "/", bn: "/bn", "x-default": "/" } },
  openGraph: { ...base.openGraph, locale: "bn_BD", alternateLocale: ["en_US"] },
};

function Block({ title, children, delay = 0 }) {
  return (
    <section data-reveal="up" style={{ "--d": `${delay}ms` }} className="rounded-2xl border border-line bg-card p-5 sm:p-7">
      <h2 className="text-xl font-bold text-heading">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}

export default function BanglaPage() {
  const crumbs = [{ name: "বাংলা", path: "/bn" }];
  const paper = publications[0];

  return (
    <PageShell>
      <JsonLd
        nodes={[
          websiteNode(),
          { ...webPageNode({ ...page, type: "ProfilePage", crumbs }), inLanguage: "bn" },
          breadcrumbNode(crumbs),
          personNode(),
        ]}
      />

      <div lang="bn" className="relative overflow-hidden pt-28 pb-14 sm:pt-32 sm:pb-16 lg:pt-36">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="animate-float absolute -top-32 left-[10%] h-[380px] w-[380px] rounded-full bg-emerald-500/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <p className="flex items-center gap-3 text-sm font-semibold uppercase tracking-widest text-accent">
            <span className="block h-px w-10 bg-accent" aria-hidden="true" />
            বাংলা প্রোফাইল
          </p>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-heading sm:text-6xl">
            {site.nameBn}
          </h1>
          <p lang="en" className="mt-2 text-lg font-semibold text-muted sm:text-xl">
            {site.name}
          </p>
          <p className="mt-3 text-xl font-semibold sm:text-2xl">
            <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">{bangla.role}</span>
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm text-faint">
            <MapPinIcon className="h-4 w-4" />
            {bangla.location}
          </p>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:gap-8">
            <Block title="আমার সম্পর্কে">
              <div className="space-y-4 text-base leading-loose text-muted sm:text-lg sm:leading-loose">
                {bangla.about.map((paragraph) => (
                  <p key={paragraph.slice(0, 24)}>
                    <RichText text={paragraph} />
                  </p>
                ))}
              </div>
            </Block>

            <div className="space-y-6">
              <Block title="কর্মজীবন" delay={120}>
                <p className="font-semibold text-heading">{bangla.job.role}</p>
                <p className="mt-1 text-body">{bangla.job.company}</p>
                <p className="mt-1 text-sm text-faint">{bangla.job.period}</p>
                <p className="mt-3 leading-relaxed text-muted">{bangla.job.detail}</p>
              </Block>

              <Block title="শিক্ষা" delay={200}>
                <ul className="space-y-4">
                  {bangla.education.map((item) => (
                    <li key={item.degree}>
                      <p className="font-semibold text-heading">{item.degree}</p>
                      <p className="text-body">{item.school}</p>
                      <p className="text-sm text-faint">{item.period}</p>
                    </li>
                  ))}
                </ul>
              </Block>
            </div>
          </div>

          <div className="mt-6">
            <Block title="আমার প্রজেক্ট">
              <ul className="grid gap-3 sm:grid-cols-2">
                {projects.map((project) => (
                  <li key={project.slug}>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="group flex h-full items-start justify-between gap-4 rounded-xl border border-line px-4 py-3.5 transition-colors hover:border-accent/40"
                    >
                      <span>
                        <span lang="en" className="block font-semibold text-heading">
                          {project.title}
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-muted">
                          {bangla.projects[project.slug] ?? project.description}
                        </span>
                      </span>
                      <ArrowRightIcon className="mt-1 h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </Block>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            <Block title="গবেষণা">
              <p className="leading-relaxed text-muted">{bangla.research}</p>
              {paper && (
                <a
                  href={paper.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  lang="en"
                  className="mt-3 inline-block text-sm font-medium text-accent hover:text-accent-hover"
                >
                  {paper.title}
                </a>
              )}
            </Block>

            <Block title="যোগাযোগ" delay={120}>
              <ul className="space-y-3 text-body">
                <li>
                  <a href={`mailto:${site.email}`} className="inline-flex items-center gap-3 hover:text-accent">
                    <MailIcon className="h-5 w-5 text-accent" />
                    <span lang="en">{site.email}</span>
                  </a>
                </li>
                <li>
                  <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-accent">
                    <LinkedInIcon className="h-5 w-5 text-accent" />
                    লিংকডইন
                  </a>
                </li>
                <li>
                  <a href={site.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-accent">
                    <GitHubIcon className="h-5 w-5 text-accent" />
                    গিটহাব
                  </a>
                </li>
              </ul>
            </Block>
          </div>

          <p className="mt-10 text-center">
            <Link href="/" hrefLang="en" className="inline-flex items-center gap-2 font-medium text-accent hover:text-accent-hover">
              ইংরেজিতে পুরো পোর্টফোলিও দেখুন
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </p>
        </div>
      </div>
    </PageShell>
  );
}
