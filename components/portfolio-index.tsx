"use client";

import Link from "next/link";
import { useLanguage } from "@/components/language-context";
import { getLocalizedText, type Project } from "@/lib/projects";

export function PortfolioIndex({ projects }: { projects: Project[] }) {
  const { language } = useLanguage();

  return (
    <>
      <section className="space-y-5 border-b border-white/10 pb-12">
        <p className="section-kicker">{language === "zh" ? "作品集" : "Portfolio"}</p>
        <h1 className="max-w-5xl text-5xl leading-none font-semibold text-[var(--color-ink)] sm:text-6xl lg:text-7xl">
          {language === "zh"
            ? "列表页负责吸引注意，详情页负责证明能力。"
            : "The index page attracts attention. The detail page proves capability."}
        </h1>
        <p className="max-w-3xl text-lg leading-8 text-[var(--color-body)]">
          {language === "zh"
            ? "这里汇总了当前最适合包装成案例的项目。以后每增加一个项目，只需要在数据文件里补一条内容即可。"
            : "This page gathers the projects that are currently strongest for case-study packaging. Later, each new project can be added by extending the data file."}
        </p>
      </section>

      <section className="grid gap-6 py-14">
        {projects.map((project, index) => (
          <Link
            key={project.slug}
            href={`/portfolio/${project.slug}`}
            className="group grid gap-6 rounded-[2rem] border border-white/10 bg-white/6 p-5 transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/9 lg:grid-cols-[0.33fr_0.67fr] lg:p-6"
          >
            <div
              className="min-h-60 rounded-[1.5rem]"
              style={{ background: project.accent }}
            />
            <div className="flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3 text-sm uppercase tracking-[0.25em] text-[var(--color-muted)]">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <span>{project.year}</span>
                  <span>{getLocalizedText(project.role, language)}</span>
                </div>
                <div className="space-y-3">
                  <h2 className="text-3xl text-[var(--color-ink)] transition-transform duration-300 group-hover:translate-x-1 sm:text-4xl">
                    {getLocalizedText(project.title, language)}
                  </h2>
                  <p className="max-w-2xl leading-8 text-[var(--color-body)]">
                    {getLocalizedText(project.summary, language)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag-chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </section>
    </>
  );
}
