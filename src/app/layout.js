import { Inter, Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";
import { site } from "@/data/portfolio";

// Inter for English; Noto Sans Bengali (same weights) for Bangla letters.
// The browser takes each letter from the first font that has it, so mixed
// English/Bangla text looks right in both languages.
const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const bengali = Noto_Sans_Bengali({ subsets: ["bengali"], display: "swap", variable: "--font-bengali" });

// Default title; every page sets its own (see src/lib/seo.js)
const fullTitle = `${site.name} (${site.nameBn}) | ${site.title}`;

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: fullTitle, template: `%s | ${site.name}` },
  description: site.description,
  keywords: site.keywords,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  applicationName: site.name,
  openGraph: {
    type: "profile",
    firstName: "Jakaria",
    lastName: "Mahmud",
    username: "jakaria76",
    url: site.url,
    siteName: site.name,
    title: fullTitle,
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: fullTitle,
    description: site.description,
  },
  robots: { index: true, follow: true },
  ...(site.googleVerification && {
    verification: { google: site.googleVerification },
  }),
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

// Runs before the page paints, so a visitor who chose dark mode
// never sees a flash of the light theme. Light is the default.
// Also marks Bangla pages (/bn/...) as lang="bn" for the browser.
const themeScript = `try{var p=location.pathname;if(p==="/bn"||p.indexOf("/bn/")===0)document.documentElement.lang="bn";if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;

// Decides before the page paints whether to show the loading screen:
// shown only on the home pages (/ and /bn), and skipped for search-engine bots (good for SEO)
// and for repeat visits in the same session.
const preloaderScript = `(function(){var d=document.documentElement;try{var bot=/bot|crawl|spider|slurp|lighthouse|pagespeed|preview|facebookexternalhit|linkedin|whatsapp/i.test(navigator.userAgent);var p=location.pathname;if(bot||(p!=="/"&&p!=="/bn"&&p!=="/bn/")||sessionStorage.getItem("preloaded")){d.classList.add("preloader-skip");return}}catch(e){}d.classList.add("preloading")})();`;

// Turns on scroll animations for real visitors. Bots and people who prefer
// reduced motion see everything at once. Safety net: if the page script never
// starts, the animations are switched off so no content stays hidden.
const revealScript = `(function(){var d=document.documentElement;try{if(/bot|crawl|spider|slurp|lighthouse|pagespeed|preview|facebookexternalhit|linkedin|whatsapp/i.test(navigator.userAgent)||matchMedia("(prefers-reduced-motion: reduce)").matches)return}catch(e){return}d.classList.add("reveal-on");setTimeout(function(){if(!window.__revealReady)d.classList.remove("reveal-on")},6000)})();`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${bengali.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: revealScript }} />
        {site.preloaderSeconds > 0 && (
          <script dangerouslySetInnerHTML={{ __html: preloaderScript }} />
        )}
        {/* without JavaScript the loading screen could never finish, so hide it */}
        <noscript>
          <style>{`#preloader{display:none!important}`}</style>
        </noscript>
      </head>
      {/* suppressHydrationWarning: browser extensions (e.g. dark-mode or screen
          filter extensions) add attributes like style="filter:none" to <body>
          before React loads. This only ignores attribute differences on <body>
          itself; everything inside is still checked normally. */}
      <body className="overflow-x-clip bg-page text-body antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
