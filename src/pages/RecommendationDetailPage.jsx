import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { catColor, categoryLabel, formatDate, safeUrl } from '../utils';
import { useFetch } from '../hooks/useFetch';
import { RecommendationCard } from '../components/Cards';
import { Cover, ErrorState, Loading, SectionHeading, Stat } from '../components/ui';

function Description({ text }) {
  const [open, setOpen] = useState(false);
  const long = text.length > 480;
  return (
    <>
      <p className={`rd-desc${long && !open ? ' clamped' : ''}`}>{text}</p>
      {long && <button className="rd-more-btn" onClick={() => setOpen(!open)}>{open ? 'Show less' : 'Read more'}</button>}
    </>
  );
}

// Other recommendations extracted from the same video.
function MoreFromVideo({ videoId, currentId }) {
  const { data } = useFetch(`/videos/${encodeURIComponent(videoId)}`);
  const others = (data?.video?.recommendations || []).filter((r) => r.recommendation_id !== currentId);
  if (!others.length) return null;
  return (
    <section className="rd-more">
      <SectionHeading title="Also recommended in this video" note={`${others.length} more`} />
      <div className="rd-row">{others.map((r) => <RecommendationCard key={r.recommendation_id} rec={r} />)}</div>
    </section>
  );
}

export default function RecommendationDetailPage() {
  const { id } = useParams();
  const { data, error, loading, reload } = useFetch(`/recommendations/${encodeURIComponent(id)}`);
  if (loading) return <Loading />;
  const rec = data?.recommendation;
  if (error || !rec) {
    return <ErrorState error={error || new Error(data?.message || 'Recommendation details were not returned.')} onRetry={reload} />;
  }

  const label = categoryLabel(rec.category);
  const isMovie = String(rec.category).toLowerCase() === 'movie';
  const by = Array.isArray(rec.authors) && rec.authors.length ? rec.authors.join(', ') : rec.creator;
  const genres = Array.isArray(rec.categories) ? rec.categories : [];
  const year = rec.published_date ? new Date(rec.published_date).getFullYear() : null;
  const length = rec.page_count == null ? null : `${rec.page_count}${isMovie ? ' min' : ' pages'}`;
  const thumb = safeUrl(rec.thumbnail);
  const infoUrl = safeUrl(rec.info_url);
  const videoUrl = safeUrl(rec.video_url);
  const facts = [year && !Number.isNaN(year) ? ['Year', year] : null, length ? [isMovie ? 'Runtime' : 'Length', length] : null].filter(Boolean);
  const rows = [
    ['Creator', by],
    ['Category', label],
    ['Source', rec.provider],
    ['Published', rec.published_date ? formatDate(rec.published_date) : null],
    [isMovie ? 'Runtime' : 'Length', length],
    ['Genres', genres.length ? genres.join(', ') : null],
    ['Link', infoUrl ? <a href={infoUrl} target="_blank" rel="noopener noreferrer">{new URL(infoUrl).hostname.replace(/^www\./, '')} ↗</a> : null],
  ].filter((r) => r[1]);

  return (
    <div className="rd" style={{ '--c': catColor(rec.category) }}>
      <div className={`rd-backdrop${thumb ? '' : ' none'}`} aria-hidden="true">
        {thumb && <img src={thumb} alt="" referrerPolicy="no-referrer" />}
      </div>
      <Link className="detail-back" to="/recommendations">← Back to recommendations</Link>

      <section className="rd-hero">
        <div className="rd-poster">
          <Cover url={rec.thumbnail} alt={rec.title || 'Cover art'} placeholderClass="thumb-placeholder rd-poster-ph" placeholder={label.slice(0, 1)} />
        </div>
        <div className="rd-info">
          <div className="rd-kicker">
            <span className="rd-cat">{label}</span>
            {rec.provider && <span>via {rec.provider}</span>}
          </div>
          <h1 className="rd-title">{rec.title || 'Untitled recommendation'}</h1>
          {by && <p className="rd-by"><em>by</em> {by}</p>}
          {facts.length > 0 && (
            <ul className="rd-facts">{facts.map(([k, v]) => <li key={k}>{k}<b>{v}</b></li>)}</ul>
          )}
          {genres.length > 0 && <div className="rd-tags">{genres.slice(0, 6).map((g) => <span key={g} className="rd-tag">{g}</span>)}</div>}
          <div className="rd-actions">
            {infoUrl && <a className="button primary" href={infoUrl} target="_blank" rel="noopener noreferrer">More information ↗</a>}
            {videoUrl && <a className="button" href={videoUrl} target="_blank" rel="noopener noreferrer">Watch original video ↗</a>}
          </div>
        </div>
      </section>

      <div className="rd-body">
        <section>
          <SectionHeading title="About" />
          {rec.description ? <Description text={rec.description} /> : <p className="rd-desc">No description is available for this recommendation yet.</p>}
        </section>
        {rows.length > 0 && (
          <aside className="detail-side">
            <h3>Details</h3>
            {rows.map(([k, v]) => <Stat key={k} label={k} value={v} />)}
          </aside>
        )}
      </div>

      {rec.video_id && (
        <Link className="rd-source" to={`/video/${encodeURIComponent(rec.video_id)}`}>
          <div className="rd-source-thumb"><Cover url={rec.video_thumbnail_url} alt="" placeholder="▶" /></div>
          <div>
            <small>Found in this video</small>
            <strong>{rec.video_title || 'Source video'}</strong>
          </div>
          <span className="go">Open video →</span>
        </Link>
      )}
      {rec.video_id && <MoreFromVideo videoId={rec.video_id} currentId={rec.recommendation_id} />}
    </div>
  );
}
