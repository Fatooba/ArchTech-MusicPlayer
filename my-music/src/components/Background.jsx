/**
 * components/Background.jsx
 *
 * Renders the full-screen animated background:
 *   • Three floating gradient orbs
 *   • 18 drifting neon particles
 *
 * This component is purely decorative (pointer-events disabled).
 * All animation styles live in global.css.
 */

import React from "react";

// Particle colours cycling through the accent palette
const PARTICLE_COLORS = ["#7c5cfc", "#fc5c9c", "#5cf0fc", "#ffffff"];

export default function Background() {
  return (
    <div className="bg-canvas">
      {/* Gradient orbs */}
      <div className="orb orb1" />
      <div className="orb orb2" />
      <div className="orb orb3" />

      {/* Rising particles */}
      {Array.from({ length: 18 }).map((_, i) => (
        <div
          key={i}
          className="particle"
          style={{
            left:   `${Math.random() * 100}%`,
            width:  `${2 + Math.random() * 5}px`,
            height: `${2 + Math.random() * 5}px`,
            background:      PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
            "--dur2":        `${8 + Math.random() * 15}s`,
            animationDelay:  `${Math.random() * 10}s`,
            filter:          "blur(1px)",
          }}
        />
      ))}
    </div>
  );
}
