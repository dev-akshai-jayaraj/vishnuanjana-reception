import { useEffect, useRef, useState } from "react";
import { reception as r } from "../data/reception";
import { hasMusic, initMusic, subscribe, toggle } from "../lib/music";

// Floating play/pause control + the (invisible) YouTube player host.
export default function Music({ visible }) {
  const host = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    initMusic(host.current);
    return subscribe(setPlaying);
  }, []);

  if (!hasMusic) return null;

  return (
    <>
      <div className="yt-host" aria-hidden="true">
        <div ref={host} />
      </div>

      <button
        type="button"
        className={`music-btn${playing ? " is-playing" : ""}${visible ? " is-visible" : ""}`}
        onClick={toggle}
        aria-label={playing ? "Pause music" : "Play music"}
        title={r.music.title}
        tabIndex={visible ? 0 : -1}
      >
        {playing ? (
          <span className="music-btn__bars" aria-hidden="true">
            <i /><i /><i />
          </span>
        ) : (
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />
          </svg>
        )}
      </button>
    </>
  );
}
