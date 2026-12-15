import { useNavigate } from "react-router-dom";
import { categoryLabel } from "../utils";
import { Cover } from "./ui";

// Keeps the original <article role="link"> markup (and styling) but navigates via the router.
function useCardLink(to) {
  const navigate = useNavigate();
  return {
    role: "link",
    tabIndex: 0,
    onClick: () => navigate(to),
    onKeyDown: (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        navigate(to);
      }
    },
  };
}

export function VideoCard({ video }) {
  const label = categoryLabel(video.video_category);
  const link = useCardLink(`/video/${encodeURIComponent(video.video_id)}`);
  return (
    <article className="video-card" {...link}>
      <div className="thumb-wrap">
        <Cover
          url={video.thumbnail_url}
          alt={video.video_title || "Video thumbnail"}
          placeholder={label.slice(0, 1)}
        />
        <span className="category-pill">{label}</span>
        <span className="play-mark">▶</span>
      </div>
      <div className="card-body">
        <h3 className="card-title">{video.video_title || "Untitled video"}</h3>
        <div className="card-meta">
          <span>Open video details</span>
          <span className="arrow">↗</span>
        </div>
      </div>
    </article>
  );
}

export function RecommendationCard({ rec }) {
  const label = categoryLabel(rec.category);
  const link = useCardLink(
    `/recommendation/${encodeURIComponent(rec.recommendation_id)}`,
  );
  // The list endpoint returns `creator`; the video-detail endpoint returns `recommendation_creator`.
  const creator =
    rec.creator || rec.recommendation_creator || "Creator not provided";
  return (
    <article className="recommendation-card" {...link}>
      <div className="rec-cover">
        <Cover
          url={rec.thumbnail}
          alt={rec.title || "Recommendation cover"}
          placeholder={label.slice(0, 1)}
        />
      </div>
      <div className="rec-content">
        <h3>{rec.title || "Untitled recommendation"}</h3>
        <div className="rec-creator">{creator}</div>
        <div className="rec-bottom">
          <span>{label}</span>
          <span>View details ↗</span>
        </div>
      </div>
    </article>
  );
}

export function CategoryCard({ category }) {
  const link = useCardLink(`/category/${category.key}`);
  return (
    <article className="category-card" {...link}>
      <div className="category-art">{category.icon}</div>
      <div>
        <h3>{category.label}</h3>
        <p>{category.description}</p>
      </div>
    </article>
  );
}
