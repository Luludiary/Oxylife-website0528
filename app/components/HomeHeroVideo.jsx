"use client";

import { useEffect, useRef, useState } from "react";

const videoSource = "/videos/oxydiary-hero-12s.mp4";
const poster = "/images/home/hero-video-poster.webp";

function playVideo(video) {
  if (!video.getAttribute("src")) {
    video.src = videoSource;
  }

  // Leave the poster and play button available if the browser blocks autoplay.
  video.play().catch(() => {});
}

export default function HomeHeroVideo() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function syncMotionPreference() {
      if (motion.matches) {
        video.pause();
      } else {
        playVideo(video);
      }
    }

    syncMotionPreference();
    motion.addEventListener("change", syncMotionPreference);
    return () => motion.removeEventListener("change", syncMotionPreference);
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (video.paused) {
      playVideo(video);
    } else {
      video.pause();
    }
  }

  return (
    <div className="od-hero-art">
      <video
        ref={videoRef}
        id="home-hero-video"
        className="od-hero-video"
        aria-hidden="true"
        hidden={failed}
        poster={poster}
        preload="none"
        muted
        loop
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      {!failed && (
        <button
          className="od-hero-video-toggle"
          type="button"
          aria-controls="home-hero-video"
          aria-label={playing ? "Pause video" : "Play video"}
          title={playing ? "Pause video" : "Play video"}
          onClick={togglePlayback}
        >
          <span className={playing ? "od-pause-symbol" : "od-play-symbol"} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
