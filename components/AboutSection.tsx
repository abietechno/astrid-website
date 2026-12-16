'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import { CAREER_MILESTONES, HERO_MEDIA } from '@/lib/data';

export function AboutSection() {
  return (
    <section
      id="tentang"
      className="py-12 sm:py-20 scroll-mt-16 border-t border-black/[0.07] dark:border-white/[0.08]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Photo-First Editorial Portrait */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative w-full h-[420px] sm:h-[500px] lg:h-full lg:min-h-[520px] cupertino-glass rounded-3xl p-2">
              <div className="relative w-full h-full rounded-[1.25rem] overflow-hidden bg-zinc-200 dark:bg-zinc-900">
                <Image
                  src={HERO_MEDIA.aboutPortrait}
                  alt="Astrid Basjar di samping piano tegak"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  referrerPolicy="no-referrer"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                <div className="absolute inset-x-5 bottom-5 text-white">
                  <p className="text-xs text-zinc-300">Jakarta · Pop-Soul Vocalist</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Ultra-Concise Profile & Visual Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between gap-6"
          >
            <div className="space-y-3">
              <p className="text-xs font-medium tracking-wide text-[#8E652B] dark:text-[#D4AF63]">
                Tentang
              </p>
              <h2 className="font-editorial text-3xl sm:text-5xl font-medium tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
                Suara Contralto &amp; Piano Akustik
              </h2>
              <p className="text-base text-zinc-600 dark:text-zinc-300 max-w-xl">
                Penyanyi dan penulis lagu asal Jakarta yang memadukan vokal pop-soul
                hangat dengan rekaman analog bersama orkestra kamar.
              </p>
            </div>

            <div className="cupertino-glass rounded-3xl p-6">
              <div className="divide-y divide-black/[0.07] dark:divide-white/[0.08]">
                {CAREER_MILESTONES.map((item) => (
                  <div
                    key={item.year}
                    className="py-4 first:pt-1 last:pb-1 flex items-baseline gap-5"
                  >
                    <span className="font-tabular text-sm font-medium text-[#8E652B] dark:text-[#D4AF63] shrink-0">
                      {item.year}
                    </span>
                    <p className="text-sm font-medium text-zinc-950 dark:text-zinc-100">
                      {item.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
