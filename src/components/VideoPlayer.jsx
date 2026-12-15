import { useState } from "react";
import { safeUrl } from "../utils";
import { Cover } from "./ui";

const isPortrait = (url) => /instagram\.com/i.test(url);

// Instagram refuses to be framed on its normal pages (X-Frame-Options), but allows
// /reel/<id>/embed/ and /p/<id>/embed/. Convert any Instagram link to that form.
function normalizeEmbed(raw) {
  const href = safeUrl(raw);
  if (!href.startsWith("https://")) return "";
  const u = new URL(href);
  if (/(^|\.)instagram\.com$/i.test(u.hostname)) {
    const m = u.pathname.match(/^\/(?:[\w.]+\/)?(reels?|p|tv)\/([\w-]+)/i);
    if (m) {
      const kind = m[1].toLowerCase();
      return `https://www.instagram.com/${kind === "p" || kind === "tv" ? kind : "reel"}/${m[2]}/embed/`;
    }
  }
  return href;
}

// Plays `embedUrl` (from the video-details endpoint) in an iframe. The iframe is only
// mounted after the user clicks play, so heavy third-party embeds don't load up front.
// Without an embed URL it falls back to the thumbnail + link to the original video.
export default function VideoPlayer({ embedUrl, thumbnail, title, sourceUrl }) {
  const [playing, setPlaying] = useState(false);
  const embed = normalizeEmbed(embedUrl);

  if (!embed) {
    return (
      <div className="video-player-thumb">
        <Cover
          url={thumbnail}
          alt={title || "Video thumbnail"}
          placeholder="VIDEO"
        />
        {sourceUrl && (
          <a
            className="play-overlay"
            href={sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open source video"
          >
            <span>▶</span>
          </a>
        )}
      </div>
    );
  }

  return (
    <>
      <div className={`video-embed${isPortrait(embed) ? " portrait" : ""}`}>
        {playing ? (
          <iframe
            src={embed}
            title={title || "Video player"}
            allow="autoplay; encrypted-media; fullscreen; picture-in-picture; clipboard-write"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            sandbox="allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox"
          />
        ) : (
          <button
            className="embed-poster"
            onClick={() => setPlaying(true)}
            aria-label={`Play ${title || "video"}`}
          >
            <Cover url={thumbnail} alt="" placeholder="VIDEO" />
            <span className="embed-play">▶</span>
          </button>
        )}
      </div>
      {sourceUrl && (
        <p className="embed-note">
          Video not loading?{" "}
          <a href={sourceUrl} target="_blank" rel="noopener noreferrer">
            Open the original ↗
          </a>
        </p>
      )}
    </>
  );
}
