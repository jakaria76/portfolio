import SectionView, { sectionMetadata } from "@/views/SectionView";

// Title and description: `pages` in src/data/portfolio.bn.js
export const metadata = sectionMetadata("bn", "/contact");

export default function BanglaContactPage() {
  return <SectionView lang="bn" path="/contact" />;
}
