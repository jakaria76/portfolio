import SectionView, { sectionMetadata } from "@/views/SectionView";

// Title and description: `pages` in src/data/portfolio.bn.js
export const metadata = sectionMetadata("bn", "/education");

export default function BanglaEducationPage() {
  return <SectionView lang="bn" path="/education" />;
}
