/**
 * components/LoadingScreen.jsx
 *
 * Full-screen overlay shown while tracks are being fetched.
 * Displays the pulsing SONIQUE logo and an animated progress bar.
 *
 * No props required.
 */

import React from "react";

export default function LoadingScreen() {
  return (
    <div className="loading-overlay">
      {/* Background orbs even on loading screen */}
      <div className="bg-canvas">
        <div className="orb orb1" />
        <div className="orb orb2" />
        <div className="orb orb3" />
      </div>

      <div className="loading-logo">SONIQUE</div>

      <div className="loading-bar-bg">
        <div className="loading-bar-fill" />
      </div>

      <div className="loading-text">Fetching tracks from Jamendo…</div>
    </div>
  );
}
