'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { TRACKS, type Track } from '@/lib/data';
import { AstridAudioEngine } from '@/lib/audioEngine';

interface AudioPlayerContextValue {
  tracks: Track[];
  currentTrack: Track;
  isPlaying: boolean;
  hasStarted: boolean;
  currentTime: number;
  volume: number;
  isMuted: boolean;
  isRepeat: boolean;
  isShuffle: boolean;
  playTrack: (track: Track) => void;
  togglePlay: () => void;
  nextTrack: () => void;
  prevTrack: () => void;
  seek: (seconds: number) => void;
  setVolume: (vol: number) => void;
  toggleMute: () => void;
  toggleRepeat: () => void;
  toggleShuffle: () => void;
  getSpectrumBars: (barCount: number) => number[];
}

const AudioPlayerContext = createContext<AudioPlayerContextValue | undefined>(undefined);

export function AudioPlayerProvider({ children }: { children: React.ReactNode }) {
  const engineRef = useRef<AstridAudioEngine | null>(null);
  const freqBufferRef = useRef<Uint8Array<ArrayBuffer> | null>(null);

  const [currentTrack, setCurrentTrack] = useState<Track>(TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolumeState] = useState(0.78);
  const [isMuted, setIsMuted] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);
  const [isShuffle, setIsShuffle] = useState(false);

  const isRepeatRef = useRef(isRepeat);
  const isShuffleRef = useRef(isShuffle);
  const currentTrackRef = useRef(currentTrack);

  useEffect(() => {
    isRepeatRef.current = isRepeat;
  }, [isRepeat]);

  useEffect(() => {
    isShuffleRef.current = isShuffle;
  }, [isShuffle]);

  useEffect(() => {
    currentTrackRef.current = currentTrack;
  }, [currentTrack]);

  const handleNextInternal = useCallback(() => {
    const active = currentTrackRef.current;
    if (isRepeatRef.current && engineRef.current) {
      engineRef.current.seek(0);
      engineRef.current.play(active);
      setIsPlaying(true);
      return;
    }

    const idx = TRACKS.findIndex((t) => t.id === active.id);
    let nextIdx = (idx + 1) % TRACKS.length;
    if (isShuffleRef.current && TRACKS.length > 1) {
      do {
        nextIdx = Math.floor(Math.random() * TRACKS.length);
      } while (nextIdx === idx);
    }

    const next = TRACKS[nextIdx];
    setCurrentTrack(next);
    setCurrentTime(0);
    if (engineRef.current) {
      engineRef.current.loadTrack(next, 0);
      engineRef.current.play(next);
    }
    setIsPlaying(true);
    setHasStarted(true);
  }, []);

  useEffect(() => {
    const engine = new AstridAudioEngine();
    engine.loadTrack(TRACKS[0], 0);
    engine.setCallbacks(
      (timeSec) => setCurrentTime(timeSec),
      () => handleNextInternal()
    );
    engineRef.current = engine;
    freqBufferRef.current = new Uint8Array(new ArrayBuffer(32));

    return () => {
      engine.destroy();
    };
  }, [handleNextInternal]);

  const playTrack = useCallback((track: Track) => {
    setHasStarted(true);
    if (currentTrackRef.current.id === track.id) {
      setIsPlaying((prev) => {
        if (prev) {
          engineRef.current?.pause();
          return false;
        }
        engineRef.current?.play(track);
        return true;
      });
      return;
    }

    setCurrentTrack(track);
    setCurrentTime(0);
    engineRef.current?.loadTrack(track, 0);
    engineRef.current?.play(track);
    setIsPlaying(true);
  }, []);

  const togglePlay = useCallback(() => {
    setHasStarted(true);
    setIsPlaying((prev) => {
      if (prev) {
        engineRef.current?.pause();
        return false;
      }
      engineRef.current?.play(currentTrackRef.current);
      return true;
    });
  }, []);

  const nextTrack = useCallback(() => {
    const active = currentTrackRef.current;
    const idx = TRACKS.findIndex((t) => t.id === active.id);
    let nextIdx = (idx + 1) % TRACKS.length;
    if (isShuffleRef.current && TRACKS.length > 1) {
      do {
        nextIdx = Math.floor(Math.random() * TRACKS.length);
      } while (nextIdx === idx);
    }
    const next = TRACKS[nextIdx];
    setCurrentTrack(next);
    setCurrentTime(0);
    setHasStarted(true);
    engineRef.current?.loadTrack(next, 0);
    if (isPlaying) {
      engineRef.current?.play(next);
    }
  }, [isPlaying]);

  const prevTrack = useCallback(() => {
    if (currentTime > 3) {
      engineRef.current?.seek(0);
      setCurrentTime(0);
      return;
    }
    const active = currentTrackRef.current;
    const idx = TRACKS.findIndex((t) => t.id === active.id);
    const prevIdx = (idx - 1 + TRACKS.length) % TRACKS.length;
    const prev = TRACKS[prevIdx];
    setCurrentTrack(prev);
    setCurrentTime(0);
    setHasStarted(true);
    engineRef.current?.loadTrack(prev, 0);
    if (isPlaying) {
      engineRef.current?.play(prev);
    }
  }, [currentTime, isPlaying]);

  const seek = useCallback((seconds: number) => {
    engineRef.current?.seek(seconds);
    setCurrentTime(seconds);
  }, []);

  const setVolume = useCallback((vol: number) => {
    const clamped = Math.max(0, Math.min(1, vol));
    setVolumeState(clamped);
    setIsMuted(clamped === 0);
    engineRef.current?.setVolume(clamped);
  }, []);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const next = !prev;
      engineRef.current?.setVolume(next ? 0 : volume || 0.75);
      return next;
    });
  }, [volume]);

  const toggleRepeat = useCallback(() => setIsRepeat((p) => !p), []);
  const toggleShuffle = useCallback(() => setIsShuffle((p) => !p), []);

  const getSpectrumBars = useCallback(
    (barCount: number): number[] => {
      if (!engineRef.current || !freqBufferRef.current || !isPlaying) {
        return Array.from({ length: barCount }, (_, i) => 0.14 + (i % 3) * 0.05);
      }
      engineRef.current.getFrequencyData(freqBufferRef.current);
      const buf = freqBufferRef.current;
      return Array.from({ length: barCount }, (_, i) => {
        const idx = Math.min(buf.length - 1, Math.floor((i / barCount) * 20));
        const val = buf[idx] / 255;
        return Math.max(0.16, Math.min(1, val * 1.15));
      });
    },
    [isPlaying]
  );

  return (
    <AudioPlayerContext.Provider
      value={{
        tracks: TRACKS,
        currentTrack,
        isPlaying,
        hasStarted,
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
      }}
    >
      {children}
    </AudioPlayerContext.Provider>
  );
}

export function useAudioPlayer() {
  const ctx = useContext(AudioPlayerContext);
  if (!ctx) {
    throw new Error('useAudioPlayer must be used within AudioPlayerProvider');
  }
  return ctx;
}
