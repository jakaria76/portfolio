import SectionView, { sectionMetadata } from "@/views/SectionView";

// Title and description: `pages` in src/data/portfolio.js
export const metadata = sectionMetadata("en", "/about");

export default function AboutPage() {
  return <SectionView lang="en" path="/about" />;
}
