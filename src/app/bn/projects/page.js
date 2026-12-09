import SectionView, { sectionMetadata } from "@/views/SectionView";

// Title and description: `pages` in src/data/portfolio.bn.js
export const metadata = sectionMetadata("bn", "/projects");

export default function BanglaProjectsPage() {
  return <SectionView lang="bn" path="/projects" />;
}
