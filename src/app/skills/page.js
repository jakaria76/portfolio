import { getPage } from "@/data/portfolio";
import { JsonLd, breadcrumbNode, pageMetadata, personNode, webPageNode, websiteNode } from "@/lib/seo";
import PageShell from "@/components/PageShell";
import MorePages from "@/components/MorePages";
import Skills from "@/components/Skills";

// Title and description are set in src/data/portfolio.js (pages)
const page = getPage("/skills");

export const metadata = pageMetadata(page);

export default function SkillsPage() {
  const crumbs = [{ name: page.label, path: page.path }];
  return (
    <PageShell>
      <JsonLd
        nodes={[
          websiteNode(),
          webPageNode({ ...page, type: "WebPage", crumbs }),
          breadcrumbNode(crumbs),
          personNode(),
        ]}
      />
      <Skills standalone />
      <MorePages current={page.path} />
    </PageShell>
  );
}
