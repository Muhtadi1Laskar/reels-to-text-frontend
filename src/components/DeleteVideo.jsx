import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api";
import { DELETE_VIDEO_METHOD } from "../config";

export default function DeleteVideo({ videoId }) {
  const navigate = useNavigate();
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function remove() {
    setBusy(true);
    setError("");
    const finish = (notice) =>
      navigate("/videos", { replace: true, state: { notice } });
    try {
      await api(`/videos/delete/${encodeURIComponent(videoId)}`, {
        method: DELETE_VIDEO_METHOD,
      });
      finish("Video deleted.");
    } catch (e) {
      if (/does not exist/i.test(e.message))
        return finish("That video was already deleted.");
      setError(
        e instanceof TypeError
          ? "Could not reach the server. Try again."
          : e.message,
      );
      setBusy(false);
    }
  }

  if (!confirming) {
    return (
      <button className="button danger" onClick={() => setConfirming(true)}>
        Delete video
      </button>
    );
  }
  return (
    <div className="delete-box" role="alertdialog" aria-label="Confirm delete">
      <p>Delete this video? This can’t be undone.</p>
      {error && (
        <p className="job-error" role="alert">
          {error}
        </p>
      )}
      <div className="delete-actions">
        <button
          className="button"
          onClick={() => {
            setConfirming(false);
            setError("");
          }}
          disabled={busy}
        >
          Cancel
        </button>
        <button
          className="button danger solid"
          onClick={remove}
          disabled={busy}
        >
          {busy ? "Deleting…" : "Yes, delete"}
        </button>
      </div>
    </div>
  );
}
