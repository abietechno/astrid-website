import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Astrid Basjar — Penyanyi & Penulis Lagu',
  description:
    'Portfolio resmi, galeri karya visual, biografi, dan pemutar musik interaktif untuk penyanyi pop-soul Indonesia Astrid Basjar.',
  openGraph: {
    title: 'Astrid Basjar — Penyanyi & Penulis Lagu',
    description:
      'Dengarkan album terbaru Gema Dalam Sunyi, jelajahi arsip galeri konser, dan hubungi manajemen resmi Astrid Basjar.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Astrid Basjar — Penyanyi & Penulis Lagu',
    description:
      'Portfolio resmi, galeri karya visual, biografi, dan pemutar musik interaktif untuk penyanyi pop-soul Indonesia Astrid Basjar.',
  },
};

const themeInitScript = `
  (function() {
    try {
      var saved = localStorage.getItem('astrid-theme');
      var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      if (saved === 'dark' || (!saved && true)) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="id"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body
        className="min-h-screen bg-[#F5F4F0] text-zinc-900 dark:bg-[#070709] dark:text-zinc-100 transition-colors duration-300 selection:bg-[#B88B4A]/25 selection:text-zinc-900 dark:selection:text-zinc-50"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
