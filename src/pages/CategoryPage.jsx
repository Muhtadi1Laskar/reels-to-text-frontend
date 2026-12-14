import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { CATEGORIES } from '../config';
import { categoryLabel } from '../utils';
import { useFetch } from '../hooks/useFetch';
import { RecommendationCard, VideoCard } from '../components/Cards';
import { EmptyState, ErrorState, FilterChips, Loading, PageHeading, SectionHeading } from '../components/ui';

export default function CategoryPage() {
  const category = (useParams().key || '').toLowerCase();
  const navigate = useNavigate();
  const valid = CATEGORIES.some((c) => c.key === category);
  const q = encodeURIComponent(category);
  const { data, error, loading, reload } = useFetch(
    valid ? [`/videos/all/filter?category=${q}`, `/recommendations/all/filter?category=${q}`] : []
  );

  if (!valid) return <Navigate to="/categories" replace />;
  if (loading) return <Loading />;
  if (error) return <ErrorState error={error} onRetry={reload} />;

  const videos = data[0].videos || [];
  const recs = data[1].recommendations || [];
  return (
    <>
      <PageHeading
        eyebrow="CATEGORY COLLECTION"
        title={categoryLabel(category)}
        subtitle="Videos and individual recommendations in this category."
      />
      <div className="toolbar">
        <FilterChips active={category} onSelect={(k) => navigate(`/category/${k}`)} />
      </div>
      <section className="detail-section" style={{ marginTop: 0 }}>
        <SectionHeading title="Videos" note={`${videos.length} videos`} />
        {videos.length ? (
          <div className="video-grid">{videos.map((v) => <VideoCard key={v.video_id} video={v} />)}</div>
        ) : (
          <EmptyState title="No videos in this category" description="Try another category or check back after processing more videos." />
        )}
      </section>
      <section className="detail-section">
        <SectionHeading title="Recommendations" note={`${recs.length} titles`} />
        {recs.length ? (
          <div className="recommendation-grid">{recs.map((r) => <RecommendationCard key={r.recommendation_id} rec={r} />)}</div>
        ) : (
          <EmptyState title="No recommendations yet" description="There are no saved titles in this category." />
        )}
      </section>
    </>
  );
}
