import { AboutMosaic } from "@/components/about-mosaic";
import { PortfolioHome } from "@/components/portfolio-home";
import { SiteShell } from "@/components/site-shell";
import { projects } from "@/lib/projects";

export default function Home() {
  return (
    <SiteShell>
      <PortfolioHome projects={projects} />
      <AboutMosaic />
    </SiteShell>
  );
}
