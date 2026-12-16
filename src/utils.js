import { CATEGORIES } from './config';

const titleCase = (v = '') => String(v).replace(/\b\w/g, (c) => c.toUpperCase());

export const categoryLabel = (value = '') =>
  CATEGORIES.find((c) => c.key === String(value).toLowerCase())?.label ||
  titleCase(value || 'Uncategorized');

export function safeUrl(value) {
  try {
    const u = new URL(value);
    return ['http:', 'https:'].includes(u.protocol) ? u.href : '';
  } catch {
    return '';
  }
}

export function formatDate(value) {
  if (!value) return 'Not provided';
  const d = new Date(value);
  return Number.isNaN(d.getTime())
    ? value
    : d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}

// CSS colour for a category (used as the --c custom property on cards and pages).
export const catColor = (key) =>
  CATEGORIES.some((c) => c.key === String(key).toLowerCase()) ? `var(--c-${String(key).toLowerCase()})` : 'var(--accent)';
