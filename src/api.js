import { API_BASE } from './config';

// api('/path')                                  -> GET
// api('/path', { method: 'POST', body: {...} }) -> POST with a JSON body
export async function api(path, { method = 'GET', body, timeout = 60000 } = {}) {
  const headers = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(timeout),
    });
  } catch (e) {
    if (e.name === 'TimeoutError') throw new Error('The request timed out. The server may be waking up — try again in a moment.');
    throw e;
  }
  let data;
  try {
    data = await res.json();
  } catch {
    throw new Error(`API returned an unreadable response (${res.status})`);
  }
  if (!res.ok) throw new Error(data?.error || data?.message || `Request failed (${res.status})`);
  return data;
}
