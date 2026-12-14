import { useNavigate } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { RecommendationCard } from '../components/Cards';
import { EmptyState, ErrorState, FilterChips, Loading, PageHeading } from '../components/ui';

export default function RecommendationsPage() {
  const navigate = useNavigate();
  const { data, error, loading, reload } = useFetch('/recommendations/all');
  if (loading) return <Loading />;
  if (error) return <ErrorState error={error} onRetry={reload} />;
  const recs = data.recommendations || [];
  return (
    <>
      <PageHeading
        eyebrow="THE DISCOVERY SHELF"
        title="Recommendations"
        subtitle="Explore individual titles extracted from the videos you've saved."
        count={recs.length}
        unit="saved"
      />
      <div className="toolbar">
        <FilterChips showAll allActive onSelect={(k) => navigate(k === 'all' ? '/recommendations' : `/category/${k}`)} />
        <span className="result-note">Select a title to see its metadata and source video.</span>
      </div>
      {recs.length ? (
        <div className="recommendation-grid">{recs.map((r) => <RecommendationCard key={r.recommendation_id} rec={r} />)}</div>
      ) : (
        <EmptyState title="Nothing to discover yet" description="Recommendations will appear here after your videos have been processed." />
      )}
    </>
  );
}
