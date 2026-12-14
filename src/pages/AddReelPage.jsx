import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';
import { loadRecent, reelLabel, saveRecent, validateReelUrl } from '../jobs';
import { PageHeading, SectionHeading } from '../components/ui';

export default function AddReelPage() {
  const navigate = useNavigate();
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const recent = useMemo(loadRecent, []);

  async function submit(e) {
    e.preventDefault();
    // const problem = validateReelUrl(url);
    // if (problem) return setError(problem);
    setError('');
    setBusy(true);
    try {
      const res = await api('/job/create', { method: 'POST', body: { url: url.trim() } });
      if (!res?.jobID) throw new Error('The server did not return a job ID.');
      saveRecent({ jobID: res.jobID, reel_url: url.trim() });
      navigate(`/job/${res.jobID}`);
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
        eyebrow="PROCESS A NEW Link"
        title="Add a reel"
        subtitle="Paste a video link. We'll transcribe it and pull out the books, movies, comics, anime and manga it recommends."
      />
      <form className="job-form" onSubmit={submit} noValidate>
        <label htmlFor="reel-url">Instagram Reel URL</label>
        <div className="job-input-row">
          <input
            id="reel-url"
            type="url"
            inputMode="url"
            autoComplete="off"
            placeholder="e.g. https://www.instagram.com/reel/…"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            aria-invalid={!!error}
            aria-describedby="reel-error"
          />
          <button className="button primary" type="submit" disabled={busy}>
            {busy ? 'Submitting…' : 'Process reel'}
          </button>
        </div>
        {error && <p className="job-error" id="reel-error" role="alert">{error}</p>}
        <p className="job-hint">
          Processing runs in the background and can take several minutes. You can leave the status page and come back to it later.
        </p>
      </form>
      {recent.length > 0 && (
        <section className="detail-section">
          <SectionHeading title="Recent submissions" />
          <div className="detail-side job-recent-list">
            {recent.map((j) => (
              <Link key={j.jobID} className="job-recent" to={`/job/${j.jobID}`}>
                <span>{reelLabel(j.reel_url)}</span>
                <span>Track ↗</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
