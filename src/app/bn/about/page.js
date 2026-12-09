import SectionView, { sectionMetadata } from "@/views/SectionView";

// Title and description: `pages` in src/data/portfolio.bn.js
export const metadata = sectionMetadata("bn", "/about");

export default function BanglaAboutPage() {
  return <SectionView lang="bn" path="/about" />;
}
