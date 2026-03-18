/**
 * components/PlayerBar.jsx
 *
 * The bottom "now playing" pill containing:
 *   • Spinning vinyl album art
 *   • Song title + artist
 *   • Clickable seek bar with timestamps
 *   • Prev / Play-Pause / Next controls
 *   • Volume slider
 *
 * Props:
 *   song       {object}   - currently playing Jamendo track
 *   playing    {boolean}  - is audio playing?
 *   progress   {number}   - current playback position in seconds
 *   duration   {number}   - total track duration in seconds
 *   volume     {number}   - volume 0–1
 *   onToggle   {Function} - play / pause toggle
 *   onNext     {Function} - skip forward
 *   onPrev     {Function} - skip backward
 *   onSeek     {Function} - seek click handler (receives MouseEvent)
 *   onVolume   {Function} - volume change handler (receives new 0–1 value)
 */

import React from "react";
import { formatTime } from "../utils/jamendo";

export default function PlayerBar({
  song, playing, progress, duration, volume,
  onToggle, onNext, onPrev, onSeek, onVolume,
}) {
  if (!song) return null;

  const progressPct = duration ? (progress / duration) * 100 : 0;
  const coverSrc    = song.album_image || song.image || `https://picsum.photos/seed/${song.id}/100/100`;

  return (
    <div className="player-bar">
      <div className="now-playing-pill">

        {/* Spinning vinyl art */}
        <img
          className={`np-art ${playing ? "playing" : ""}`}
          src={coverSrc}
          alt={song.name}
          onError={(e) => { e.target.src = "https://picsum.photos/seed/music/100/100"; }}
        />

        {/* Title + Artist */}
        <div className="np-info">
          <div className="np-title">{song.name}</div>
          <div className="np-artist">{song.artist_name}</div>
        </div>

        {/* Progress bar */}
        <div className="progress-wrap">
          <span className="progress-time">{formatTime(progress)}</span>
          <div className="progress-bar-bg" onClick={onSeek}>
            <div
              className="progress-bar-fill"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          <span className="progress-time">{formatTime(duration)}</span>
        </div>

        {/* Transport controls */}
        <div className="controls">
          <button className="ctrl-btn" onClick={onPrev}>⏮</button>
          <button className="ctrl-btn play-main" onClick={onToggle}>
            {playing ? "⏸" : "▶"}
          </button>
          <button className="ctrl-btn" onClick={onNext}>⏭</button>
        </div>

        {/* Volume */}
        <div className="vol-wrap">
          <span className="vol-icon">
            {volume === 0 ? "🔇" : volume < 0.5 ? "🔉" : "🔊"}
          </span>
          <input
            type="range"
            min="0" max="1" step="0.01"
            value={volume}
            onChange={(e) => onVolume(parseFloat(e.target.value))}
            style={{
              background: `linear-gradient(90deg, var(--accent) ${volume * 100}%, var(--surface2) ${volume * 100}%)`,
            }}
          />
        </div>

      </div>
    </div>
  );
}
