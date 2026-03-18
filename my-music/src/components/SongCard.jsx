/**
 * components/SongCard.jsx
 *
 * A single card in the 3D carousel.
 *
 * Position mathematics:
 *   position === 0   → centre (large, glowing, full info)
 *   position === ±1  → side cards (smaller, receded)
 *   |position| > 2   → hidden (returns null to keep DOM light)
 *
 * CSS transforms applied inline so transitions are smooth:
 *   translateX  — horizontal spread
 *   translateZ  — depth recession
 *   scale       — size falloff
 *   opacity     — fade out sides
 *
 * Props:
 *   song       {object}  - Jamendo track object
 *   position   {number}  - relative index from centre (0 = centre)
 *   onClick    {Function}- select this song
 *   isPlaying  {boolean} - whether audio is playing (shows live EQ on centre)
 */

import React from "react";

export default function SongCard({ song, position, onClick, isPlaying }) {
  const isCenter = position === 0;
  const absPos   = Math.abs(position);

  // Only render up to 2 cards either side
  if (absPos > 2) return null;

  // ── Transform values ────────────────────────────────────────
  const xOffset = position * 230;           // px horizontal spread
  const zOffset = -absPos * 120;            // px depth recession
  const scale   = isCenter ? 1 : 1 - absPos * 0.12;
  const opacity = isCenter ? 1 : 1 - absPos * 0.25;
  const zIndex  = isCenter ? 20 : 10 - absPos;

  // ── Fallback image ──────────────────────────────────────────
  const coverSrc =
    song.album_image ||
    song.image ||
    `https://picsum.photos/seed/${song.id}/400/400`;

  return (
    <div
      className={`song-card ${isCenter ? "center" : ""}`}
      onClick={onClick}
      style={{
        transform:    `translateX(${xOffset}px) translateZ(${zOffset}px) scale(${scale})`,
        opacity,
        zIndex,
        pointerEvents: absPos > 1 ? "none" : "auto",
      }}
    >
      {/* ── Album cover ────────────────────────────────────── */}
      <div className="cover-wrap">
        <img
          className="cover"
          src={coverSrc}
          alt={song.name}
          onError={(e) => {
            e.target.src = `https://picsum.photos/seed/music${song.id}/400/400`;
          }}
        />
        <div className="cover-overlay" />

        {/* Hover play button */}
        <div className="play-btn-overlay">
          <span>{isPlaying && isCenter ? "⏸" : "▶"}</span>
        </div>

        {/* Live EQ indicator on the centre card while playing */}
        {isCenter && isPlaying && (
          <div className="live-eq-indicator">
            {[1, 2, 3, 4].map((b) => (
              <div
                key={b}
                className="live-eq-bar"
                style={{
                  "--h":   `${8 + b * 5}px`,
                  "--dur": `${0.4 + b * 0.1}s`,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* ── Text info ──────────────────────────────────────── */}
      <div className="card-info">
        <div className="card-title">{song.name}</div>
        <div className="card-artist">{song.artist_name}</div>

        {/* Genre tags — only on centre card */}
        {isCenter && song.tags && (
          <div className="card-meta">
            {song.tags
              .split(" ")
              .slice(0, 3)
              .map((tag) => (
                <span key={tag} className="meta-tag">
                  {tag}
                </span>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}
