import Link from "next/link";
import { getContent, localePath } from "@/data/content";
import { ArrowRightIcon } from "./Icons";

function Card({ href, title, note, ...rest }) {
  return (
    <Link
      href={href}
      className="group flex h-full items-center justify-between gap-4 rounded-xl border border-line bg-card px-4 py-3.5 transition-colors hover:border-accent/40"
      {...rest}
    >
      <span>
        <span className="block font-semibold text-heading">{title}</span>
        <span className="mt-0.5 block text-sm text-muted">{note}</span>
      </span>
      <ArrowRightIcon className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

// "Explore more" links at the bottom of each inner page. They help visitors keep
// reading and help Google find and connect every page of the site.
// path: the page this is shown on (English form, e.g. "/about"), so its own card is left out
export default function MorePages({ current, path = current ?? "/", lang = "en" }) {
  const { pages, ui } = getContent(lang);
  const other = lang === "bn" ? "en" : "bn";
  const others = pages.filter((page) => page.path !== current);

  return (
    <nav aria-label={ui.more.label} className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 sm:pb-16">
      <div className="border-t border-line pt-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-faint">{ui.more.title}</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((page) => (
            <li key={page.path}>
              <Card
                href={localePath(lang, page.path)}
                title={page.label}
                note={page.title.split(" – ")[1] ?? page.title}
              />
            </li>
          ))}
          <li>
            <Card href={localePath(lang, "/")} title={ui.more.home} note={ui.more.homeNote} />
          </li>
          <li>
            {/* the same page in the other language */}
            <Card
              href={localePath(other, path)}
              hrefLang={other}
              lang={other}
              title={ui.more.other}
              note={ui.more.otherNote}
            />
          </li>
        </ul>
      </div>
    </nav>
  );
}
