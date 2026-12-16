export const TERMINAL = ['completed', 'failed'];
export const POLL_MS = 7000; // API docs recommend 5–10 seconds

export function validateVideoUrl(value) {
  const url = value.trim();
  if (!url) return 'Paste a video link.';
  try {
    const u = new URL(url);
    if (!['http:', 'https:'].includes(u.protocol) || !u.hostname.includes('.')) throw new Error();
  } catch {
    return 'That doesn’t look like a valid link. Paste the full URL, starting with https://';
  }
  return '';
}

// Short, readable form of a video URL, e.g. "instagram.com/reel/XXXX".
export function sourceLabel(url) {
  try {
    const u = new URL(url);
    const label = u.hostname.replace(/^www\./, '') + u.pathname.replace(/\/$/, '');
    return label.length > 46 ? label.slice(0, 45) + '…' : label;
  } catch {
    return String(url);
  }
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
    const list = [job, ...loadRecent().filter((j) => j.job_id !== job.job_id)].slice(0, 5);
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* storage unavailable — ignore */
  }
}

// Accept camelCase or snake_case job fields so the UI works with either response shape.
export function normalizeJob(d) {
  return {
    ...d,
    job_id: d.job_id ?? d.jobID,
    reel_url: d.reel_url ?? d.reelURL ?? d.reelUrl,
    error_message: d.error_message ?? d.errorMessage ?? null,
    created_at: d.created_at ?? d.createdAt,
    completed_at: d.completed_at ?? d.completedAt ?? null,
    github_run_id: d.github_run_id ?? d.githubRunID ?? d.githubWorkflowID,
  };
}
