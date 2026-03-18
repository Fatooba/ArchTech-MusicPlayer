/**
 * hooks/useAudio.js
 *
 * Encapsulates the HTML5 Audio API.
 * Returns playback state and control functions so components
 * stay clean and free of audio logic.
 *
 * Usage:
 *   const { playing, progress, duration, volume,
 *           togglePlay, skipNext, skipPrev,
 *           seek, setVolume } = useAudio(songs, currentIndex, setCurrentIndex);
 */

import { useState, useEffect, useRef } from "react";

export function useAudio(songs, current, setCurrent) {
  const audioRef  = useRef(new Audio());
  const [playing,  setPlaying]  = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume,   setVolume]   = useState(0.7);

  // ── Wire up audio events once ─────────────────────────────────
  useEffect(() => {
    const audio = audioRef.current;

    const onTimeUpdate    = () => setProgress(audio.currentTime);
    const onLoadedMeta    = () => setDuration(audio.duration || 0);
    const onEnded         = () => setCurrent(c => (c + 1) % songs.length);

    audio.addEventListener("timeupdate",    onTimeUpdate);
    audio.addEventListener("loadedmetadata", onLoadedMeta);
    audio.addEventListener("ended",          onEnded);

    return () => {
      audio.removeEventListener("timeupdate",    onTimeUpdate);
      audio.removeEventListener("loadedmetadata", onLoadedMeta);
      audio.removeEventListener("ended",          onEnded);
    };
  }, [songs.length, setCurrent]);

  // ── Sync volume ────────────────────────────────────────────────
  useEffect(() => {
    audioRef.current.volume = volume;
  }, [volume]);

  // ── Load and (auto)play when track changes ─────────────────────
  useEffect(() => {
    if (songs.length === 0) return;
    const audio = audioRef.current;
    const song  = songs[current];
    const src   = song?.audio || song?.audiodownload;
    if (!src) return;

    audio.src = src;
    audio.load();
    setProgress(0);
    setDuration(0);

    if (playing) {
      audio.play().catch(() => {});
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current, songs]);

  // ── Controls ───────────────────────────────────────────────────
  const togglePlay = () => {
    const audio = audioRef.current;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  const skipNext = () => {
    setCurrent(c => (c + 1) % songs.length);
    setPlaying(true);
  };

  const skipPrev = () => {
    setCurrent(c => (c - 1 + songs.length) % songs.length);
    setPlaying(true);
  };

  /**
   * Seek on click of the progress bar.
   * @param {React.MouseEvent} e - click event on the progress bar element
   */
  const seek = (e) => {
    const rect  = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    const t     = ratio * duration;
    audioRef.current.currentTime = t;
    setProgress(t);
  };

  return {
    playing,
    progress,
    duration,
    volume,
    togglePlay,
    skipNext,
    skipPrev,
    seek,
    setVolume,
  };
}
