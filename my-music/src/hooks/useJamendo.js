import { useState, useEffect, useCallback } from "react";
import { fetchTracks } from "../utils/jamendo";

export function useJamendo() {
  const [songs,    setSongs]    = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [search,   setSearch]   = useState("");
  const [category, setCategory] = useState("All");

  // ── Core fetch ─────────────────────────────────────────────────
  const loadTracks = useCallback(async (q = "", cat = "All") => {
    setLoading(true);
    const results = await fetchTracks(q, cat);
    setSongs(results);
    setLoading(false);
  }, []);

  // Initial load
  useEffect(() => { loadTracks(); }, [loadTracks]);

  // ── Handlers exposed to components ────────────────────────────
  /** Called on Enter key in the search input */
  const handleSearch = (e) => {
    if (e.key === "Enter") loadTracks(search, category);
  };

  /** Called when a category chip is clicked */
  const handleCategory = (cat) => {
    setCategory(cat);
    loadTracks(search, cat);
  };

  return {
    songs,
    loading,
    search,
    setSearch,
    category,
    handleSearch,
    handleCategory,
  };
}
