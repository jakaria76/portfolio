import SectionView, { sectionMetadata } from "@/views/SectionView";

// Title and description: `pages` in src/data/portfolio.js
export const metadata = sectionMetadata("en", "/education");

export default function EducationPage() {
  return <SectionView lang="en" path="/education" />;
}
