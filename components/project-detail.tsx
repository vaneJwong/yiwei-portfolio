"use client";

import Link from "next/link";
import { useLanguage } from "@/components/language-context";
import { getLocalizedText, type Project } from "@/lib/projects";

export function ProjectDetail({ project }: { project: Project }) {
  const { language } = useLanguage();

  const labels = {
    back: language === "zh" ? "返回作品列表" : "Back to portfolio",
    problem: language === "zh" ? "问题定义" : "Problem Statement",
    finding: language === "zh" ? "核心发现" : "Key Finding",
    caseStudy: language === "zh" ? "案例拆解" : "Case Study",
    caseStudyTitle:
      language === "zh"
        ? "更完整的项目拆解，便于作品集和面试展示。"
        : "A fuller project breakdown for portfolio and interview storytelling.",
    dataset: language === "zh" ? "数据集" : "Dataset",
    methodology: language === "zh" ? "方法" : "Methodology",
    results: language === "zh" ? "结果" : "Results",
    limitations: language === "zh" ? "验证与限制" : "Validation and Limitations",
    recommendations: language === "zh" ? "建议" : "Recommendations",
    future: language === "zh" ? "下一步" : "Future Directions",
  };

  return (
    <div className="space-y-12">
      <Link className="inline-link" href="/portfolio">
        {labels.back}
      </Link>

      <section className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
        <div className="space-y-6">
          <p className="section-kicker">{getLocalizedText(project.role, language)}</p>
          <h1 className="max-w-4xl text-5xl leading-none font-semibold text-[var(--color-ink)] sm:text-6xl lg:text-7xl">
            {getLocalizedText(project.title, language)}
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-[var(--color-body)]">
            {getLocalizedText(project.summary, language)}
          </p>
        </div>

        <div
          className="min-h-72 rounded-[2rem] border border-white/10"
          style={{ background: project.accent }}
        />
      </section>

      <section className="grid gap-6 border-y border-white/10 py-10 lg:grid-cols-4">
        {project.metrics.map((metric) => (
          <article key={metric.label.en} className="rounded-[1.5rem] bg-white/6 p-5">
            <p className="stat-kicker">{getLocalizedText(metric.label, language)}</p>
            <p className="mt-2 text-2xl text-[var(--color-ink)]">
              {getLocalizedText(metric.value, language)}
            </p>
          </article>
        ))}
      </section>

      <section className="grid gap-8 lg:grid-cols-[0.42fr_0.58fr]">
        <div className="space-y-8">
          <div>
            <p className="section-kicker">{labels.problem}</p>
            <p className="mt-3 text-lg leading-8 text-[var(--color-body)]">
              {getLocalizedText(project.problem, language)}
            </p>
          </div>
          <div>
            <p className="section-kicker">{labels.finding}</p>
            <p className="mt-3 text-lg leading-8 text-[var(--color-body)]">
              {getLocalizedText(project.keyFinding, language)}
            </p>
          </div>
        </div>

        <div className="space-y-6">
          {project.sections.map((section) => (
            <article
              key={section.title.en}
              className="rounded-[1.75rem] border border-white/10 bg-white/6 p-6"
            >
              <h2 className="text-2xl text-[var(--color-ink)]">
                {getLocalizedText(section.title, language)}
              </h2>
              <div className="mt-4 space-y-4 text-[var(--color-body)]">
                {getLocalizedText(section.body, language).map((paragraph) => (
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
            <p className="section-kicker">{labels.caseStudy}</p>
            <h2 className="section-title">{labels.caseStudyTitle}</h2>
          </div>

          <div className="space-y-6">
            <article className="case-study-card">
              <h3>{labels.dataset}</h3>
              <ul className="case-study-list">
                {getLocalizedText(project.caseStudy.dataset, language).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="case-study-card">
              <h3>{labels.methodology}</h3>
              <ul className="case-study-list">
                {getLocalizedText(project.caseStudy.methodology, language).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="case-study-card">
              <h3>{labels.results}</h3>
              <ul className="case-study-list">
                {getLocalizedText(project.caseStudy.results, language).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="case-study-card">
              <h3>{labels.limitations}</h3>
              <ul className="case-study-list">
                {getLocalizedText(project.caseStudy.limitations, language).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="case-study-card">
              <h3>{labels.recommendations}</h3>
              <ul className="case-study-list">
                {getLocalizedText(project.caseStudy.recommendations, language).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="case-study-card">
              <h3>{labels.future}</h3>
              <ul className="case-study-list">
                {getLocalizedText(project.caseStudy.futureDirections, language).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </div>
        </section>
      ) : null}
    </div>
  );
}
