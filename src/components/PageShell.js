import { site } from "@/data/portfolio";
import { publicFileExists } from "@/lib/seo";
import RevealObserver from "./RevealObserver";
import Navbar from "./Navbar";
import Footer from "./Footer";

// The frame around every inner page (/about, /projects/...): navbar, content, footer.
// The home page builds the same frame itself, plus the loading screen.
export default function PageShell({ children }) {
  return (
    <>
      <RevealObserver />
      <Navbar hasResume={publicFileExists(site.resume)} />
      <main>{children}</main>
      <Footer />
    </>
  );
}
