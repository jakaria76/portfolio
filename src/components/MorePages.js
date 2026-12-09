import Link from "next/link";
import { pages } from "@/data/portfolio";
import { ArrowRightIcon } from "./Icons";

// "Explore more" links at the bottom of each inner page. They help visitors keep
// reading and help Google find and connect every page of the site.
export default function MorePages({ current }) {
  const others = pages.filter((page) => page.path !== current);

  return (
    <nav aria-label="More pages" className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 sm:pb-16">
      <div className="border-t border-line pt-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-faint">Explore more</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {others.map((page) => (
            <li key={page.path}>
              <Link
                href={page.path}
                className="group flex h-full items-center justify-between gap-4 rounded-xl border border-line bg-card px-4 py-3.5 transition-colors hover:border-accent/40"
              >
                <span>
                  <span className="block font-semibold text-heading">{page.label}</span>
                  <span className="mt-0.5 block text-sm text-muted">{page.title.split(" – ")[1] ?? page.title}</span>
                </span>
                <ArrowRightIcon className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/"
              className="group flex h-full items-center justify-between gap-4 rounded-xl border border-line bg-card px-4 py-3.5 transition-colors hover:border-accent/40"
            >
              <span>
                <span className="block font-semibold text-heading">Home</span>
                <span className="mt-0.5 block text-sm text-muted">The full portfolio on one page</span>
              </span>
              <ArrowRightIcon className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-1" />
            </Link>
          </li>
          <li>
            <Link
              href="/bn"
              hrefLang="bn"
              lang="bn"
              className="group flex h-full items-center justify-between gap-4 rounded-xl border border-line bg-card px-4 py-3.5 transition-colors hover:border-accent/40"
            >
              <span>
                <span className="block font-semibold text-heading">বাংলা</span>
                <span className="mt-0.5 block text-sm text-muted">বাংলায় আমার প্রোফাইল</span>
              </span>
              <ArrowRightIcon className="h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-1" />
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
