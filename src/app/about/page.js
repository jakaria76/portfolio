import { getPage } from "@/data/portfolio";
import { JsonLd, breadcrumbNode, pageMetadata, personNode, webPageNode, websiteNode } from "@/lib/seo";
import PageShell from "@/components/PageShell";
import MorePages from "@/components/MorePages";
import About from "@/components/About";

// Title and description are set in src/data/portfolio.js (pages)
const page = getPage("/about");

export const metadata = pageMetadata(page);

export default function AboutPage() {
  const crumbs = [{ name: page.label, path: page.path }];
  return (
    <PageShell>
      <JsonLd
        nodes={[
          websiteNode(),
          webPageNode({ ...page, type: "AboutPage", crumbs }),
          breadcrumbNode(crumbs),
          personNode(),
        ]}
      />
      <About standalone />
      <MorePages current={page.path} />
    </PageShell>
  );
}
