import { getPage } from "@/data/portfolio";
import { JsonLd, breadcrumbNode, pageMetadata, personNode, webPageNode, websiteNode } from "@/lib/seo";
import PageShell from "@/components/PageShell";
import MorePages from "@/components/MorePages";
import Education from "@/components/Education";

// Title and description are set in src/data/portfolio.js (pages)
const page = getPage("/education");

export const metadata = pageMetadata(page);

export default function EducationPage() {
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
      <Education standalone />
      <MorePages current={page.path} />
    </PageShell>
  );
}
