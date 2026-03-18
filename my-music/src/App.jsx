/**
 * App.jsx  —  SONIQUE Music Player
 *
 * Root component.  Orchestrates all state and wires together:
 *
 *   useJamendo  →  songs list, search, category logic
 *   useAudio    →  playback engine (HTML5 Audio API)
 *
 * Renders:
 *   Background      full-screen animated canvas (orbs + particles)
 *   EQBars          bottom equalizer animation
 *   SearchHeader    logo + search input
 *   Categories      genre filter chips
 *   Carousel        3D card carousel
 *   PlayerBar       bottom playback controls
 *   LoadingScreen   shown while fetching
 */

import React, { useState } from "react";

import { useJamendo } from "./hooks/useJamendo";
import { useAudio }   from "./hooks/useAudio";

import Background    from "./components/Background";
import EQBars        from "./components/EQBars";
import SearchHeader  from "./components/SearchHeader";
import Categories    from "./components/Categories";
import Carousel      from "./components/Carousel";
import PlayerBar     from "./components/PlayerBar";
import LoadingScreen from "./components/LoadingScreen";

// ── Genre list ────────────────────────────────────────────────
const CATEGORIES = [
  "All", "Pop", "Rock", "Electronic", "Lo-fi",
  "Jazz", "Classical", "Hip-Hop", "Ambient",
];

export default function App() {
  // Current track index lives here so both hooks can share it
  const [current, setCurrent] = useState(0);

  // ── Data layer ─────────────────────────────────────────────
  const {
    songs, loading,
    search, setSearch,
    category,
    handleSearch,
    handleCategory,
  } = useJamendo();

  // ── Audio layer ────────────────────────────────────────────
  const {
    playing, progress, duration, volume,
    togglePlay, skipNext, skipPrev,
    seek, setVolume,
  } = useAudio(songs, current, setCurrent);

  // ── Select a card from the carousel ───────────────────────
  const selectSong = (index) => {
    if (index === current) {
      togglePlay();          // tap active card → play / pause
    } else {
      setCurrent(index);     // tap other card  → switch track
      // useAudio will auto-play because `playing` is already true
    }
  };

  // ── Loading state ──────────────────────────────────────────
  if (loading) return <LoadingScreen />;

  // ── Main render ────────────────────────────────────────────
  return (
    <div className="app">
      <Background />
      <EQBars playing={playing} />

      <SearchHeader
        search={search}
        setSearch={setSearch}
        onKeyDown={handleSearch}
        trackCount={songs.length}
      />

      <Categories
        categories={CATEGORIES}
        active={category}
        onSelect={handleCategory}
      />

      <Carousel
        songs={songs}
        current={current}
        playing={playing}
        onSelect={selectSong}
        onPrev={skipPrev}
        onNext={skipNext}
      />

      <PlayerBar
        song={songs[current]}
        playing={playing}
        progress={progress}
        duration={duration}
        volume={volume}
        onToggle={togglePlay}
        onNext={skipNext}
        onPrev={skipPrev}
        onSeek={seek}
        onVolume={setVolume}
      />
    </div>
  );
}
