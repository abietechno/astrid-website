'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  BookOpenText,
  Pause,
  Play,
  Repeat,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { formatDuration } from '@/lib/audioEngine';
import { useAudioPlayer } from './AudioPlayerContext';
import { StreamingLinks } from './StreamingLinks';

export function MusicPlayerSection() {
  const {
    tracks,
    currentTrack,
    isPlaying,
    currentTime,
    volume,
    isMuted,
    isRepeat,
    isShuffle,
    playTrack,
    togglePlay,
    nextTrack,
    prevTrack,
    seek,
    setVolume,
    toggleMute,
    toggleRepeat,
    toggleShuffle,
    getSpectrumBars,
  } = useAudioPlayer();

  const [showLyrics, setShowLyrics] = useState(false);
  const [bars, setBars] = useState<number[]>(() => Array(18).fill(0.15));

  useEffect(() => {
    if (!isPlaying) return;

    let rafId = 0;
    const updateSpectrum = () => {
      setBars(getSpectrumBars(18));
      rafId = requestAnimationFrame(updateSpectrum);
    };
    rafId = requestAnimationFrame(updateSpectrum);

    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, getSpectrumBars]);

  const displayBars = isPlaying ? bars : Array(18).fill(0.15);

  const progressPct =
    currentTrack.durationSec > 0
      ? Math.min(100, (currentTime / currentTrack.durationSec) * 100)
      : 0;

  return (
    <section id="musik" className="py-12 sm:py-20 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div className="space-y-1">
            <p className="text-xs font-medium tracking-wide text-[#8E652B] dark:text-[#D4AF63]">
              Pemutar Langsung
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-medium tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
              Dengarkan Lagu Terbaru
            </h2>
          </div>

          <StreamingLinks compact />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left 7 cols: Visual Cupertino Glass Player */}
          <div className="lg:col-span-7 cupertino-glass rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-2xl overflow-hidden shrink-0 shadow-xl shadow-black/20 bg-zinc-200 dark:bg-zinc-800">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTrack.id}
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={currentTrack.cover}
                      alt={`Sampul lagu ${currentTrack.title}`}
                      fill
                      sizes="160px"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                  <span>{currentTrack.album}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-tabular">{currentTrack.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{currentTrack.musicalKey}</span>
                </div>

                <h3 className="font-editorial text-3xl sm:text-4xl font-medium tracking-tight text-zinc-950 dark:text-zinc-50 truncate">
                  {currentTrack.title}
                </h3>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => setShowLyrics((s) => !s)}
                    aria-expanded={showLyrics}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium cupertino-glass-subtle text-zinc-800 dark:text-zinc-200 hover:bg-black/5 dark:hover:bg-white/10 transition-colors whitespace-nowrap shrink-0"
                  >
                    <BookOpenText className="w-3.5 h-3.5 text-[#8E652B] dark:text-[#D4AF63]" />
                    <span>{showLyrics ? 'Tutup Lirik' : 'Lirik'}</span>
                  </button>
                </div>
              </div>
            </div>

            <AnimatePresence initial={false}>
              {showLyrics && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div className="rounded-2xl cupertino-glass-subtle p-5 font-editorial italic text-xl leading-relaxed text-zinc-900 dark:text-zinc-100 space-y-1">
                    {currentTrack.lyricsExcerpt.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Real-Time Equalizer */}
            <div
              aria-hidden="true"
              className="h-10 flex items-end justify-between gap-1.5 px-1"
            >
              {displayBars.map((val, idx) => (
                <div
                  key={idx}
                  className="flex-1 rounded-full bg-zinc-900/20 dark:bg-zinc-100/20 overflow-hidden h-full flex items-end"
                >
                  <div
                    className="w-full rounded-full bg-zinc-900 dark:bg-[#D4AF63] transition-transform duration-75 origin-bottom"
                    style={{
                      height: '100%',
                      transform: `scaleY(${val})`,
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Scrubber & Controls */}
            <div className="space-y-4">
              <div className="space-y-2">
                <input
                  type="range"
                  aria-label="Geser posisi durasi lagu"
                  min={0}
                  max={currentTrack.durationSec}
                  value={Math.floor(currentTime)}
                  onChange={(e) => seek(Number(e.target.value))}
                  className="w-full cupertino-slider text-zinc-950 dark:text-zinc-100"
                  style={{
                    background: `linear-gradient(to right, currentColor ${progressPct}%, rgba(128,128,128,0.22) ${progressPct}%)`,
                    height: '5px',
                    borderRadius: '9999px',
                  }}
                />
                <div className="flex items-center justify-between text-xs font-tabular text-zinc-500 dark:text-zinc-400">
                  <span>{formatDuration(currentTime)}</span>
                  <span>{currentTrack.durationLabel}</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <div className="flex items-center gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={toggleShuffle}
                    aria-label="Putar acak"
                    aria-pressed={isShuffle}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                      isShuffle
                        ? 'bg-zinc-950 text-zinc-50 dark:bg-[#D4AF63] dark:text-zinc-950'
                        : 'text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                    }`}
                  >
                    <Shuffle className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={prevTrack}
                    aria-label="Lagu sebelumnya"
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-zinc-800 dark:text-zinc-200 hover:bg-black/5 dark:hover:bg-white/10 active:scale-95 transition-all"
                  >
                    <SkipBack className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Jeda lagu' : 'Putar lagu'}
                    className="w-14 h-14 rounded-2xl bg-zinc-950 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 flex items-center justify-center shadow-lg shadow-black/15 dark:shadow-black/50 hover:opacity-90 active:scale-95 transition-all"
                  >
                    {isPlaying ? (
                      <Pause className="w-6 h-6" />
                    ) : (
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={nextTrack}
                    aria-label="Lagu berikutnya"
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-zinc-800 dark:text-zinc-200 hover:bg-black/5 dark:hover:bg-white/10 active:scale-95 transition-all"
                  >
                    <SkipForward className="w-5 h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={toggleRepeat}
                    aria-label="Ulangi lagu"
                    aria-pressed={isRepeat}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                      isRepeat
                        ? 'bg-zinc-950 text-zinc-50 dark:bg-[#D4AF63] dark:text-zinc-950'
                        : 'text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                    }`}
                  >
                    <Repeat className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex items-center gap-2.5 min-w-[140px]">
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Nyalakan suara' : 'Bisukan suara'}
                    className="w-9 h-9 rounded-lg flex items-center justify-center text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100 transition-colors"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                  <input
                    type="range"
                    aria-label="Atur volume suara"
                    min={0}
                    max={1}
                    step={0.01}
                    value={isMuted ? 0 : volume}
                    onChange={(e) => setVolume(Number(e.target.value))}
                    className="w-24 cupertino-slider text-zinc-800 dark:text-zinc-200"
                    style={{
                      background: `linear-gradient(to right, currentColor ${
                        (isMuted ? 0 : volume) * 100
                      }%, rgba(128,128,128,0.22) ${(isMuted ? 0 : volume) * 100}%)`,
                      height: '4px',
                      borderRadius: '9999px',
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 cols: Compact Visual Tracklist */}
          <div className="lg:col-span-5 cupertino-glass rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-2 border-b border-black/[0.07] dark:border-white/[0.08]">
                <h3 className="font-editorial text-2xl font-medium text-zinc-950 dark:text-zinc-50">
                  Daftar Lagu
                </h3>
                <span className="text-xs font-tabular text-zinc-500 dark:text-zinc-400">
                  {tracks.length} Lagu
                </span>
              </div>

              <div className="divide-y divide-black/[0.05] dark:divide-white/[0.06]">
                {tracks.map((track) => {
                  const isActive = track.id === currentTrack.id;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      onClick={() => playTrack(track)}
                      className={`w-full text-left py-3.5 px-3 rounded-2xl transition-all flex items-center justify-between gap-4 group ${
                        isActive
                          ? 'bg-black/[0.05] dark:bg-white/[0.08]'
                          : 'hover:bg-black/[0.03] dark:hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-xs font-tabular text-zinc-500 dark:text-zinc-400">
                          {isActive && isPlaying ? (
                            <Pause className="w-4 h-4 text-[#8E652B] dark:text-[#D4AF63]" />
                          ) : isActive ? (
                            <Play className="w-4 h-4 fill-current text-[#8E652B] dark:text-[#D4AF63]" />
                          ) : (
                            <span className="group-hover:hidden">{track.number}</span>
                          )}
                          {!isActive && (
                            <Play className="w-3.5 h-3.5 hidden group-hover:block fill-current text-zinc-900 dark:text-zinc-100" />
                          )}
                        </div>

                        <div className="relative w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-zinc-200 dark:bg-zinc-800">
                          <Image
                            src={track.cover}
                            alt={track.title}
                            fill
                            sizes="40px"
                            referrerPolicy="no-referrer"
                            className="object-cover"
                          />
                        </div>

                        <div className="min-w-0">
                          <p
                            className={`text-sm font-semibold truncate ${
                              isActive
                                ? 'text-[#8E652B] dark:text-[#D4AF63]'
                                : 'text-zinc-950 dark:text-zinc-100'
                            }`}
                          >
                            {track.title}
                          </p>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                            {track.album}
                          </p>
                        </div>
                      </div>

                      <span className="font-tabular text-xs text-zinc-500 dark:text-zinc-400 shrink-0">
                        {track.durationLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
