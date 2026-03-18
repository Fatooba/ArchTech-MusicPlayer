/**
 * components/Carousel.jsx
 *
 * The 3D carousel stage.  Wraps all SongCards inside a
 * perspective container and renders left / right nav arrows.
 *
 * Wrap-around position maths ensures the carousel is circular:
 *   if pos > half the list  → subtract list length  (wrap right→left)
 *   if pos < -half          → add list length        (wrap left→right)
 *
 * Props:
 *   songs      {Array}    - full song list
 *   current    {number}   - index of the centre song
 *   playing    {boolean}  - is audio playing?
 *   onSelect   {Function} - called with song index when a card is clicked
 *   onPrev     {Function} - skip to previous track
 *   onNext     {Function} - skip to next track
 */

import React from "react";
import SongCard from "./SongCard";

export default function Carousel({ songs, current, playing, onSelect, onPrev, onNext }) {
  return (
    <div className="stage">
      {/* ← Previous */}
      <button className="nav-arrow left" onClick={onPrev}>‹</button>

      {/* Cards */}
      <div className="carousel-track">
        {songs.map((song, i) => {
          // Compute wrapped position relative to current centre
          let pos = i - current;
          if (pos >  songs.length / 2) pos -= songs.length;
          if (pos < -songs.length / 2) pos += songs.length;

          return (
            <SongCard
              key={song.id}
              song={song}
              position={pos}
              onClick={() => onSelect(i)}
              isPlaying={playing}
            />
          );
        })}
      </div>

      {/* → Next */}
      <button className="nav-arrow right" onClick={onNext}>›</button>
    </div>
  );
}
