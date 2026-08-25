"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useLanguage } from "@/components/language-context";
import { getLocalizedText } from "@/lib/projects";
import type { Project } from "@/lib/projects";

const categories = [
  { key: "All", en: "All", zh: "全部" },
  { key: "Market Trends", en: "Market Trends", zh: "市场趋势" },
  { key: "Economics & Finance", en: "Economics & Finance", zh: "经济与金融" },
  { key: "Data Visualization", en: "Data Visualization", zh: "数据可视化" },
  { key: "Machine Learning", en: "Machine Learning", zh: "机器学习" },
  { key: "Mathematics & Statistics", en: "Mathematics & Statistics", zh: "数学与统计" },
] as const;

export function PortfolioHome({ projects }: { projects: Project[] }) {
  const { language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]["key"]>("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") {
      return projects;
    }

    return projects.filter((project) => project.category.en === activeCategory);
  }, [activeCategory, projects]);

  return (
    <>
      <section className="mx-auto flex max-w-6xl flex-col items-center pb-12 pt-10 text-center sm:pt-16">
        <p className="text-xl uppercase tracking-[0.42em] text-[var(--color-ink)] sm:text-2xl">
          {language === "zh" ? "作品集" : "Portfolio"}
        </p>
        <h1 className="mt-7 max-w-5xl text-6xl leading-[0.95] font-semibold tracking-[-0.05em] text-white sm:text-7xl lg:text-[6.2rem]">
          {language === "zh"
            ? "数据科学与分析项目"
            : "Data Science & Analytics Projects"}
        </h1>
        <p className="mt-9 max-w-4xl text-xl leading-[1.8] text-[#949494] sm:text-[2rem]">
          {language === "zh"
            ? "用动手分析探索经济、机器学习与数据可视化。"
            : "Exploring economics, machine learning, and data visualization through hands-on analysis"}
        </p>
      </section>

      <section className="mx-auto max-w-5xl pb-16">
        <div className="flex flex-wrap items-center justify-center gap-4">
          {categories.map((category) => (
            <button
              key={category.key}
              type="button"
              aria-pressed={activeCategory === category.key}
              onClick={() => setActiveCategory(category.key)}
              className={
                activeCategory === category.key
                  ? "category-pill category-pill-active"
                  : "category-pill"
              }
            >
              {language === "zh" ? category.zh : category.en}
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
                  {index === 0
                    ? language === "zh"
                      ? "项目预览"
                      : "Live Demo"
                    : language === "zh"
                      ? "案例分析"
                      : "Case Study"}
                </span>
                <span className="showcase-badge showcase-badge-secondary">
                  {getLocalizedText(project.category, language)}
                </span>
              </div>
            </div>
            <div className="mt-5 space-y-3">
              <h2 className="text-3xl font-semibold tracking-[-0.03em] text-white">
                {getLocalizedText(project.title, language)}
              </h2>
              <p className="text-lg leading-8 text-[#9a9a9a]">
                {getLocalizedText(project.summary, language)}
              </p>
            </div>
          </Link>
        ))}

        {filteredProjects.length === 0 ? (
          <div className="empty-state lg:col-span-2">
            <p>{language === "zh" ? "这个分类下暂时还没有项目。" : "No projects in this category yet."}</p>
          </div>
        ) : null}
      </section>
    </>
  );
}
