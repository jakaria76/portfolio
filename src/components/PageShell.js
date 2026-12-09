import { site } from "@/data/portfolio";
import { publicFileExists } from "@/lib/seo";
import Preloader from "./Preloader";
import RevealObserver from "./RevealObserver";
import Navbar from "./Navbar";
import Footer from "./Footer";

// The frame around every page in both languages: navbar, content, footer.
// home: true adds the loading screen (home pages only).
// lang="bn" marks the content as Bangla for browsers and Google.
export default function PageShell({ children, lang = "en", home = false }) {
  return (
    <div lang={lang}>
      {home && site.preloaderSeconds > 0 && (
        <Preloader hasPhoto={publicFileExists(site.photo)} lang={lang} />
      )}
      <RevealObserver />
      <Navbar hasResume={publicFileExists(site.resume)} />
      <main>{children}</main>
      <Footer lang={lang} />
    </div>
  );
}
