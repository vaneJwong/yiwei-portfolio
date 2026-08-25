"use client";

import Link from "next/link";
import { useState } from "react";
import type { ReactNode } from "react";
import { LanguageProvider, useLanguage } from "@/components/language-context";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <ShellContent>{children}</ShellContent>
    </LanguageProvider>
  );
}

function ShellContent({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, setLanguage } = useLanguage();

  const copy = {
    navigation: language === "zh" ? "导航" : "Navigation",
    close: language === "zh" ? "关闭" : "Close",
    home: language === "zh" ? "首页" : "Home",
    portfolio: language === "zh" ? "项目" : "Portfolio",
    liveSite: language === "zh" ? "在线网站" : "Live Site",
    contact: language === "zh" ? "联系我" : "Contact",
    footer:
      language === "zh"
        ? "数据项目、案例拆解与作品集叙事。"
        : "Data projects, case studies, and portfolio storytelling.",
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)]">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 pb-10 pt-6 sm:px-10 lg:px-12">
        <header className="mb-14 flex items-center justify-between gap-6 pt-3 sm:pt-6">
          <Link href="/" className="space-y-1">
            <p className="text-[1rem] uppercase tracking-[0.42em] text-[var(--color-ink)] sm:text-[1.35rem]">
              Yiwei Bao
            </p>
          </Link>

          <div className="flex items-center gap-3">
            <div className="language-toggle" aria-label="Language switcher">
              <button
                type="button"
                onClick={() => setLanguage("en")}
                className={language === "en" ? "language-pill language-pill-active" : "language-pill"}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLanguage("zh")}
                className={language === "zh" ? "language-pill language-pill-active" : "language-pill"}
              >
                中文
              </button>
            </div>

            <button
              type="button"
              aria-label={menuOpen ? copy.close : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className={`menu-button ${menuOpen ? "menu-button-open" : ""}`}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </header>

        {menuOpen ? (
          <div className="menu-panel">
            <div className="menu-panel-header">
              <p className="menu-panel-kicker">{copy.navigation}</p>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="menu-close-button"
              >
                {copy.close}
              </button>
            </div>

            <nav className="menu-links">
              <Link href="/" onClick={() => setMenuOpen(false)}>
                {copy.home}
              </Link>
              <Link href="/portfolio" onClick={() => setMenuOpen(false)}>
                {copy.portfolio}
              </Link>
              <a href="https://yiweibao.me" target="_blank" rel="noreferrer">
                {copy.liveSite}
              </a>
              <a href="mailto:ybao0620@gmail.com">{copy.contact}</a>
            </nav>
          </div>
        ) : null}

        <main className="flex-1">{children}</main>

        <footer className="mt-16 flex flex-col gap-4 border-t border-white/8 pt-8 text-sm text-[var(--color-muted)] sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>{copy.footer}</p>
            <a href="mailto:ybao0620@gmail.com" className="text-white/85">
              ybao0620@gmail.com
            </a>
          </div>
          <div className="flex gap-5">
            <a href="https://github.com/" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </footer>
      </div>
    </div>
  );
}
