import SectionView, { sectionMetadata } from "@/views/SectionView";

// Title and description: `pages` in src/data/portfolio.bn.js
export const metadata = sectionMetadata("bn", "/research");

export default function BanglaResearchPage() {
  return <SectionView lang="bn" path="/research" />;
}
