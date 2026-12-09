import ProjectView, { projectMetadata, projectParams } from "@/views/ProjectView";

// One page per project; addresses come from `slug` in src/data/portfolio.js
export const dynamicParams = false;
export const generateStaticParams = projectParams;

export function generateMetadata({ params }) {
  return projectMetadata("en", params);
}

export default function ProjectPage({ params }) {
  return <ProjectView lang="en" params={params} />;
}
