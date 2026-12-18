// The Creative Lab collections, shown together on /creative-lab. Each used to
// be its own page. The loose works and Make It series live in artAssorted.ts.

import { getAssetPath } from '../utils/assetUtils';
import { ArtImage } from './artAssorted';

/** The (Extra)ordinary Portfolio, AP Art & Design 2022-2023. */
export const extraordinaryArt: ArtImage[] = [
  {
    id: 1,
    src: getAssetPath('/pictures/portfolio-content_spring2026/04_ART/XTRAordinary/adamAndEve.jpg'),
    title: 'Adam and Eve',
    caption: 'Adam and Eve - Digital illustration exploring biblical themes with contemporary interpretation',
    alt: 'Adam and Eve digital illustration',
    width: 800,
    height: 600
  },
  {
    id: 2,
    src: getAssetPath('/pictures/portfolio-content_spring2026/04_ART/XTRAordinary/bloodyMary-w1600.jpg'),
    title: 'Bloody Mary',
    caption: 'Bloody Mary - Digital character illustration with dark themes and dramatic lighting',
    alt: 'Bloody Mary character illustration',
    width: 800,
    height: 600
  },
  {
    id: 3,
    src: getAssetPath('/pictures/portfolio-content_spring2026/04_ART/XTRAordinary/suki.jpg'),
    title: 'Suki',
    caption: 'Suki - Digital character portrait with emotional depth and expressive features',
    alt: 'Suki character portrait',
    width: 700,
    height: 500
  },
  {
    id: 4,
    src: getAssetPath('/pictures/portfolio-content_spring2026/04_ART/XTRAordinary/evangelion.jpg'),
    title: 'Evangelion',
    caption: 'Evangelion - Digital fan art inspired by the iconic anime series with dynamic composition',
    alt: 'Evangelion fan art',
    width: 700,
    height: 500
  },
  {
    id: 5,
    src: getAssetPath('/pictures/portfolio-content_spring2026/04_ART/XTRAordinary/nineToFive-w1600.jpg'),
    title: 'Nine to Five',
    caption: 'Nine to Five - Digital illustration exploring themes of work and daily routine',
    alt: 'Nine to Five illustration',
    width: 800,
    height: 600
  },
  {
    id: 6,
    src: getAssetPath('/pictures/portfolio-content_spring2026/04_ART/XTRAordinary/whereIBelong.jpg'),
    title: 'Where I Belong',
    caption: 'Where I Belong - Digital artwork exploring themes of identity and belonging',
    alt: 'Where I Belong artwork',
    width: 700,
    height: 500
  },
  {
    id: 7,
    src: getAssetPath('/pictures/portfolio-content_spring2026/04_ART/XTRAordinary/youth-w1600.jpg'),
    title: 'Youth',
    caption: 'Youth - Digital illustration capturing the energy and vitality of young life',
    alt: 'Youth illustration',
    width: 800,
    height: 600
  },
  {
    id: 8,
    src: getAssetPath('/pictures/portfolio-content_spring2026/04_ART/XTRAordinary/haircut.jpg'),
    title: 'Haircut',
    caption: 'Haircut - Digital character illustration with intimate, personal themes',
    alt: 'Haircut character illustration',
    width: 600,
    height: 800
  },
  {
    id: 9,
    src: getAssetPath('/pictures/portfolio-content_spring2026/04_ART/XTRAordinary/143.jpg'),
    title: '143',
    caption: '143 - Digital artwork with minimalist approach and numerical symbolism',
    alt: '143 artwork',
    width: 600,
    height: 800
  }
];

export interface MotionVideo {
  id: number;
  thumbnail: string;
  title: string;
  description: string;
  youtubeUrl: string;
  duration: string;
  year: string;
}

/** Motion and animation pieces, hosted on YouTube. */
export const motionVideos: MotionVideo[] = [
  {
    id: 1,
    thumbnail: 'https://img.youtube.com/vi/ikV4OLQfhk8/hqdefault.jpg',
    title: 'OMORI Animatic',
    description: '2D hand animation',
    youtubeUrl: 'https://www.youtube.com/watch?v=ikV4OLQfhk8',
    duration: '3:45',
    year: '2023'
  },
  {
    id: 2,
    thumbnail: 'https://img.youtube.com/vi/X5NznpkhB5A/hqdefault.jpg',
    title: 'Exquisite Dead Guy',
    description: 'After Effects 2D animation',
    youtubeUrl: 'https://www.youtube.com/watch?v=X5NznpkhB5A',
    duration: '2:18',
    year: '2023'
  },
  {
    id: 3,
    thumbnail: 'https://img.youtube.com/vi/I_G7qQ-iT64/hqdefault.jpg',
    title: 'SUM',
    description: 'Video editing',
    youtubeUrl: 'https://www.youtube.com/watch?v=I_G7qQ-iT64',
    duration: '1:52',
    year: '2023'
  },
  {
    id: 4,
    thumbnail: 'https://img.youtube.com/vi/b6PvTSXQrJs/hqdefault.jpg',
    title: 'eye contact',
    description: 'Video editing',
    youtubeUrl: 'https://www.youtube.com/watch?v=b6PvTSXQrJs',
    duration: '2:34',
    year: '2023'
  },
  {
    id: 5,
    thumbnail: 'https://img.youtube.com/vi/ZIpOcMtCdfc/hqdefault.jpg',
    title: 'therefore you and me animatic',
    description: '2D hand animation',
    youtubeUrl:
      'https://www.youtube.com/watch?v=ZIpOcMtCdfc&t=64s&pp=ygUZdGhlcmVmb3JlIHlvdSBhbmQgbWUgdGJoaw%3D%3D',
    duration: '4:12',
    year: '2023'
  }
];
