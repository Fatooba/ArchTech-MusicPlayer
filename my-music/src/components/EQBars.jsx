
import React from "react";

const BAR_COUNT = 80;
const GRADIENT_VARIANTS = [
  "linear-gradient(to top, #7c5cfc, #5cf0fc)",
  "linear-gradient(to top, #fc5c9c, #7c5cfc)",
  "linear-gradient(to top, #5cf0fc, #fc5c9c)",
];

export default function EQBars({ playing }) {
  return (
    <div className="eq-container">
      {Array.from({ length: BAR_COUNT }).map((_, i) => (
        <div
          key={i}
          className="eq-bar"
          style={{
            "--h":   `${20 + Math.random() * 70}px`,
            "--dur": `${0.4 + Math.random() * 0.8}s`,
            animationPlayState: playing ? "running" : "paused",
            background: GRADIENT_VARIANTS[i % 3],
          }}
        />
      ))}
    </div>
  );
}
