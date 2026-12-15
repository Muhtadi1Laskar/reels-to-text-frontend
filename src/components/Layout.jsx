import { Fragment, forwardRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CATEGORIES, NAV } from '../config';
import { useConnection } from '../connection';
import { categoryLabel } from '../utils';

function useActive() {
  const [, name, arg] = useLocation().pathname.split('/');
  const section = { video: 'videos', recommendation: 'recommendations', job: 'add' }[name] ?? name ?? '';
  return { section: section || 'videos', category: name === 'category' ? arg : null };
}

function crumbsFor(pathname) {
  const [, name, arg] = pathname.split('/');
  switch (name) {
    case 'recommendations': return ['Library', 'Recommendations'];
    case 'categories': return ['Library', 'Categories'];
    case 'category': return ['Library', 'Categories', categoryLabel(arg)];
    case 'video': return ['Library', 'Videos', 'Video details'];
    case 'recommendation': return ['Library', 'Recommendations', 'Details'];
    case 'add': return ['Library', 'Add video'];
    case 'job': return ['Library', 'Add video', 'Job status'];
    default: return ['Library', 'All videos'];
  }
}

export const Sidebar = forwardRef(function Sidebar({ open }, ref) {
  const { online } = useConnection();
  const { section, category } = useActive();
  const dot = online === null ? '' : online ? ' online' : ' offline';
  const text = online === null ? 'Checking API connection' : online ? 'API connected' : 'API unavailable';
  return (
    <aside className={`sidebar${open ? ' open' : ''}`} id="sidebar" ref={ref}>
      <Link className="brand" to="/videos" aria-label="Reels to Text home">
        <span className="brand-mark"><span /><span /><span /></span>
        <span>reels<span className="brand-light">to</span>text</span>
      </Link>
      <div className="nav-label">LIBRARY</div>
      <nav className="side-nav">
        {NAV.map((n) => (
          <Link key={n.key} to={`/${n.key}`} className={section === n.key ? 'active' : undefined}>
            <span className="nav-icon">{n.icon}</span> {n.label}
          </Link>
        ))}
      </nav>
      <div className="nav-label category-label">EXPLORE</div>
      <nav className="side-nav category-nav">
        {CATEGORIES.map((c) => (
          <Link key={c.key} to={`/category/${c.key}`} className={category === c.key ? 'active' : undefined}>
            <span className={`category-dot dot-${c.key}`} /> {c.label}
          </Link>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="connection-indicator">
          <span className={`pulse-dot${dot}`} />
          <span id="connection-label">{text}</span>
        </div>
        <span className="version-label">PERSONAL DISCOVERY LIBRARY · V1</span>
      </div>
    </aside>
  );
});

export function Topbar({ onMenu }) {
  const { pathname } = useLocation();
  const { online } = useConnection();
  const crumbs = crumbsFor(pathname);
  return (
    <header className="topbar">
      <button className="mobile-menu icon-button" id="menu-button" aria-label="Open navigation" onClick={onMenu}>☰</button>
      <div className="breadcrumbs">
        {crumbs.map((c, i) => (
          <Fragment key={i}>
            {i > 0 && <span className="crumb-sep">/</span>}
            {i === crumbs.length - 1 ? <strong>{c}</strong> : <span>{c}</span>}
          </Fragment>
        ))}
      </div>
      <div className="topbar-actions">
        <span className={`api-status${online ? ' online' : ''}`}>
          <i /> {online === null ? 'Connecting' : online ? 'Connected' : 'Offline'}
        </span>
        <button className="avatar" title="Local library">RT</button>
      </div>
    </header>
  );
}

export function MobileNav() {
  const { section } = useActive();
  return (
    <nav className="mobile-nav" aria-label="Main navigation">
      {NAV.map((n) => (
        <Link key={n.key} to={`/${n.key}`} className={section === n.key ? 'active' : undefined}>
          <span>{n.icon}</span><small>{n.short}</small>
        </Link>
      ))}
    </nav>
  );
}
