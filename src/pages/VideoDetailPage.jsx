import { Link, useParams } from "react-router-dom";
import { categoryLabel, formatDate, safeUrl } from "../utils";
import { useFetch } from "../hooks/useFetch";
import { RecommendationCard } from "../components/Cards";
import VideoPlayer from "../components/VideoPlayer";
import DeleteVideo from "../components/DeleteVideo";
import {
  EmptyState,
  ErrorState,
  Loading,
  SectionHeading,
  Stat,
} from "../components/ui";
import KeyTakeaway from "../components/KeyTakeaway";

export default function VideoDetailPage() {
  const { id } = useParams();
  const { data, error, loading, reload } = useFetch(
    `/videos/${encodeURIComponent(id)}`,
  );
  if (loading) return <Loading />;
  const video = data?.video;
  if (error || !video) {
    return (
      <ErrorState
        error={
          error ||
          new Error(data?.message || "Video details were not returned.")
        }
        onRetry={reload}
      />
    );
  }
  const recs = video.recommendations || [];
  const label = categoryLabel(video.video_category);
  const url = safeUrl(video.video_url);
  return (
    <>
      <Link className="detail-back" to="/videos">
        ← Back to all videos
      </Link>
      <div className="video-detail-layout">
        <div>
          <VideoPlayer
            embedUrl={video.embedded_url}
            thumbnail={video.video_thumbnail_url || video.thumbnail_url}
            title={video.video_title}
            sourceUrl={url}
          />
          <h1 className="detail-title">
            {video.video_title || "Untitled video"}
          </h1>
          <div className="detail-subtitle">
            {label} · Added {formatDate(video.video_created_at)}
          </div>
          <KeyTakeaway text={video.key_takeaway} /> {/* ← new */}
        </div>
        <aside className="detail-side">
          <h3>Video information</h3>
          <Stat label="Category" value={label} />
          <Stat label="Created" value={formatDate(video.video_created_at)} />
          <Stat label="Account ID" value={video.account_id || "Not provided"} />
          <Stat label="Recommendations" value={recs.length} />
          {url && (
            <a
              className="button primary"
              style={{ display: "block", textAlign: "center", marginTop: 17 }}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Watch original video ↗
            </a>
          )}
          <DeleteVideo videoId={video.video_id || id} />
        </aside>
      </div>
      <section className="detail-section">
        <SectionHeading
          title="Extracted recommendations"
          note={`${recs.length} titles`}
        />
        {recs.length ? (
          <div className="recommendation-grid">
            {recs.map((r) => (
              <RecommendationCard key={r.recommendation_id} rec={r} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No recommendations found"
            description="This video does not have any saved recommendations."
          />
        )}
      </section>
    </>
  );
}
