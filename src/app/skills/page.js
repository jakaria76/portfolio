import SectionView, { sectionMetadata } from "@/views/SectionView";

// Title and description: `pages` in src/data/portfolio.js
export const metadata = sectionMetadata("en", "/skills");

export default function SkillsPage() {
  return <SectionView lang="en" path="/skills" />;
}
