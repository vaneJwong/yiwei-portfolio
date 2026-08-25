import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/site-shell";
import { getProject, projects } from "@/lib/projects";

type Params = {
  slug: string;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <SiteShell>
      <div className="space-y-12">
        <Link className="inline-link" href="/portfolio">
          返回作品列表
        </Link>

        <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div className="space-y-6">
            <p className="section-kicker">{project.role}</p>
            <h1 className="max-w-4xl text-5xl leading-none font-semibold text-[var(--color-ink)] sm:text-6xl lg:text-7xl">
              {project.title}
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-[var(--color-body)]">
              {project.summary}
            </p>
          </div>

          <div
            className="min-h-72 rounded-[2rem] border border-white/10"
            style={{ background: project.accent }}
          />
        </section>

        <section className="grid gap-6 border-y border-white/10 py-10 lg:grid-cols-3">
          {project.metrics.map((metric) => (
            <article key={metric.label} className="rounded-[1.5rem] bg-white/6 p-5">
              <p className="stat-kicker">{metric.label}</p>
              <p className="mt-2 text-2xl text-[var(--color-ink)]">{metric.value}</p>
            </article>
          ))}
        </section>

        <section className="grid gap-8 lg:grid-cols-[0.42fr_0.58fr]">
          <div className="space-y-8">
            <div>
              <p className="section-kicker">Problem Statement</p>
              <p className="mt-3 text-lg leading-8 text-[var(--color-body)]">
                {project.problem}
              </p>
            </div>
            <div>
              <p className="section-kicker">Key Finding</p>
              <p className="mt-3 text-lg leading-8 text-[var(--color-body)]">
                {project.keyFinding}
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {project.sections.map((section) => (
              <article
                key={section.title}
                className="rounded-[1.75rem] border border-white/10 bg-white/6 p-6"
              >
                <h2 className="text-2xl text-[var(--color-ink)]">{section.title}</h2>
                <div className="mt-4 space-y-4 text-[var(--color-body)]">
                  {section.body.map((paragraph) => (
                    <p key={paragraph} className="leading-8">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {project.caseStudy ? (
          <section className="space-y-8 border-t border-white/10 pt-12">
            <div>
              <p className="section-kicker">Case Study</p>
              <h2 className="section-title">A fuller project breakdown, modeled after a portfolio case study.</h2>
            </div>

            <div className="space-y-6">
              <article className="case-study-card">
                <h3>Dataset</h3>
                <ul className="case-study-list">
                  {project.caseStudy.dataset.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>

              <article className="case-study-card">
                <h3>Methodology</h3>
                <ul className="case-study-list">
                  {project.caseStudy.methodology.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>

              <article className="case-study-card">
                <h3>Results</h3>
                <ul className="case-study-list">
                  {project.caseStudy.results.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>

              <article className="case-study-card">
                <h3>Validation and Limitations</h3>
                <ul className="case-study-list">
                  {project.caseStudy.limitations.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>

              <article className="case-study-card">
                <h3>Business Recommendations</h3>
                <ul className="case-study-list">
                  {project.caseStudy.recommendations.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>

              <article className="case-study-card">
                <h3>Future Directions</h3>
                <ul className="case-study-list">
                  {project.caseStudy.futureDirections.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </div>
          </section>
        ) : null}
      </div>
    </SiteShell>
  );
}
