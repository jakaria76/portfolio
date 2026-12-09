import ProjectView, { projectMetadata, projectParams } from "@/views/ProjectView";

// One page per project; addresses come from `slug` in src/data/portfolio.js
export const dynamicParams = false;
export const generateStaticParams = projectParams;

export function generateMetadata({ params }) {
  return projectMetadata("bn", params);
}

export default function BanglaProjectPage({ params }) {
  return <ProjectView lang="bn" params={params} />;
}
