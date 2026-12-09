import SectionView, { sectionMetadata } from "@/views/SectionView";

// Title and description: `pages` in src/data/portfolio.js
export const metadata = sectionMetadata("en", "/research");

export default function ResearchPage() {
  return <SectionView lang="en" path="/research" />;
}
