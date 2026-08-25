import { PortfolioIndex } from "@/components/portfolio-index";
import { SiteShell } from "@/components/site-shell";
import { projects } from "@/lib/projects";

export const metadata = {
  title: "Portfolio",
};

export default function PortfolioPage() {
  return (
    <SiteShell>
      <PortfolioIndex projects={projects} />
    </SiteShell>
  );
}
