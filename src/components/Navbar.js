"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site, pages } from "@/data/portfolio";
import { MenuIcon, CloseIcon } from "./Icons";
import ThemeToggle from "./ThemeToggle";

// Every link opens its own page (/about, /projects...). The page you are on is highlighted.
const links = pages.map((page) => ({ href: page.path, label: page.label }));

// "বাংলা" on English pages, "English" on the Bangla page
function LanguageLink({ pathname, className }) {
  const onBangla = pathname === "/bn";
  return onBangla ? (
    <Link href="/" hrefLang="en" lang="en" className={className}>
      English
    </Link>
  ) : (
    <Link href="/bn" hrefLang="bn" lang="bn" className={className}>
      বাংলা
    </Link>
  );
}

export default function Navbar({ hasResume }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  // /projects/biniyog-club keeps "Projects" highlighted
  const active =
    links.find((link) => pathname === link.href || pathname.startsWith(`${link.href}/`))?.href ?? "";

  // close the mobile menu after moving to another page
  useEffect(() => setOpen(false), [pathname]);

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
        <Link href="/" className="text-lg font-bold tracking-tight text-heading">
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
            <LanguageLink pathname={pathname} className="rounded-lg px-2 py-2 text-sm font-medium text-muted transition-colors hover:text-heading" />
            {hasResume && (
              <a
                href={site.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-accent/50 px-4 py-2 text-sm font-medium text-accent transition-colors hover:bg-accent/10"
              >
                Resume
              </a>
            )}
            <ThemeToggle />
          </div>
        </div>

        {/* mobile: theme toggle stays visible next to the menu button */}
        <div className="flex items-center gap-2 xl:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="rounded-lg p-2 text-body hover:bg-chip hover:text-heading"
            aria-label={open ? "Close menu" : "Open menu"}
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
            <LanguageLink pathname={pathname} className="block rounded-lg px-3 py-3 font-medium text-body hover:bg-chip hover:text-heading" />
          </li>
          {hasResume && (
            <li>
              <a
                href={site.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-lg px-3 py-3 font-medium text-accent hover:bg-chip"
              >
                Resume
              </a>
            </li>
          )}
        </ul>
      )}
    </header>
  );
}
