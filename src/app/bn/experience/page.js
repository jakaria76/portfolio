import SectionView, { sectionMetadata } from "@/views/SectionView";

// Title and description: `pages` in src/data/portfolio.bn.js
export const metadata = sectionMetadata("bn", "/experience");

export default function BanglaExperiencePage() {
  return <SectionView lang="bn" path="/experience" />;
}
