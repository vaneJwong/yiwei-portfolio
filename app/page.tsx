import Link from "next/link";
import { SiteShell } from "@/components/site-shell";
import { projects } from "@/lib/projects";

const categories = [
  "All",
  "Economics & Finance",
  "Data Visualization",
  "Machine Learning",
  "Mathematics & Statistics",
];

const featuredProjects = projects.slice(0, 2);

export default function Home() {
  return (
    <SiteShell>
      <section className="mx-auto flex max-w-6xl flex-col items-center pb-12 pt-10 text-center sm:pt-16">
        <p className="text-xl uppercase tracking-[0.42em] text-[var(--color-ink)] sm:text-2xl">
          Portfolio
        </p>
        <h1 className="mt-7 max-w-5xl text-6xl leading-[0.95] font-semibold tracking-[-0.05em] text-white sm:text-7xl lg:text-[6.2rem]">
          Data Science &amp; Analytics Projects
        </h1>
        <p className="mt-9 max-w-4xl text-xl leading-[1.8] text-[#949494] sm:text-[2rem]">
          Exploring economics, machine learning, and data visualization through
          hands-on analysis
        </p>
      </section>

      <section className="mx-auto max-w-5xl pb-16">
        <div className="flex flex-wrap items-center justify-center gap-4">
          {categories.map((category, index) => (
            <button
              key={category}
              type="button"
              className={index === 0 ? "category-pill category-pill-active" : "category-pill"}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 pb-10 lg:grid-cols-2">
        {featuredProjects.map((project, index) => (
          <Link
            key={project.slug}
            href={`/portfolio/${project.slug}`}
            className="portfolio-showcase group"
          >
            <div className="showcase-image" style={{ background: project.accent }}>
              <div className="showcase-badges">
                <span className="showcase-badge showcase-badge-primary">
                  {index === 0 ? "Live Demo" : "Case Study"}
                </span>
                <span className="showcase-badge showcase-badge-secondary">
                  {index === 0 ? "Economics & Finance" : "Machine Learning"}
                </span>
              </div>
            </div>
            <div className="mt-5 space-y-3">
              <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white">
                {project.title}
              </h2>
              <p className="text-lg leading-8 text-[#9a9a9a]">
                {project.summary}
              </p>
            </div>
          </Link>
        ))}
      </section>
    </SiteShell>
  );
}
