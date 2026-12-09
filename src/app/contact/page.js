import { getPage } from "@/data/portfolio";
import { JsonLd, breadcrumbNode, pageMetadata, personNode, webPageNode, websiteNode } from "@/lib/seo";
import PageShell from "@/components/PageShell";
import MorePages from "@/components/MorePages";
import Contact from "@/components/Contact";

// Title and description are set in src/data/portfolio.js (pages)
const page = getPage("/contact");

export const metadata = pageMetadata(page);

export default function ContactPage() {
  const crumbs = [{ name: page.label, path: page.path }];
  return (
    <PageShell>
      <JsonLd
        nodes={[
          websiteNode(),
          webPageNode({ ...page, type: "ContactPage", crumbs }),
          breadcrumbNode(crumbs),
          personNode(),
        ]}
      />
      <Contact standalone />
      <MorePages current={page.path} />
    </PageShell>
  );
}
