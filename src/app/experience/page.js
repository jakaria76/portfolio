import SectionView, { sectionMetadata } from "@/views/SectionView";

// Title and description: `pages` in src/data/portfolio.js
export const metadata = sectionMetadata("en", "/experience");

export default function ExperiencePage() {
  return <SectionView lang="en" path="/experience" />;
}
