import Link from "next/link";
import type { ReactNode } from "react";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)]">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 pb-10 pt-6 sm:px-10 lg:px-12">
        <header className="mb-14 flex items-center justify-between gap-6 pt-3 sm:pt-6">
          <Link href="/" className="space-y-1">
            <p className="text-[1rem] uppercase tracking-[0.42em] text-[var(--color-ink)] sm:text-[1.35rem]">
              Yiwei Bao
            </p>
          </Link>

          <button type="button" aria-label="Open menu" className="menu-button">
            <span />
            <span />
            <span />
          </button>
        </header>

        <main className="flex-1">{children}</main>

        <footer className="mt-16 flex flex-col gap-4 border-t border-white/8 pt-8 text-sm text-[var(--color-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>Data projects, case studies, and portfolio storytelling.</p>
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
