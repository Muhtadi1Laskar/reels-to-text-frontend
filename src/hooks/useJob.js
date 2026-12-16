import { useCallback, useEffect, useRef, useState } from 'react';
import { api } from '../api';
import { useConnection } from '../connection';
import { POLL_MS, TERMINAL, normalizeJob } from '../jobs';

// Polls GET /job/update/{id} until the job is completed or failed.
// A failed status *check* is not a failed *job*: errors are surfaced but polling continues.
export function useJob(jobId, interval = POLL_MS) {
  const { setOnline } = useConnection();
  const [job, setJob] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const timer = useRef();
  const stopped = useRef(false);

  const poll = useCallback(async () => {
    clearTimeout(timer.current);
    try {
      const data = await api(`/job/update/${encodeURIComponent(jobId)}`);
      if (stopped.current) return;
      setOnline(true);
      setJob(normalizeJob(data));
      setError(null);
      if (TERMINAL.includes(data.status)) {
        setLoading(false);
        return; // terminal state: stop polling
      }
    } catch (e) {
      if (stopped.current) return;
      if (e instanceof TypeError) setOnline(false);
      setError(e);
    }
    setLoading(false);
    timer.current = setTimeout(poll, interval);
  }, [jobId, interval, setOnline]);

  useEffect(() => {
    stopped.current = false;
    setJob(null);
    setError(null);
    setLoading(true);
    poll();
    return () => {
      stopped.current = true;
      clearTimeout(timer.current);
    };
  }, [poll]);

  return { job, error, loading, checkNow: poll };
}
