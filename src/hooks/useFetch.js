import { useCallback, useEffect, useState } from 'react';
import { api } from '../api';
import { useConnection } from '../connection';

// useFetch('/path')            -> data is the response
// useFetch(['/a', '/b'])       -> data is [responseA, responseB]
export function useFetch(paths) {
  const key = JSON.stringify(paths);
  const { setOnline } = useConnection();
  const [tick, setTick] = useState(0);
  const [state, setState] = useState({ key: null, data: null, error: null });

  useEffect(() => {
    let cancelled = false;
    const wanted = JSON.parse(key);
    setState({ key: null, data: null, error: null });
    Promise.all([].concat(wanted).map((p) => api(p)))
      .then((results) => {
        if (cancelled) return;
        setOnline(true);
        setState({ key, data: Array.isArray(wanted) ? results : results[0], error: null });
      })
      .catch((error) => {
        if (cancelled) return;
        if (error instanceof TypeError) setOnline(false); // network failure, not an HTTP error
        setState({ key, data: null, error });
      });
    return () => {
      cancelled = true;
    };
  }, [key, tick, setOnline]);

  const reload = useCallback(() => setTick((t) => t + 1), []);
  const ready = state.key === key;
  return { data: ready ? state.data : null, error: ready ? state.error : null, loading: !ready, reload };
}
