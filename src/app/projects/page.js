import SectionView, { sectionMetadata } from "@/views/SectionView";

// Title and description: `pages` in src/data/portfolio.js
export const metadata = sectionMetadata("en", "/projects");

export default function ProjectsPage() {
  return <SectionView lang="en" path="/projects" />;
}
