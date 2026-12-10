export type MediaType = 'video' | 'article' | 'social';

export type MediaItem = {
  id: string;
  type: MediaType;
  title: string;
  source: string;
  url: string;
  date?: string;
  embedUrl?: string;
  thumbnail?: string;
};

export const mediaItems: MediaItem[] = [
  {
    id: 'yt-0',
    type: 'video',
    title: 'Reportage : Les rencontres du travail social, 3e édition',
    source: 'YouTube',
    url: 'https://www.youtube.com/watch?v=jeYB0MTVv0c',
    embedUrl: 'https://www.youtube.com/embed/jeYB0MTVv0c'
  },
  {
    id: 'yt-1',
    type: 'video',
    title: 'Interview sur YouTube',
    source: 'YouTube',
    url: 'https://www.youtube.com/watch?v=hKQ5mysW728',
    embedUrl: 'https://www.youtube.com/embed/hKQ5mysW728',
    date: '2024'
  },
  {
    id: 'fb-1',
    type: 'video',
    title: 'Couverture Coupe du Trône',
    source: 'Facebook',
    url: 'https://www.facebook.com/watch/?v=1152380112905209',
    embedUrl: 'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Fwatch%2F%3Fv%3D1152380112905209&show_text=false&width=560',
    date: '2024'
  },
  {
    id: 'fb-2',
    type: 'video',
    title: 'Interview Spéciale',
    source: 'Facebook',
    url: 'https://www.facebook.com/watch/?v=1214658707344992',
    embedUrl: 'https://www.facebook.com/plugins/video.php?href=https%3A%2F%2Fwww.facebook.com%2Fwatch%2F%3Fv%3D1214658707344992&show_text=false&width=560',
    date: '2024'
  },
  {
    id: 'insta-1',
    type: 'social',
    title: 'Reel Instagram',
    source: 'Instagram',
    url: 'https://www.instagram.com/reel/DGRHj_wOrk2/',
    date: '2024'
  },
  {
    id: 'frme-1',
    type: 'article',
    title: 'Actualités FRME (1592)',
    source: 'FRME Blog',
    url: 'https://frmechecs.ma/blog/archives/1592',
    date: '2024'
  },
  {
    id: 'frme-2',
    type: 'article',
    title: 'Actualités FRME (1353)',
    source: 'FRME Blog',
    url: 'https://frmechecs.ma/blog/archives/1353',
    date: '2023'
  },
  {
    id: 'tiktok-1',
    type: 'social',
    title: 'Vidéo TikTok FRME',
    source: 'TikTok',
    url: 'https://www.tiktok.com/@frmechecs/video/7534827531640393016',
    embedUrl: 'https://www.tiktok.com/embed/v2/7534827531640393016',
    date: '2024'
  },
  {
    id: 'sawtkom-1',
    type: 'article',
    title: 'Article Sawtkom',
    source: 'Sawtkom.ma',
    url: 'https://sawtkom.ma/73460.html',
    date: '2024'
  },
  {
    id: 'frme-3',
    type: 'article',
    title: 'Actualités FRME (5070)',
    source: 'FRME Blog',
    url: 'https://frmechecs.ma/blog/archives/5070',
    date: '2024'
  }
];


// Shown on the home page; the rest appear on the dedicated media page.
export const featuredMediaIds = ['yt-0', 'yt-1', 'fb-1', 'fb-2'];
