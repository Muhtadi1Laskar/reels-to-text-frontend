import { Link, useParams } from 'react-router-dom';
import { categoryLabel, formatDate, safeUrl } from '../utils';
import { useFetch } from '../hooks/useFetch';
import { RecommendationCard } from '../components/Cards';
import { Cover, EmptyState, ErrorState, Loading, SectionHeading, Stat } from '../components/ui';

export default function VideoDetailPage() {
  const { id } = useParams();
  const { data, error, loading, reload } = useFetch(`/videos/${encodeURIComponent(id)}`);
  if (loading) return <Loading />;
  const video = data?.video;
  if (error || !video) {
    return <ErrorState error={error || new Error(data?.message || 'Video details were not returned.')} onRetry={reload} />;
  }
  const recs = video.recommendations || [];
  const label = categoryLabel(video.video_category);
  const url = safeUrl(video.video_url);
  return (
    <>
      <Link className="detail-back" to="/videos">← Back to all videos</Link>
      <div className="video-detail-layout">
        <div>
          <div className="video-player-thumb">
            <Cover url={video.video_thumbnail_url || video.thumbnail_url} alt={video.video_title || 'Video thumbnail'} placeholder="VIDEO" />
            {url && (
              <a className="play-overlay" href={url} target="_blank" rel="noopener noreferrer" aria-label="Open source video">
                <span>▶</span>
              </a>
            )}
          </div>
          <h1 className="detail-title">{video.video_title || 'Untitled video'}</h1>
          <div className="detail-subtitle">{label} · Added {formatDate(video.video_created_at)}</div>
        </div>
        <aside className="detail-side">
          <h3>Video information</h3>
          <Stat label="Category" value={label} />
          <Stat label="Created" value={formatDate(video.video_created_at)} />
          <Stat label="Account ID" value={video.account_id || 'Not provided'} />
          <Stat label="Recommendations" value={recs.length} />
          {url && (
            <a className="button primary" style={{ display: 'block', textAlign: 'center', marginTop: 17 }} href={url} target="_blank" rel="noopener noreferrer">
              Watch original video ↗
            </a>
          )}
        </aside>
      </div>
      <section className="detail-section">
        <SectionHeading title="Extracted recommendations" note={`${recs.length} titles`} />
        {recs.length ? (
          <div className="recommendation-grid">{recs.map((r) => <RecommendationCard key={r.recommendation_id} rec={r} />)}</div>
        ) : (
          <EmptyState title="No recommendations found" description="This video does not have any saved recommendations." />
        )}
      </section>
    </>
  );
}
