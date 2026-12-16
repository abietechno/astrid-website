import type { StaticImageData } from 'next/image';

import heroPortraitImg from '@/src/assets/images/hero_astrid_portrait_1797388591264.jpg';
import albumCoverImg from '@/src/assets/images/album_cover_gema_1797388590247.jpg';
import galleryConcertImg from '@/src/assets/images/gallery_live_concert_1797388590266.jpg';
import galleryStudioImg from '@/src/assets/images/gallery_studio_session_1797388590888.jpg';
import galleryEditorialImg from '@/src/assets/images/gallery_vinyl_editorial_1797388591238.jpg';
import aboutPortraitImg from '@/src/assets/images/about_portrait_intimate_1797388592785.jpg';

export interface StreamingPlatform {
  id: 'spotify' | 'apple-music' | 'youtube' | 'tiktok' | 'facebook';
  name: string;
  href: string;
}

export interface Track {
  id: string;
  number: string;
  title: string;
  album: string;
  year: string;
  durationSec: number;
  durationLabel: string;
  tempoBpm: number;
  musicalKey: string;
  cover: StaticImageData | string;
  lyricsExcerpt: string[];
  chords: number[][];
  melody: number[];
  bass: number[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Foto' | 'Video' | 'Konser';
  mediaType: 'photo' | 'video';
  year: string;
  location: string;
  durationLabel?: string;
  linkedTrackId?: string;
  image?: StaticImageData | string;
  visualType?: 'photo' | 'vinyl-monograph';
  caption: string;
}

export const STREAMING_PLATFORMS: StreamingPlatform[] = [
  {
    id: 'spotify',
    name: 'Spotify',
    href: 'https://open.spotify.com',
  },
  {
    id: 'apple-music',
    name: 'Apple Music',
    href: 'https://music.apple.com',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    href: 'https://www.youtube.com',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    href: 'https://www.tiktok.com',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    href: 'https://www.facebook.com',
  },
];

export const HERO_MEDIA = {
  portrait:
    'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1QyltdvvPAjMNthbtpoRtj_OP4anvsuAPPo1lo2QshreqpTR15hVeNy0&s=10',
  fallbackPortrait: heroPortraitImg,
  albumCover: albumCoverImg,
  aboutPortrait: aboutPortraitImg,
};

export const TRACKS: Track[] = [
  {
    id: 'gema-dalam-sunyi',
    number: '01',
    title: 'Gema Dalam Sunyi',
    album: 'Gema Dalam Sunyi (EP)',
    year: '2026',
    durationSec: 222,
    durationLabel: '03:42',
    tempoBpm: 72,
    musicalKey: 'Dm',
    cover: albumCoverImg,
    lyricsExcerpt: [
      'Di balik tirai malam yang perlahan mereda,',
      'Masih tertinggal namamu di sela nada.',
      'Bukan untuk kembali, hanya sekadar mengenang,',
      'Bahwa sunyi pun pernah belajar menjadi tenang.',
    ],
    chords: [
      [50, 53, 57, 60, 64],
      [46, 53, 57, 62, 65],
      [43, 50, 55, 58, 62],
      [45, 52, 57, 62, 64],
    ],
    melody: [69, 72, 74, 72, 69, 65, 67, 69, 65, 62, 64, 65, 69, 67, 64, 62],
    bass: [38, 38, 34, 34, 31, 31, 33, 33],
  },
  {
    id: 'cahaya-ujung-senja',
    number: '02',
    title: 'Cahaya di Ujung Senja',
    album: 'Gema Dalam Sunyi (EP)',
    year: '2026',
    durationSec: 248,
    durationLabel: '04:08',
    tempoBpm: 78,
    musicalKey: 'F',
    cover: galleryStudioImg,
    lyricsExcerpt: [
      'Langit jingga tak pernah menjanjikan selamanya,',
      'Namun ia selalu pulang tepat pada waktunya.',
      'Jika langkahmu terasa berat menapaki jarak,',
      'Biarkan lagu ini menjadi tempatmu beranjak.',
    ],
    chords: [
      [41, 48, 53, 57, 60],
      [50, 53, 57, 60, 64],
      [46, 53, 57, 62, 65],
      [48, 55, 60, 62, 65],
    ],
    melody: [72, 74, 77, 76, 72, 69, 72, 74, 70, 69, 65, 67, 69, 72, 74, 72],
    bass: [41, 41, 38, 38, 34, 34, 36, 36],
  },
  {
    id: 'malam-tanpa-jeda',
    number: '03',
    title: 'Malam Tanpa Jeda',
    album: 'Gema Dalam Sunyi (EP)',
    year: '2026',
    durationSec: 205,
    durationLabel: '03:25',
    tempoBpm: 84,
    musicalKey: 'Am',
    cover: heroPortraitImg,
    lyricsExcerpt: [
      'Lampu jalan menari di kaca jendela hujan,',
      'Kita menyimpan rahasia dalam setiap percakapan.',
      'Tak perlu tergesa menafsirkan arti esok hari,',
      'Malam ini cukup milik kita sendiri.',
    ],
    chords: [
      [45, 52, 57, 59, 64],
      [41, 48, 53, 57, 60],
      [50, 53, 57, 60, 64],
      [40, 47, 52, 56, 62],
    ],
    melody: [76, 74, 72, 71, 69, 72, 74, 76, 77, 76, 74, 72, 71, 68, 69, 72],
    bass: [45, 45, 41, 41, 38, 38, 40, 40],
  },
  {
    id: 'terpukau-akustik',
    number: '04',
    title: 'Terpukau (Akustik)',
    album: 'Sesi Ruang Tengah',
    year: '2025',
    durationSec: 194,
    durationLabel: '03:14',
    tempoBpm: 68,
    musicalKey: 'C',
    cover: aboutPortraitImg,
    lyricsExcerpt: [
      'Dalam satu tatap yang nyaris tak terucap,',
      'Seluruh bising dunia seketika senyap.',
      'Tak ada metafora yang sanggup menandingi,',
      'Caramu hadir dengan sederhana di sisi.',
    ],
    chords: [
      [48, 55, 59, 64, 67],
      [45, 52, 55, 60, 64],
      [41, 48, 53, 57, 60],
      [43, 50, 55, 59, 64],
    ],
    melody: [72, 76, 79, 76, 74, 72, 69, 72, 74, 77, 76, 74, 72, 71, 67, 69],
    bass: [36, 36, 33, 33, 29, 29, 31, 31],
  },
  {
    id: 'simfoni-jakarta',
    number: '05',
    title: 'Simfoni Kota & Kenangan',
    album: 'Live Teater Jakarta',
    year: '2025',
    durationSec: 264,
    durationLabel: '04:24',
    tempoBpm: 75,
    musicalKey: 'Gm',
    cover: galleryConcertImg,
    lyricsExcerpt: [
      'Ribuan lampu panggung menjadi saksi,',
      'Dari panggung kecil hingga gedung simfoni.',
      'Setiap tepuk tangan adalah janji yang terjaga,',
      'Bahwa suara akan selalu menemukan rumahnya.',
    ],
    chords: [
      [43, 50, 55, 58, 62],
      [39, 46, 51, 55, 58],
      [48, 55, 58, 63, 67],
      [50, 57, 62, 67, 69],
    ],
    melody: [74, 77, 79, 77, 74, 70, 72, 74, 70, 67, 69, 70, 74, 72, 69, 67],
    bass: [43, 43, 39, 39, 36, 36, 38, 38],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'video-live-teater-jakarta',
    title: 'Live · Teater Jakarta',
    category: 'Video',
    mediaType: 'video',
    year: '2026',
    location: 'Teater Jakarta',
    durationLabel: '04:24',
    linkedTrackId: 'simfoni-jakarta',
    image: galleryConcertImg,
    visualType: 'photo',
    caption: 'Cuplikan konser orkestra kamar bersama 1.200 penonton.',
  },
  {
    id: 'video-klip-gema',
    title: 'Video Klip · Gema Dalam Sunyi',
    category: 'Video',
    mediaType: 'video',
    year: '2026',
    location: 'Studio Kemang',
    durationLabel: '03:42',
    linkedTrackId: 'gema-dalam-sunyi',
    image: albumCoverImg,
    visualType: 'photo',
    caption: 'Video musik resmi dalam balutan cahaya senja & grand piano.',
  },
  {
    id: 'foto-sesi-analog',
    title: 'Sesi Rekaman Pita Analog',
    category: 'Foto',
    mediaType: 'photo',
    year: '2026',
    location: 'Kemang',
    image: galleryStudioImg,
    visualType: 'photo',
    caption: 'Pengambilan vokal utama menggunakan mikrofon tabung antik.',
  },
  {
    id: 'foto-monografi-cello',
    title: 'Monografi Cahaya & Cello',
    category: 'Foto',
    mediaType: 'photo',
    year: '2025',
    location: 'Menteng',
    image: galleryEditorialImg,
    visualType: 'photo',
    caption: 'Pemotretan editorial monokrom untuk edisi piringan hitam.',
  },
  {
    id: 'konser-potret-tur',
    title: 'Potret Panggung Tur Tunggal',
    category: 'Konser',
    mediaType: 'photo',
    year: '2026',
    location: 'Jakarta',
    image: heroPortraitImg,
    visualType: 'photo',
    caption: 'Materi visual tur tunggal & pertunjukan intim.',
  },
  {
    id: 'edisi-vinyl-kolektor',
    title: 'Edisi Vinyl 180g & Partitur',
    category: 'Foto',
    mediaType: 'photo',
    year: '2026',
    location: '500 Keping',
    visualType: 'vinyl-monograph',
    caption: 'Piringan hitam edisi kolektor dengan partitur piano.',
  },
];

export const CAREER_MILESTONES = [
  {
    year: '2026',
    title: 'EP "Gema Dalam Sunyi" · 18 Juta Stream',
  },
  {
    year: '2025',
    title: 'Konser Tunggal Teater Jakarta (Sold Out)',
  },
  {
    year: '2023',
    title: 'Penghargaan Karya Vokal Pop-Soul Terbaik',
  },
  {
    year: '2020',
    title: 'Album Debut "Ruang Hati"',
  },
];
