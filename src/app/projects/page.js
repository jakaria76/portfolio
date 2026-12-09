import { getPage, projects } from "@/data/portfolio";
import { JsonLd, breadcrumbNode, pageMetadata, personNode, projectNode, webPageNode, websiteNode } from "@/lib/seo";
import PageShell from "@/components/PageShell";
import MorePages from "@/components/MorePages";
import Projects from "@/components/Projects";

// Title and description are set in src/data/portfolio.js (pages)
const page = getPage("/projects");

export const metadata = pageMetadata(page);

export default function ProjectsPage() {
  const crumbs = [{ name: page.label, path: page.path }];
  return (
    <PageShell>
      <JsonLd
        nodes={[
          websiteNode(),
          webPageNode({ ...page, type: "CollectionPage", crumbs }),
          breadcrumbNode(crumbs),
          personNode(),
          ...projects.map(projectNode),
        ]}
      />
      <Projects standalone />
      <MorePages current={page.path} />
    </PageShell>
  );
}
