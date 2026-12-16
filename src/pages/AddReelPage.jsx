import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';
import { loadRecent, saveRecent, sourceLabel, validateVideoUrl } from '../jobs';
import { PageHeading, SectionHeading } from '../components/ui';

export default function AddReelPage() {
  const navigate = useNavigate();
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const recent = useMemo(loadRecent, []);

  async function submit(e) {
    e.preventDefault();
    const problem = validateVideoUrl(url);
    if (problem) return setError(problem);
    setError('');
    setBusy(true);
    try {
      const res = await api('/job/create', { method: 'POST', body: { reel_url: url.trim() } });
      const jobId = res?.jobID ?? res?.job_id; // JobResponse uses `jobID`
      if (!jobId) throw new Error('The server did not return a job ID.');
      saveRecent({ job_id: jobId, reel_url: url.trim() });
      navigate(`/job/${jobId}`);
    } catch (err) {
      setError(
        err instanceof TypeError
          ? 'Job submission failed: could not reach the server. Check your connection and try again.'
          : `Job submission failed: ${err.message}`
      );
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeading
        eyebrow="TRANSCRIBE A NEW VIDEO"
        title="Add a video"
        subtitle="Paste a link to a short video from Instagram, YouTube, Facebook or another site. We'll transcribe it and pull out the books, movies, comics, anime and manga it recommends."
      />
      <form className="job-form" onSubmit={submit} noValidate>
        <label htmlFor="reel-url">Video URL</label>
        <div className="job-input-row">
          <input
            id="reel-url"
            type="url"
            inputMode="url"
            autoComplete="off"
            placeholder="https://…"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            aria-invalid={!!error}
            aria-describedby="reel-error"
          />
          <button className="button primary" type="submit" disabled={busy}>
            {busy ? 'Submitting…' : 'Process video'}
          </button>
        </div>
        {error && <p className="job-error" id="reel-error" role="alert">{error}</p>}
        <p className="job-hint">
          Works best with short videos. Processing runs in the background and can take several minutes — you can leave the status page and come back to it later.
        </p>
      </form>
      {recent.length > 0 && (
        <section className="detail-section">
          <SectionHeading title="Recent submissions" />
          <div className="detail-side job-recent-list">
            {recent.map((j) => (
              <Link key={j.job_id} className="job-recent" to={`/job/${j.job_id}`}>
                <span>{sourceLabel(j.reel_url)}</span>
                <span>Track ↗</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
