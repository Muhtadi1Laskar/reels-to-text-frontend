import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useJob } from "../hooks/useJob";
import {
  POLL_MS,
  TERMINAL,
  formatDateTime,
  formatDuration,
  sourceLabel,
} from "../jobs";
import { safeUrl } from "../utils";
import { ErrorState, Loading, Stat } from "../components/ui";

const META = {
  pending: [
    "Waiting in the queue",
    "The job was created and is waiting for the workflow to start.",
  ],
  processing: [
    "Processing your video",
    "Downloading, transcribing and extracting recommendations. This can take several minutes.",
  ],
  completed: [
    "All done",
    "The recommendations from this video are saved to your library.",
  ],
  failed: [
    "Processing failed",
    "Something went wrong while processing this video.",
  ],
};
const ICON = { completed: "✓", failed: "✕" };

function useNow(active) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (!active) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [active]);
  return now;
}

export default function JobPage() {
  const { id } = useParams();
  const { job, error, loading, checkNow } = useJob(id);
  const status = job?.status;
  const running = !!job && !TERMINAL.includes(status);
  const now = useNow(running);

  if (loading && !job) return <Loading />;
  if (!job)
    return (
      <ErrorState
        error={error || new Error("Job not found.")}
        onRetry={checkNow}
      />
    );

  const [title, sub] = META[status] || META.processing;
  const idx = { pending: 0, processing: 1 }[status] ?? 2;
  const steps = [
    "Queued",
    "Processing",
    status === "failed" ? "Failed" : "Completed",
  ];
  const stepState = (i) =>
    status === "completed"
      ? "done"
      : i < idx
        ? "done"
        : i === idx
          ? status === "failed"
            ? "failed"
            : "active"
          : "todo";

  const start = Date.parse(job.created_at);
  const end = job.completed_at ? Date.parse(job.completed_at) : now;
  const duration =
    Number.isNaN(start) || Number.isNaN(end)
      ? null
      : formatDuration(end - start);
  const reel = safeUrl(job.reel_url);

  return (
    <>
      <Link className="detail-back" to="/add">
        ← Add another video
      </Link>
      <div className="video-detail-layout">
        <div className="job-card">
          <div className="job-head">
            <div className={`job-icon ${status}`} aria-hidden="true">
              {ICON[status]}
            </div>
            <div>
              <h1 className="job-title">{title}</h1>
              <p className="job-sub">{sub}</p>
            </div>
          </div>

          <ol className="job-steps" aria-label="Job progress">
            {steps.map((label, i) => (
              <li key={label} className={stepState(i)}>
                {label}
              </li>
            ))}
          </ol>
          {running && (
            <p className="job-hint">
              Checking for updates every {POLL_MS / 1000} seconds.
            </p>
          )}

          {running && error && (
            <div className="job-warn" role="status">
              Couldn't check the latest status ({error.message}). Your job is
              not affected — we'll keep trying.{" "}
              <button className="job-link" onClick={checkNow}>
                Check now
              </button>
            </div>
          )}
          {status === "failed" && (
            <div className="job-fail" role="alert">
              {job.error_message || "No error message was provided."}
            </div>
          )}
          <div className="job-actions">
            {status === "completed" && (
              <Link className="button primary" to="/videos">
                View your library ↗
              </Link>
            )}
            {TERMINAL.includes(status) && (
              <Link className="button" to="/add">
                Process another video
              </Link>
            )}
          </div>
        </div>

        <aside className="detail-side job-side">
          <h3>Job details</h3>
          <Stat label="Status" value={status} />
          <Stat
            label="Source"
            value={
              reel ? (
                <a href={reel} target="_blank" rel="noopener noreferrer">
                  {sourceLabel(reel)} ↗
                </a>
              ) : (
                job.reel_url
              )
            }
          />
          <Stat label="Started" value={formatDateTime(job.created_at)} />
          <Stat
            label={job.completed_at ? "Took" : "Elapsed"}
            value={duration}
          />
          <Stat label="Job ID" value={job.jobID} />
          <Stat label="GitHub run" value={job.githubWorkflowID} />
        </aside>
      </div>
    </>
  );
}
