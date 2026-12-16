'use client';

import React from 'react';
import Image from 'next/image';
import { Pause, Play, SkipForward } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { formatDuration } from '@/lib/audioEngine';
import { useAudioPlayer } from './AudioPlayerContext';

export function FloatingMiniPlayer() {
  const { currentTrack, isPlaying, hasStarted, currentTime, togglePlay, nextTrack } =
    useAudioPlayer();

  const progressPct =
    currentTrack.durationSec > 0
      ? Math.min(100, (currentTime / currentTrack.durationSec) * 100)
      : 0;

  return (
    <AnimatePresence>
      {hasStarted && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-3 inset-x-0 z-40 px-4 pointer-events-none"
        >
          <div className="max-w-lg mx-auto cupertino-glass rounded-2xl px-3.5 py-2 pointer-events-auto relative overflow-hidden">
            <div className="flex items-center justify-between gap-3">
              <a
                href="#musik"
                className="flex items-center gap-3 min-w-0 flex-1 group"
              >
                <div className="relative w-10 h-10 rounded-xl overflow-hidden shrink-0 bg-zinc-200 dark:bg-zinc-800">
                  <Image
                    src={currentTrack.cover}
                    alt={currentTrack.title}
                    fill
                    sizes="40px"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-zinc-950 dark:text-zinc-50 truncate group-hover:underline">
                    {currentTrack.title}
                  </p>
                  <p className="text-[11px] font-tabular text-zinc-500 dark:text-zinc-400 truncate">
                    Astrid Basjar · {formatDuration(currentTime)} / {currentTrack.durationLabel}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Jeda pemutar mini' : 'Putar pemutar mini'}
                  className="w-9 h-9 rounded-xl bg-zinc-950 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 flex items-center justify-center hover:opacity-90 active:scale-95 transition-all"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={nextTrack}
                  aria-label="Lagu berikutnya"
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-zinc-700 dark:text-zinc-300 hover:bg-black/5 dark:hover:bg-white/10 active:scale-95 transition-all"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Delicate bottom progress hairline */}
            <div className="absolute bottom-0 inset-x-0 h-[2px] bg-black/10 dark:bg-white/10">
              <div
                className="h-full bg-[#8E652B] dark:bg-[#D4AF63] transition-all duration-150"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
