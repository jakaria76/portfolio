"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getContent, localePath, splitPath } from "@/data/content";
import { MenuIcon, CloseIcon } from "./Icons";
import ThemeToggle from "./ThemeToggle";

// Switches to the same page in the other language: /about ⇄ /bn/about
function LanguageLink({ lang, path, className }) {
  const other = lang === "bn" ? "en" : "bn";
  return (
    <Link href={localePath(other, path)} hrefLang={other} lang={other} className={className}>
      {getContent(other).ui.langName}
    </Link>
  );
}

// Every link opens its own page (/about, /projects... or /bn/about ... in Bangla).
// The page you are on is highlighted.
export default function Navbar({ hasResume }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { lang, path } = splitPath(pathname);
  const { site, pages, ui } = getContent(lang);
  const links = pages.map((page) => ({ key: page.path, href: localePath(lang, page.path), label: page.label }));
  // /projects/biniyog-club keeps "Projects" highlighted
  const active = links.find((link) => path === link.key || path.startsWith(`${link.key}/`))?.href ?? "";

  // close the mobile menu after moving to another page,
  // and keep <html lang> right when switching language without a reload
  useEffect(() => {
    setOpen(false);
    document.documentElement.lang = lang;
  }, [pathname, lang]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    // close the mobile menu if the screen becomes desktop-sized
    const onResize = () => window.innerWidth >= 1280 && setOpen(false);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "border-b border-line bg-nav backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href={localePath(lang, "/")} className="text-lg font-bold tracking-tight text-heading">
          {site.shortName}
          <span className="text-accent">.</span>
        </Link>

        <div className="hidden items-center gap-8 xl:flex">
          <ul className="flex items-center gap-7">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active === link.href ? "page" : undefined}
                  className={`relative text-sm transition-colors hover:text-heading ${
                    active === link.href ? "font-medium text-accent" : "text-muted"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1.5 left-0 h-0.5 rounded-full bg-accent transition-all duration-300 ${
                      active === link.href ? "w-full" : "w-0"
                    }`}
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <LanguageLink lang={lang} path={path} className="rounded-lg px-2 py-2 text-sm font-medium text-muted transition-colors hover:text-heading" />
            {hasResume && (
              <a
                href={site.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-accent/50 px-4 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent/10"
              >
                {ui.nav.resume}
              </a>
            )}
            <ThemeToggle label={ui.nav.toggleTheme} />
          </div>
        </div>

        {/* mobile: theme toggle stays visible next to the menu button */}
        <div className="flex items-center gap-2 xl:hidden">
          <ThemeToggle label={ui.nav.toggleTheme} />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 text-body hover:bg-chip hover:text-heading"
            aria-label={open ? ui.nav.closeMenu : ui.nav.openMenu}
            aria-expanded={open}
          >
            {open ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="space-y-1 border-t border-line px-4 pb-4 pt-2 xl:hidden">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={active === link.href ? "page" : undefined}
                className={`block rounded-lg px-3 py-3 hover:bg-chip hover:text-heading ${
                  active === link.href ? "bg-chip font-medium text-accent" : "text-body"
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <LanguageLink lang={lang} path={path} className="block rounded-lg px-3 py-3 font-medium text-body hover:bg-chip hover:text-heading" />
          </li>
          {hasResume && (
            <li>
              <a
                href={site.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-lg px-3 py-3 font-medium text-accent hover:bg-chip"
              >
                {ui.nav.resume}
              </a>
            </li>
          )}
        </ul>
      )}
    </header>
  );
}
