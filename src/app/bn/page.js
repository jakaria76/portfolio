import HomeView, { homeMetadata } from "@/views/HomeView";

export const metadata = homeMetadata("bn");

export default function BanglaHome() {
  return <HomeView lang="bn" />;
}
