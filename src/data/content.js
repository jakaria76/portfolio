import * as en from "./portfolio";
import * as bn from "./portfolio.bn";

// The site in two languages. English lives at /, /about ...; Bangla at /bn, /bn/about ...
// Both use the same components, so the design and animations are identical.
export const languages = ["en", "bn"];

export function getContent(lang = "en") {
  return lang === "bn" ? bn : en;
}

// "/about" → "/bn/about" for Bangla; English paths stay as they are
export function localePath(lang, path = "/") {
  if (lang !== "bn") return path;
  return path === "/" ? "/bn" : `/bn${path}`;
}

// "/bn/about" → { lang: "bn", path: "/about" }
export function splitPath(pathname = "/") {
  if (pathname === "/bn" || pathname.startsWith("/bn/")) {
    return { lang: "bn", path: pathname.slice(3) || "/" };
  }
  return { lang: "en", path: pathname };
}

// Numbers in the page's own digits (১২৩ in Bangla)
export function digits(lang, value) {
  return lang === "bn" ? bn.toBanglaDigits(value) : String(value);
}

// Your name as the main heading, and the other language's version under it
export function names(lang) {
  const { site } = en;
  return lang === "bn"
    ? { primary: site.nameBn, secondary: site.name }
    : { primary: site.name, secondary: site.nameBn };
}
