/**
 * components/SearchHeader.jsx
 *
 * Top bar containing:
 *   • SONIQUE logo (gradient text)
 *   • Glassmorphism search input
 *   • Total track count
 *
 * Props:
 *   search       {string}   - current search value
 *   setSearch    {Function} - update search state
 *   onKeyDown    {Function} - fires on Enter to trigger API call
 *   trackCount   {number}   - number of loaded tracks
 */

import React from "react";

export default function SearchHeader({ search, setSearch, onKeyDown, trackCount }) {
  return (
    <div className="header">
      {/* Logotype */}
      <div className="logo">SONIQUE</div>

      {/* Search input */}
      <div className="search-wrap">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search songs, artists..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={onKeyDown}
        />
      </div>

      {/* Track count */}
      <div className="track-count">{trackCount} tracks</div>
    </div>
  );
}
