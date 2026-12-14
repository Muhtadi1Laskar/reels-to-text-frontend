import { Link } from 'react-router-dom';
import { useFetch } from '../hooks/useFetch';
import { VideoCard } from '../components/Cards';
import { EmptyState, ErrorState, Loading, PageHeading, SectionHeading } from '../components/ui';

export default function VideosPage() {
  const { data, error, loading, reload } = useFetch('/videos/all');
  if (loading) return <Loading />;
  if (error) return <ErrorState error={error} onRetry={reload} />;
  const videos = data.videos || [];
  return (
    <>
      <PageHeading
        eyebrow="YOUR VIDEO LIBRARY"
        title="All videos"
        subtitle="Every source video you've processed, collected in one place."
        count={videos.length}
        unit="videos"
      />
      <section className="hero-panel">
        <div className="eyebrow">A LIBRARY THAT GROWS WITH YOU</div>
        <h2 className="hero-title">Good recommendations deserve a place to live.</h2>
        <p className="hero-copy">Browse the videos behind your saved books, movies, comics, anime and manga recommendations.</p>
        <div className="hero-actions">
          <Link className="button primary" to="/categories">Explore categories ↗</Link>
          <Link className="button ghost" to="/recommendations">Browse recommendations</Link>
          <Link className="button ghost" to="/add">Add a reel</Link>
        </div>
      </section>
      <SectionHeading title="Recently added videos" note={`${videos.length} in your library`} />
      {videos.length ? (
        <div className="video-grid">{videos.map((v) => <VideoCard key={v.video_id} video={v} />)}</div>
      ) : (
        <EmptyState title="No videos here yet" description="Your processed videos will appear here." />
      )}
    </>
  );
}
