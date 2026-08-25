"use client";

import Link from "next/link";
import { useState } from "react";
import type { ReactNode } from "react";

export function SiteShell({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-foreground)]">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 pb-10 pt-6 sm:px-10 lg:px-12">
        <header className="mb-14 flex items-center justify-between gap-6 pt-3 sm:pt-6">
          <Link href="/" className="space-y-1">
            <p className="text-[1rem] uppercase tracking-[0.42em] text-[var(--color-ink)] sm:text-[1.35rem]">
              Yiwei Bao
            </p>
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className={`menu-button ${menuOpen ? "menu-button-open" : ""}`}
          >
            <span />
            <span />
            <span />
          </button>
        </header>

        {menuOpen ? (
          <div className="menu-panel">
            <div className="menu-panel-header">
              <p className="menu-panel-kicker">Navigation</p>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="menu-close-button"
              >
                Close
              </button>
            </div>

            <nav className="menu-links">
              <Link href="/" onClick={() => setMenuOpen(false)}>
                Home
              </Link>
              <Link href="/portfolio" onClick={() => setMenuOpen(false)}>
                Portfolio
              </Link>
              <a href="https://yiweibao.me" target="_blank" rel="noreferrer">
                Live Site
              </a>
              <a href="mailto:ybao0620@gmail.com">Contact</a>
            </nav>
          </div>
        ) : null}

        <main className="flex-1">{children}</main>

        <footer className="mt-16 flex flex-col gap-4 border-t border-white/8 pt-8 text-sm text-[var(--color-muted)] sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p>Data projects, case studies, and portfolio storytelling.</p>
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
