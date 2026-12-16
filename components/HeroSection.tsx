'use client';

import React, { useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { ArrowDownRight, Disc3, Headphones, Pause, Play } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_MEDIA, TRACKS } from '@/lib/data';
import { useAudioPlayer } from './AudioPlayerContext';
import { StreamingLinks } from './StreamingLinks';
import { CupertinoThemeSwitch } from './ThemeContext';

const HERO_HIGHLIGHTS = [
  { label: 'Rilisan Baru', value: '5 Lagu' },
  { label: 'Video Visual', value: '2 Reel Konser' },
  { label: 'Kualitas Audio', value: '24-Bit Studio' },
  { label: 'Panggung 2026', value: 'Teater Jakarta' },
];

export function HeroSection() {
  const { currentTrack, isPlaying, playTrack } = useAudioPlayer();
  const [portraitSrc, setPortraitSrc] = useState<string | StaticImageData>(
    HERO_MEDIA.portrait
  );

  const handlePlayLatest = () => {
    playTrack(TRACKS[0]);
    const el = document.getElementById('musik');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden pt-6 pb-10 sm:pt-10 sm:pb-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 w-[560px] h-[560px] rounded-full bg-[#B88B4A]/12 dark:bg-[#C69D53]/14 blur-[130px]"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Concise Typography + Actions + Streaming Platforms */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between py-2 lg:py-4"
          >
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 text-xs font-medium tracking-wide text-zinc-600 dark:text-zinc-400">
                  <span>EP 2026</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#8E652B] dark:text-[#D4AF63]">
                    Astrid Basjar
                  </span>
                </div>

                <CupertinoThemeSwitch />
              </div>

              <div className="space-y-3">
                <h1 className="font-editorial text-5xl sm:text-6xl lg:text-[5rem] leading-[0.95] font-medium tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
                  Gema Dalam{' '}
                  <span className="italic font-normal text-[#8E652B] dark:text-[#D4AF63]">
                    Sunyi
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300">
                  Vokal pop-soul, sesi konser langsung, dan arsip visual terbaru.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <button
                  type="button"
                  onClick={handlePlayLatest}
                  className="inline-flex items-center gap-3 px-6 py-3.5 rounded-2xl text-sm font-semibold bg-zinc-950 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 hover:opacity-90 active:scale-[0.98] transition-all shadow-lg shadow-black/10 dark:shadow-black/40 whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  {isPlaying && currentTrack.id === TRACKS[0].id ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4 fill-current" />
                  )}
                  <span>
                    {isPlaying && currentTrack.id === TRACKS[0].id
                      ? 'Jeda Lagu'
                      : 'Putar Album'}
                  </span>
                </button>

                <a
                  href="#galeri"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl text-sm font-medium cupertino-glass text-zinc-900 dark:text-zinc-100 hover:bg-white/90 dark:hover:bg-zinc-800/80 active:scale-[0.98] transition-all whitespace-nowrap shrink-0 min-h-[44px]"
                >
                  <span>Foto &amp; Video</span>
                  <ArrowDownRight className="w-4 h-4 opacity-70" />
                </a>
              </div>

              {/* Streaming & Social Platform Links */}
              <div className="pt-2 space-y-2">
                <p className="text-[11px] font-medium uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                  Dengarkan &amp; Ikuti
                </p>
                <StreamingLinks />
              </div>
            </div>

            {/* Compact Now-Playing Bar */}
            <div className="mt-8 pt-5 border-t border-black/[0.08] dark:border-white/[0.08]">
              <div className="cupertino-glass rounded-2xl p-3.5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-zinc-200 dark:bg-zinc-800">
                    <Image
                      src={currentTrack.cover}
                      alt={`Sampul ${currentTrack.title}`}
                      fill
                      sizes="48px"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 truncate">
                      <Headphones className="w-3.5 h-3.5 text-[#8E652B] dark:text-[#D4AF63] shrink-0" />
                      <span className="truncate">{currentTrack.album}</span>
                    </div>
                    <p className="font-editorial text-xl font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                      {currentTrack.title}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="hidden sm:inline font-tabular text-xs text-zinc-500 dark:text-zinc-400">
                    {currentTrack.durationLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => playTrack(currentTrack)}
                    aria-label={isPlaying ? 'Jeda lagu' : 'Putar lagu'}
                    className="w-10 h-10 rounded-xl bg-zinc-950 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 flex items-center justify-center hover:opacity-90 active:scale-95 transition-all"
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Official Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="relative w-full h-[460px] sm:h-[540px] lg:h-full lg:min-h-[580px] rounded-3xl overflow-hidden cupertino-glass p-2">
              <div className="relative w-full h-full rounded-[1.25rem] overflow-hidden bg-zinc-900">
                <Image
                  src={portraitSrc}
                  alt="Potret resmi penyanyi Astrid Basjar"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitSrc(HERO_MEDIA.fallbackPortrait)}
                  className="object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-white">
                  <div>
                    <p className="text-xs text-zinc-300">Potret Resmi · 2026</p>
                    <p className="font-editorial text-2xl font-medium tracking-tight">
                      Astrid Basjar
                    </p>
                  </div>
                  <Disc3
                    className={`w-6 h-6 text-[#D4AF63] shrink-0 ${
                      isPlaying ? 'animate-spin' : ''
                    }`}
                    style={{ animationDuration: '6s' }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 4-Column Visual Highlights */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 pt-6 border-t border-black/[0.08] dark:border-white/[0.08]">
          {HERO_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="space-y-0.5">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">{item.label}</p>
              <p className="font-editorial text-xl sm:text-2xl font-medium text-zinc-950 dark:text-zinc-50">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle Editorial Marquee Ribbon */}
      <div className="mt-10 border-y border-black/[0.07] dark:border-white/[0.07] py-2.5 overflow-hidden select-none">
        <div className="animate-marquee flex items-center gap-8 text-xs tracking-[0.18em] uppercase text-zinc-500 dark:text-zinc-400">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} className="flex items-center gap-8 whitespace-nowrap">
              <span>Gema Dalam Sunyi</span>
              <span aria-hidden="true">·</span>
              <span>Astrid Basjar</span>
              <span aria-hidden="true">·</span>
              <span>Foto &amp; Video Konser</span>
              <span aria-hidden="true">·</span>
              <span>2026</span>
              <span aria-hidden="true">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
