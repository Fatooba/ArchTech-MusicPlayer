/**
 * components/Categories.jsx
 *
 * Horizontally scrollable row of genre filter chips.
 * The active chip is highlighted with the accent gradient.
 *
 * Props:
 *   categories   {string[]} - list of category labels
 *   active       {string}   - currently selected category
 *   onSelect     {Function} - called with the clicked category string
 */

import React from "react";

export default function Categories({ categories, active, onSelect }) {
  return (
    <div className="categories">
      {categories.map((cat) => (
        <div
          key={cat}
          className={`cat-chip ${active === cat ? "active" : ""}`}
          onClick={() => onSelect(cat)}
        >
          {cat}
        </div>
      ))}
    </div>
  );
}
