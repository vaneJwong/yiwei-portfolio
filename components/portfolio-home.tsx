"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Project } from "@/lib/projects";

const categories = [
  "All",
  "Market Trends",
  "Economics & Finance",
  "Data Visualization",
  "Machine Learning",
  "Mathematics & Statistics",
] as const;

export function PortfolioHome({ projects }: { projects: Project[] }) {
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") {
      return projects;
    }

    return projects.filter(
      (project) => project.category === activeCategory,
    );
  }, [activeCategory, projects]);

  return (
    <>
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
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              onClick={() => setActiveCategory(category)}
              className={
                activeCategory === category
                  ? "category-pill category-pill-active"
                  : "category-pill"
              }
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-8 pb-10 lg:grid-cols-2">
        {filteredProjects.map((project, index) => (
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
                  {project.category}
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

        {filteredProjects.length === 0 ? (
          <div className="empty-state lg:col-span-2">
            <p>No projects in this category yet.</p>
          </div>
        ) : null}
      </section>
    </>
  );
}
