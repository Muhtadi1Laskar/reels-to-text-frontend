import { Link, useParams } from 'react-router-dom';
import { categoryLabel, formatDate, safeUrl } from '../utils';
import { useFetch } from '../hooks/useFetch';
import { Cover, ErrorState, Loading, SectionHeading, Stat } from '../components/ui';

export default function RecommendationDetailPage() {
  const { id } = useParams();
  const { data, error, loading, reload } = useFetch(`/recommendations/${encodeURIComponent(id)}`);
  if (loading) return <Loading />;
  const rec = data?.recommendation;
  if (error || !rec) {
    return <ErrorState error={error || new Error(data?.message || 'Recommendation details were not returned.')} onRetry={reload} />;
  }

  const label = categoryLabel(rec.category);
  const authors = Array.isArray(rec.authors) && rec.authors.length ? rec.authors.join(', ') : rec.creator || 'Not provided';
  const genres = Array.isArray(rec.categories) ? rec.categories : [];
  const length = rec.page_count == null ? null : `${rec.page_count}${String(rec.category).toLowerCase() === 'movie' ? ' min' : ' pages'}`;
  const infoUrl = safeUrl(rec.info_url);
  const videoUrl = safeUrl(rec.video_url);

  return (
    <>
      <Link className="detail-back" to="/recommendations">← Back to recommendations</Link>
      <div className="recommendation-detail">
        <div>
          <Cover url={rec.thumbnail} alt={rec.title || 'Cover art'} className="detail-poster" placeholderClass="poster-placeholder" placeholder={label.slice(0, 1)} />
        </div>
        <div className="detail-info">
          <div className="eyebrow">{label}{rec.provider ? ` · ${rec.provider}` : ''}</div>
          <h1>{rec.title || 'Untitled recommendation'}</h1>
          <div className="detail-byline">{authors}</div>
          {genres.length > 0 && (
            <div className="metadata-tags">{genres.map((g) => <span key={g} className="metadata-tag">{g}</span>)}</div>
          )}
          <p className="detail-description">{rec.description || 'No description is available for this recommendation.'}</p>
          <div className="detail-actions">
            {infoUrl && <a className="button primary" href={infoUrl} target="_blank" rel="noopener noreferrer">More information ↗</a>}
            {videoUrl && <a className="button" href={videoUrl} target="_blank" rel="noopener noreferrer">Original video ↗</a>}
          </div>
        </div>
      </div>
      <section className="detail-section">
        <SectionHeading title="Metadata" />
        <div className="detail-side">
          <Stat label="Creator / director" value={authors} />
          <Stat label="Provider" value={rec.provider} />
          <Stat label="Release / published date" value={formatDate(rec.published_date)} />
          <Stat label="Duration / page count" value={length} />
          <Stat label="Category" value={label} />
          <Stat label="Genres" value={genres.length ? genres.join(', ') : null} />
          <Stat label="Information URL" value={rec.info_url || null} />
        </div>
      </section>
      {(rec.video_title || rec.video_url || rec.video_thumbnail_url) && (
        <section className="detail-section">
          <SectionHeading title="Found in this video" />
          <div className="source-video">
            <Cover url={rec.video_thumbnail_url} alt={rec.video_title || 'Source video'} placeholder="▶" placeholderStyle={{ width: 75, height: 48, borderRadius: 7 }} />
            <div>
              <strong>{rec.video_title || 'Source video'}</strong>
              <span>Original recommendation source</span>
            </div>
            {videoUrl && <a href={videoUrl} target="_blank" rel="noopener noreferrer">Watch ↗</a>}
          </div>
        </section>
      )}
    </>
  );
}
