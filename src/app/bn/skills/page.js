import SectionView, { sectionMetadata } from "@/views/SectionView";

// Title and description: `pages` in src/data/portfolio.bn.js
export const metadata = sectionMetadata("bn", "/skills");

export default function BanglaSkillsPage() {
  return <SectionView lang="bn" path="/skills" />;
}
