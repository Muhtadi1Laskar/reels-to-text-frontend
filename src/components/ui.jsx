import { useEffect, useState } from 'react';
import { API_BASE, CATEGORIES } from '../config';
import { catColor, safeUrl } from '../utils';

export const Loading = () => (
  <div className="loading-state">
    <div className="loader" />
    <p>Loading your library…</p>
  </div>
);

export const EmptyState = ({ title, description }) => (
  <div className="empty-state">
    <div className="empty-icon">✳</div>
    <h3>{title}</h3>
    <p>{description}</p>
  </div>
);

export const ErrorState = ({ error, onRetry }) => (
  <div className="error-state">
    <h3>Couldn't load this page</h3>
    <p>{error?.message || String(error)}</p>
    <button className="button" onClick={onRetry}>Try again</button>
    <p style={{ marginTop: 13 }}>
      Check that your Go API is running at <code>{API_BASE}</code> and allows browser requests (CORS).
    </p>
  </div>
);

export const Stat = ({ label, value }) => (
  <div className="stat-row">
    <span>{label}</span>
    <span>{value ?? 'Not provided'}</span>
  </div>
);

export const PageHeading = ({ eyebrow, title, subtitle, count, unit }) => (
  <div className="page-heading">
    <div>
      <div className="eyebrow">{eyebrow}</div>
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </div>
    {count != null && (
      <div className="heading-count"><strong>{count}</strong> {unit}</div>
    )}
  </div>
);

export const SectionHeading = ({ title, note }) => (
  <div className="section-heading">
    <h2>{title}</h2>
    {note && <span className="result-note">{note}</span>}
  </div>
);

export function FilterChips({ active, onSelect, showAll = false, allActive = false }) {
  return (
    <div className="filter-row">
      {CATEGORIES.map((c) => (
        <button key={c.key} className={`filter-chip${c.key === active ? ' active' : ''}`} style={{ '--c': catColor(c.key) }} onClick={() => onSelect(c.key)}>
          {c.label}
        </button>
      ))}
      {showAll && (
        <button className={`filter-chip${allActive ? ' active' : ''}`} onClick={() => onSelect('all')}>All</button>
      )}
    </div>
  );
}

// Image with a placeholder fallback when the URL is missing or fails to load.
export function Cover({ url, alt, className, placeholder, placeholderClass = 'thumb-placeholder', placeholderStyle }) {
  const src = safeUrl(url);
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);
  if (src && !failed) {
    return <img className={className} src={src} alt={alt} loading="lazy" referrerPolicy="no-referrer" onError={() => setFailed(true)} />;
  }
  return <div className={placeholderClass} style={placeholderStyle}>{placeholder}</div>;
}
