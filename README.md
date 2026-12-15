# Reels to Text — web

React (Vite) frontend for the Reels-To-Text Go API.

## Run

    npm install
    cp .env.example .env     # optional: point VITE_API_BASE at your API
    npm run dev              # http://localhost:5173
    npm run build            # output in dist/

Without a `.env`, the app uses the hosted API configured in `src/config.js`.
The API must allow browser requests (CORS) from the origin you serve this from.

## Structure

    src/
      main.jsx            entry (HashRouter + providers)
      App.jsx             shell layout + routes
      config.js           API base, categories, nav items
      api.js              fetch wrapper
      connection.jsx      API online/offline status context
      utils.js            label / url / date helpers
      hooks/useFetch.js   data-loading hook (loading / error / reload)
      components/         ui.jsx, Cards.jsx, Layout.jsx
      pages/              one file per route
      styles.css          unchanged from the original project

Routes use `HashRouter` (`/#/videos`), so it works on any static host with no
rewrite rules. Switch to `BrowserRouter` in `main.jsx` if you add SPA fallbacks.

## Submitting reels (Job API)

`/#/add` posts a Reel URL to `POST /job/create`, then redirects to `/#/job/:id`, which polls
`GET /job/update/{job_id}` every 7 seconds until the status is `completed` or `failed`.
A failed status *check* (network error, timeout) never marks the job as failed — the page
warns and keeps polling. Recent job IDs are kept in `localStorage`.

## Video player & deleting videos

- The video page plays `embedded_url` (from `GET /videos/:id`) in a click-to-load iframe; when it is
  `null` it falls back to the thumbnail with a link to the original video.
- "Delete video" calls `DELETE /videos/delete/{videoID}` (verb set by `DELETE_VIDEO_METHOD` in
  `src/config.js`) after an inline confirmation, then returns to the library.
- `/#/add` accepts a link from any site, not only Instagram. The request body field is still `reel_url`.
