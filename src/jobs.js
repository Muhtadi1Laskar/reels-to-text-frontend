export const TERMINAL = ['completed', 'failed'];
export const POLL_MS = 7000; // API docs recommend 5–10 seconds

const REEL_RE = /^https?:\/\/(www\.)?instagram\.com\/reels?\/[\w-]+/i;

export function validateReelUrl(value) {
  const url = value.trim();
  if (!url) return 'Paste an Instagram Reel link.';
  if (!REEL_RE.test(url)) return 'That doesn’t look like an Instagram Reel URL, e.g. https://www.instagram.com/reel/XXXXXXXX/';
  return '';
}

export function reelLabel(url) {
  const m = String(url).match(/instagram\.com\/(reels?)\/([\w-]+)/i);
  return m ? `instagram.com/${m[1]}/${m[2]}` : String(url);
}

export function formatDuration(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(s / 60);
  return m ? `${m}m ${s % 60}s` : `${s}s`;
}

export function formatDateTime(value) {
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? null : d.toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' });
}

// The client must retain job IDs, so keep the last few submissions in localStorage.
const KEY = 'rtt.recentJobs';
export function loadRecent() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    return [];
  }
}
export function saveRecent(job) {
  try {
    const list = [job, ...loadRecent().filter((j) => j.jobID !== job.jobID)].slice(0, 5);
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* storage unavailable — ignore */
  }
}
