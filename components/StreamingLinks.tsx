'use client';

import React from 'react';
import {
  ArrowUpRight,
  Facebook,
  Headphones,
  Music2,
  Video,
  Youtube,
} from 'lucide-react';
import { STREAMING_PLATFORMS, type StreamingPlatform } from '@/lib/data';

function PlatformIcon({ id }: { id: StreamingPlatform['id'] }) {
  switch (id) {
    case 'spotify':
      return <Music2 className="w-3.5 h-3.5" />;
    case 'apple-music':
      return <Headphones className="w-3.5 h-3.5" />;
    case 'youtube':
      return <Youtube className="w-3.5 h-3.5" />;
    case 'tiktok':
      return <Video className="w-3.5 h-3.5" />;
    case 'facebook':
      return <Facebook className="w-3.5 h-3.5" />;
  }
}

export function StreamingLinks({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {STREAMING_PLATFORMS.map((platform) => (
        <a
          key={platform.id}
          href={platform.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`group inline-flex items-center gap-1.5 rounded-xl cupertino-glass-subtle text-xs font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-950 hover:text-zinc-50 dark:hover:bg-zinc-100 dark:hover:text-zinc-950 active:scale-[0.97] transition-all whitespace-nowrap shrink-0 ${
            compact ? 'px-3 py-2 min-h-[36px]' : 'px-3.5 py-2.5 min-h-[40px]'
          }`}
        >
          <PlatformIcon id={platform.id} />
          <span>{platform.name}</span>
          <ArrowUpRight className="w-3 h-3 opacity-45 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </a>
      ))}
    </div>
  );
}
