'use client';

import React from 'react';
import { StreamingLinks } from './StreamingLinks';
import { CupertinoThemeSwitch } from './ThemeContext';

export function Footer() {
  return (
    <footer className="border-t border-black/[0.07] dark:border-white/[0.08] py-10 pb-24 sm:pb-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-editorial text-2xl font-semibold text-zinc-950 dark:text-zinc-50">
              Astrid Basjar
            </p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              © 2026 Astrid Basjar
            </p>
          </div>

          <StreamingLinks compact />
        </div>

        <div className="pt-5 border-t border-black/[0.05] dark:border-white/[0.06] flex flex-wrap items-center justify-between gap-4">
          <nav
            aria-label="Navigasi bawah"
            className="flex items-center gap-5 text-xs font-medium text-zinc-600 dark:text-zinc-400"
          >
            <a href="#galeri" className="hover:text-zinc-950 dark:hover:text-zinc-50">
              Galeri
            </a>
            <a href="#musik" className="hover:text-zinc-950 dark:hover:text-zinc-50">
              Musik
            </a>
            <a href="#tentang" className="hover:text-zinc-950 dark:hover:text-zinc-50">
              Tentang
            </a>
            <a href="#kontak" className="hover:text-zinc-950 dark:hover:text-zinc-50">
              Kontak
            </a>
          </nav>

          <CupertinoThemeSwitch compact />
        </div>
      </div>
    </footer>
  );
}
