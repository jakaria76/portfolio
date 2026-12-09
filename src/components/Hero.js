import Image from "next/image";
import Link from "next/link";
import { getContent, localePath, names } from "@/data/content";
import { ArrowRightIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon, MapPinIcon } from "./Icons";

export default function Hero({ hasPhoto, hasResume, lang = "en" }) {
  const { site, ui } = getContent(lang);
  const name = names(lang);
  return (
    <section className="relative overflow-hidden pt-24 pb-12 sm:pt-32 sm:pb-16 lg:pt-36 lg:pb-20">
      {/* soft floating glows in the background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="animate-float absolute -top-32 left-[10%] h-[420px] w-[420px] rounded-full bg-emerald-500/15 blur-3xl" />
        <div className="animate-float-slow absolute top-10 right-[5%] h-[360px] w-[360px] rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-[1fr_auto] md:gap-12">
        {/* photo: on top on mobile, on the right on desktop */}
        <div data-reveal="zoom" style={{ "--d": "250ms" }} className="mx-auto md:order-last md:mx-0">
          <div className="relative h-40 w-40 sm:h-64 sm:w-64 lg:h-72 lg:w-72">
            <div className="absolute inset-0 rotate-6 rounded-3xl border border-accent/30" aria-hidden="true" />
            <div className="absolute inset-0 -rotate-3 rounded-3xl bg-accent/5" aria-hidden="true" />
            {hasPhoto ? (
              <Image
                src={site.photo}
                alt={`${ui.hero.photoAlt} ${name.primary}`}
                fill
                priority
                sizes="(max-width: 640px) 160px, (max-width: 1024px) 256px, 288px"
                className="rounded-3xl object-cover shadow-xl ring-1 ring-line"
              />
            ) : (
              <div className="relative flex h-full w-full items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/10 text-5xl font-extrabold text-heading/80 ring-1 ring-line sm:text-6xl">
                MJ
              </div>
            )}
          </div>
        </div>

        <div className="text-center md:text-left">
          <p data-reveal="up" className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-semibold text-accent sm:text-sm">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {ui.hero.badge}
          </p>

          <h1 data-reveal="up" style={{ "--d": "80ms" }} className="mt-5 text-4xl font-extrabold tracking-tight text-heading sm:text-6xl lg:text-7xl">
            {name.primary}
          </h1>
          <p data-reveal="up" style={{ "--d": "120ms" }} lang={lang === "bn" ? "en" : "bn"} className="mt-2 text-lg font-semibold text-muted sm:text-xl">
            {name.secondary}
          </p>
          <p data-reveal="up" style={{ "--d": "160ms" }} className="mt-3 text-xl font-semibold sm:mt-4 sm:text-3xl">
            <span className="bg-gradient-to-r from-emerald-500 to-cyan-500 bg-clip-text text-transparent">
              {site.title}
            </span>
          </p>
          <p data-reveal="up" style={{ "--d": "240ms" }} className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg md:mx-0">
            {site.tagline}
          </p>

          <p data-reveal="up" style={{ "--d": "300ms" }} className="mt-4 flex items-center justify-center gap-2 text-sm text-faint md:justify-start">
            <MapPinIcon className="h-4 w-4" />
            {site.location}
          </p>

          <div data-reveal="up" style={{ "--d": "360ms" }} className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-4 md:justify-start">
            <Link
              href={localePath(lang, "/projects")}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent-solid px-6 py-3 font-semibold text-on-accent shadow-lg shadow-emerald-500/20 transition-all hover:-translate-y-0.5 hover:bg-accent-hover"
            >
              {ui.hero.viewWork}
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
            {hasResume && (
              <a
                href={site.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-card px-6 py-3 font-semibold text-heading transition-all hover:-translate-y-0.5 hover:border-accent/40"
              >
                <DownloadIcon className="h-4 w-4" />
                {ui.hero.downloadResume}
              </a>
            )}
          </div>

          <div data-reveal="up" style={{ "--d": "420ms" }} className="mt-6 flex items-center justify-center gap-2 text-muted md:justify-start">
            <a href={site.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-lg p-2 transition-colors hover:bg-chip hover:text-heading">
              <GitHubIcon className="h-6 w-6" />
            </a>
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-lg p-2 transition-colors hover:bg-chip hover:text-heading">
              <LinkedInIcon className="h-6 w-6" />
            </a>
            <a href={`mailto:${site.email}`} aria-label="Email" className="rounded-lg p-2 transition-colors hover:bg-chip hover:text-heading">
              <MailIcon className="h-6 w-6" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
