'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  ChevronLeft,
  ChevronRight,
  Disc3,
  Film,
  Maximize2,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { GALLERY_ITEMS, TRACKS, type GalleryItem } from '@/lib/data';
import { useAudioPlayer } from './AudioPlayerContext';

const CATEGORIES = ['Semua', 'Video', 'Foto', 'Konser'] as const;
type FilterCategory = (typeof CATEGORIES)[number];

export function GallerySection() {
  const [filter, setFilter] = useState<FilterCategory>('Semua');
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [videoBars, setVideoBars] = useState<number[]>(() => Array(24).fill(0.18));

  const pointerStartX = useRef<number | null>(null);
  const didSwipeRef = useRef(false);

  const { currentTrack, isPlaying, playTrack, togglePlay, getSpectrumBars } =
    useAudioPlayer();

  const filteredItems =
    filter === 'Semua'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const safeActiveIndex = Math.min(activeIndex, Math.max(0, filteredItems.length - 1));
  const activeSlide = filteredItems[safeActiveIndex] ?? filteredItems[0];

  const goToSlide = useCallback(
    (index: number) => {
      if (filteredItems.length === 0) return;
      const wrapped =
        ((index % filteredItems.length) + filteredItems.length) % filteredItems.length;
      setActiveIndex(wrapped);
    },
    [filteredItems.length]
  );

  const handleCategoryChange = (cat: FilterCategory) => {
    setFilter(cat);
    setActiveIndex(0);
  };

  const openMediaItem = useCallback(
    (item: GalleryItem) => {
      setSelectedItem(item);
      if (item.mediaType === 'video' && item.linkedTrackId) {
        const linked = TRACKS.find((t) => t.id === item.linkedTrackId);
        if (linked) {
          if (currentTrack.id !== linked.id || !isPlaying) {
            playTrack(linked);
          }
        }
      }
    },
    [currentTrack.id, isPlaying, playTrack]
  );

  useEffect(() => {
    if (!selectedItem || selectedItem.mediaType !== 'video' || !isPlaying) {
      return;
    }
    let rafId = 0;
    const tick = () => {
      setVideoBars(getSpectrumBars(24));
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [selectedItem, isPlaying, getSpectrumBars]);

  const getRelativeOffset = (index: number): number => {
    const total = filteredItems.length;
    if (total <= 1) return 0;
    let diff = index - safeActiveIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
    didSwipeRef.current = false;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const deltaX = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(deltaX) > 36) {
      didSwipeRef.current = true;
      if (deltaX < 0) {
        goToSlide(safeActiveIndex + 1);
      } else {
        goToSlide(safeActiveIndex - 1);
      }
    }
  };

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
      } else if (e.key === 'ArrowRight') {
        const idx = filteredItems.findIndex((i) => i.id === selectedItem.id);
        if (idx !== -1) {
          openMediaItem(filteredItems[(idx + 1) % filteredItems.length]);
        }
      } else if (e.key === 'ArrowLeft') {
        const idx = filteredItems.findIndex((i) => i.id === selectedItem.id);
        if (idx !== -1) {
          openMediaItem(
            filteredItems[(idx - 1 + filteredItems.length) % filteredItems.length]
          );
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem, filteredItems, openMediaItem]);

  const navigateLightbox = (dir: 1 | -1) => {
    if (!selectedItem || filteredItems.length === 0) return;
    const idx = filteredItems.findIndex((i) => i.id === selectedItem.id);
    if (idx === -1) return;
    const nextIdx = (idx + dir + filteredItems.length) % filteredItems.length;
    openMediaItem(filteredItems[nextIdx]);
  };

  const displayVideoBars =
    selectedItem?.mediaType === 'video' && isPlaying
      ? videoBars
      : Array(24).fill(0.18);

  return (
    <section id="galeri" className="py-12 sm:py-20 scroll-mt-16 overflow-hidden">
      {/* Minimal Header + Category Tabs */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium tracking-wide text-[#8E652B] dark:text-[#D4AF63]">
              Foto &amp; Video
            </p>
            <h2 className="font-editorial text-3xl sm:text-5xl font-medium tracking-tight text-zinc-950 dark:text-zinc-50 text-balance">
              Galeri Visual &amp; Panggung
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter galeri"
            className="inline-flex flex-wrap items-center gap-1 p-1.5 rounded-2xl cupertino-glass-subtle self-start sm:self-auto"
          >
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleCategoryChange(cat)}
                  className={`relative px-3.5 py-2 rounded-xl text-xs font-medium transition-colors whitespace-nowrap shrink-0 min-h-[36px] ${
                    active
                      ? 'text-zinc-950 dark:text-zinc-50'
                      : 'text-zinc-600 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="gallery-filter-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-white dark:bg-zinc-800 shadow-sm border border-black/5 dark:border-white/10"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Edge-to-Edge Overlapping Horizontal Stage (Zero Margin, Layered Overlay) */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="relative w-full h-[410px] sm:h-[490px] lg:h-[540px] flex items-center justify-center overflow-hidden select-none touch-pan-y cursor-grab active:cursor-grabbing"
      >
        {filteredItems.map((item, idx) => {
          const offset = getRelativeOffset(idx);
          const absOffset = Math.abs(offset);
          const isCurrent = offset === 0;
          const isVisible = absOffset <= 2;

          const translatePercent = offset * 54;
          const scale = isCurrent ? 1 : absOffset === 1 ? 0.88 : 0.76;
          const zIndex = isCurrent ? 30 : absOffset === 1 ? 20 : 10;
          const opacity = !isVisible ? 0 : isCurrent ? 1 : absOffset === 1 ? 0.84 : 0.5;
          const slideNumber = String(idx + 1).padStart(2, '0');
          const isVideo = item.mediaType === 'video';

          return (
            <motion.article
              key={item.id}
              initial={false}
              animate={{
                x: `${translatePercent}%`,
                scale,
                opacity,
                zIndex,
              }}
              transition={{
                type: 'spring',
                stiffness: 260,
                damping: 28,
                mass: 0.9,
              }}
              style={{
                pointerEvents: isVisible ? 'auto' : 'none',
              }}
              onClick={() => {
                if (didSwipeRef.current) {
                  didSwipeRef.current = false;
                  return;
                }
                if (isCurrent) {
                  openMediaItem(item);
                } else {
                  goToSlide(idx);
                }
              }}
              role="button"
              tabIndex={isVisible ? 0 : -1}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  if (isCurrent) {
                    openMediaItem(item);
                  } else {
                    goToSlide(idx);
                  }
                }
              }}
              aria-label={
                isCurrent ? `Buka ${item.title}` : `Pilih slide ${item.title}`
              }
              className={`absolute w-[84vw] sm:w-[68vw] md:w-[58vw] lg:w-[680px] h-[380px] sm:h-[450px] lg:h-[500px] rounded-[2rem] overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8E652B] transition-shadow duration-300 ${
                isCurrent
                  ? 'shadow-[0_32px_90px_-18px_rgba(0,0,0,0.45)] dark:shadow-[0_36px_96px_-14px_rgba(0,0,0,0.9)] ring-1 ring-white/40 dark:ring-white/20'
                  : 'shadow-[0_20px_50px_-15px_rgba(0,0,0,0.35)] ring-1 ring-black/15 dark:ring-white/10'
              }`}
            >
              <div className="relative w-full h-full bg-zinc-950 group">
                {item.image ? (
                  <motion.div
                    className="relative w-full h-full"
                    animate={
                      isCurrent && isVideo
                        ? { scale: [1, 1.05, 1] }
                        : { scale: 1 }
                    }
                    transition={
                      isCurrent && isVideo
                        ? { duration: 12, repeat: Infinity, ease: 'easeInOut' }
                        : { duration: 0.4 }
                    }
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      draggable={false}
                      sizes="(max-width: 640px) 84vw, (max-width: 1024px) 68vw, 680px"
                      referrerPolicy="no-referrer"
                      className={`object-cover transition-transform duration-700 ease-out ${
                        isCurrent && !isVideo ? 'group-hover:scale-[1.03]' : ''
                      }`}
                    />
                  </motion.div>
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-zinc-900 via-[#12100E] to-[#1E1912] p-8 sm:p-10 flex flex-col justify-between text-zinc-100 relative overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-24 -top-24 w-96 h-96 rounded-full border border-[#D4AF63]/15 flex items-center justify-center"
                    >
                      <div className="w-72 h-72 rounded-full border border-[#D4AF63]/15 flex items-center justify-center">
                        <div className="w-48 h-48 rounded-full border border-[#D4AF63]/20 flex items-center justify-center">
                          <div className="w-20 h-20 rounded-full border border-[#D4AF63]/35 bg-[#D4AF63]/5" />
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-zinc-400 relative z-10">
                      <span className="font-tabular tracking-widest">NO. 001 / 500</span>
                      <Disc3 className="w-5 h-5 text-[#D4AF63]" />
                    </div>

                    <div className="my-auto relative z-10">
                      <p className="font-editorial italic text-4xl sm:text-5xl text-[#D4AF63]">
                        Gema Dalam Sunyi
                      </p>
                      <p className="text-sm text-zinc-300 mt-2">
                        Piringan Hitam 180g &amp; Partitur
                      </p>
                    </div>

                    <div className="border-t border-white/10 pt-4 flex items-center justify-between text-xs font-tabular text-zinc-400 relative z-10">
                      <span>33⅓ RPM</span>
                      <span>STEREO MASTER</span>
                    </div>
                  </div>
                )}

                <div
                  className={`absolute inset-0 transition-opacity duration-300 pointer-events-none ${
                    isCurrent
                      ? 'bg-gradient-to-t from-black/85 via-black/20 to-black/15'
                      : 'bg-black/40'
                  }`}
                />

                {/* Top Controls inside Slide */}
                <div className="absolute top-4 inset-x-4 sm:top-5 sm:inset-x-5 flex items-center justify-between">
                  <span className="font-tabular text-xs font-medium tracking-widest text-white/95 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/15">
                    {slideNumber}
                  </span>

                  {isCurrent && (
                    <span className="w-10 h-10 rounded-xl bg-black/40 backdrop-blur-md border border-white/15 text-white flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all">
                      {isVideo ? (
                        <Film className="w-4 h-4 text-[#E5C67E]" />
                      ) : (
                        <Maximize2 className="w-4 h-4" />
                      )}
                    </span>
                  )}
                </div>

                {/* Center Video Play Emblem on Video Slides */}
                {isVideo && isCurrent && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-xl border border-white/30 text-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-300">
                      <Play className="w-6 h-6 fill-current ml-0.5" />
                    </span>
                  </div>
                )}

                {/* Minimal Bottom Overlay */}
                <div
                  className={`absolute inset-x-5 bottom-5 sm:inset-x-7 sm:bottom-7 flex items-end justify-between gap-4 text-white transition-opacity duration-300 ${
                    isCurrent ? 'opacity-100' : 'opacity-65'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-300">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-tabular">{item.year}</span>
                      {item.durationLabel && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-tabular text-[#E5C67E]">
                            {item.durationLabel}
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="font-editorial text-2xl sm:text-4xl font-medium tracking-tight text-white">
                      {item.title}
                    </h3>
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Compact Cupertino Slider Control Bar */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 mt-5">
        <div className="cupertino-glass rounded-2xl p-3.5 sm:px-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex-1 min-w-0 w-full flex items-center gap-4">
            <span className="font-tabular text-xs font-semibold text-[#8E652B] dark:text-[#D4AF63] shrink-0">
              {String(safeActiveIndex + 1).padStart(2, '0')} /{' '}
              {String(filteredItems.length).padStart(2, '0')}
            </span>

            <div
              className="flex-1 flex items-center gap-1.5"
              role="tablist"
              aria-label="Pilih slide galeri"
            >
              {filteredItems.map((slide, idx) => {
                const isCurrent = idx === safeActiveIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`Slide ${idx + 1}: ${slide.title}`}
                    onClick={() => goToSlide(idx)}
                    className="group py-2 flex-1 focus-visible:outline-none"
                  >
                    <span
                      className={`block h-1 rounded-full transition-all duration-300 ${
                        isCurrent
                          ? 'bg-zinc-950 dark:bg-[#D4AF63]'
                          : 'bg-zinc-300 dark:bg-zinc-700 group-hover:bg-zinc-500 dark:group-hover:bg-zinc-500'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => goToSlide(safeActiveIndex - 1)}
              aria-label="Slide sebelumnya"
              className="w-10 h-10 rounded-xl cupertino-glass-subtle flex items-center justify-center text-zinc-900 dark:text-zinc-100 hover:bg-black/5 dark:hover:bg-white/10 active:scale-95 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => goToSlide(safeActiveIndex + 1)}
              aria-label="Slide berikutnya"
              className="w-10 h-10 rounded-xl cupertino-glass-subtle flex items-center justify-center text-zinc-900 dark:text-zinc-100 hover:bg-black/5 dark:hover:bg-white/10 active:scale-95 transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {activeSlide && (
              <button
                type="button"
                onClick={() => openMediaItem(activeSlide)}
                className="px-4 h-10 rounded-xl text-xs font-semibold bg-zinc-950 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 hover:opacity-90 active:scale-[0.98] transition-all whitespace-nowrap shrink-0"
              >
                {activeSlide.mediaType === 'video' ? 'Putar Video' : 'Lihat Foto'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Cupertino Glass Photo & Dynamic Video Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={selectedItem.title}
              className="relative w-full max-w-4xl cupertino-glass rounded-3xl overflow-hidden bg-white/95 dark:bg-zinc-900/95"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-black/[0.07] dark:border-white/[0.08]">
                <div className="flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
                  <span>{selectedItem.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-tabular">{selectedItem.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedItem.location}</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigateLightbox(-1)}
                    aria-label="Media sebelumnya"
                    className="w-9 h-9 rounded-xl cupertino-glass-subtle flex items-center justify-center text-zinc-800 dark:text-zinc-200 hover:bg-black/5 dark:hover:bg-white/10"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateLightbox(1)}
                    aria-label="Media berikutnya"
                    className="w-9 h-9 rounded-xl cupertino-glass-subtle flex items-center justify-center text-zinc-800 dark:text-zinc-200 hover:bg-black/5 dark:hover:bg-white/10"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    aria-label="Tutup"
                    className="w-9 h-9 rounded-xl bg-zinc-950 text-zinc-50 dark:bg-zinc-100 dark:text-zinc-950 flex items-center justify-center hover:opacity-90"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Cinema Frame */}
              <div className="relative w-full aspect-[16/9] bg-zinc-950 overflow-hidden">
                {selectedItem.image ? (
                  <motion.div
                    className="relative w-full h-full"
                    animate={
                      selectedItem.mediaType === 'video' && isPlaying
                        ? { scale: [1, 1.08, 1.03, 1.06, 1] }
                        : { scale: 1 }
                    }
                    transition={
                      selectedItem.mediaType === 'video' && isPlaying
                        ? { duration: 16, repeat: Infinity, ease: 'easeInOut' }
                        : { duration: 0.4 }
                    }
                  >
                    <Image
                      src={selectedItem.image}
                      alt={selectedItem.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 900px"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </motion.div>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-10 text-center text-zinc-100">
                    <Disc3 className="w-16 h-16 text-[#D4AF63] mb-4" />
                    <p className="font-editorial italic text-4xl text-[#D4AF63]">
                      {selectedItem.title}
                    </p>
                  </div>
                )}

                {selectedItem.mediaType === 'video' && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/25 pointer-events-none" />

                    <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                      <button
                        type="button"
                        onClick={togglePlay}
                        className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-white/90 text-zinc-950 text-xs font-semibold backdrop-blur-md hover:bg-white transition-colors shrink-0"
                      >
                        {isPlaying ? (
                          <Pause className="w-4 h-4" />
                        ) : (
                          <Play className="w-4 h-4 fill-current" />
                        )}
                        <span>{isPlaying ? 'Jeda Reel' : 'Putar Reel'}</span>
                      </button>

                      {/* Live Audio-Reactive Spectrum Bars */}
                      <div
                        aria-hidden="true"
                        className="flex-1 max-w-md h-8 flex items-end gap-1"
                      >
                        {displayVideoBars.map((val, i) => (
                          <div
                            key={i}
                            className="flex-1 h-full flex items-end bg-white/10 rounded-full overflow-hidden"
                          >
                            <div
                              className="w-full bg-[#D4AF63] rounded-full transition-transform duration-75 origin-bottom"
                              style={{ height: '100%', transform: `scaleY(${val})` }}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </div>

              <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-zinc-950 dark:text-zinc-50">
                  {selectedItem.title}
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  {selectedItem.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
