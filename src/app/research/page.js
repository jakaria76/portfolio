import { getPage, publications } from "@/data/portfolio";
import { JsonLd, breadcrumbNode, pageMetadata, personNode, publicationNode, webPageNode, websiteNode } from "@/lib/seo";
import PageShell from "@/components/PageShell";
import MorePages from "@/components/MorePages";
import Publications from "@/components/Publications";

// Title and description are set in src/data/portfolio.js (pages)
const page = getPage("/research");

export const metadata = pageMetadata(page);

export default function ResearchPage() {
  const crumbs = [{ name: page.label, path: page.path }];
  return (
    <PageShell>
      <JsonLd
        nodes={[
          websiteNode(),
          webPageNode({ ...page, type: "WebPage", crumbs }),
          breadcrumbNode(crumbs),
          personNode(),
          ...publications.map(publicationNode),
        ]}
      />
      <Publications standalone />
      <MorePages current={page.path} />
    </PageShell>
  );
}
