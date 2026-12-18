// Include /api/v1, no trailing slash. Override with VITE_API_BASE in .env.
export const API_BASE =
  import.meta.env.VITE_API_BASE || 'https://reels-to-text-backend-7x8n.onrender.com/api/v1';

// HTTP method for DELETE /videos/delete/{videoID}. Change here if your route uses another verb.
export const DELETE_VIDEO_METHOD = 'DELETE';

export const CATEGORIES = [
  { key: 'book', label: 'Books', icon: '▤', description: 'Stories, ideas & non-fiction' },
  { key: 'movie', label: 'Movies', icon: '▻', description: 'Films worth adding to your watchlist' },
  { key: 'comic', label: 'Comics', icon: '▧', description: 'Graphic stories & collected editions' },
  { key: 'anime', label: 'Anime', icon: '✳', description: 'Animated series & films' },
  { key: 'manga', label: 'Manga', icon: '▥', description: 'Japanese comics & illustrated stories' },
];

export const NAV = [
  { key: 'videos', icon: '▦', label: 'All videos', short: 'Videos' },
  { key: 'recommendations', icon: '✳', label: 'Recommendations', short: 'Discover' },
  { key: 'categories', icon: '◫', label: 'Categories', short: 'Categories' },
  { key: 'add', icon: '＋', label: 'Add video', short: 'Add' },
];
