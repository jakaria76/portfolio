import SectionView, { sectionMetadata } from "@/views/SectionView";

// Title and description: `pages` in src/data/portfolio.js
export const metadata = sectionMetadata("en", "/contact");

export default function ContactPage() {
  return <SectionView lang="en" path="/contact" />;
}
