
const CLIENT_ID = "3e34e63f"; // public demo key
const BASE_URL  = "https://api.jamendo.com/v3.0";

/**
 * Fetch tracks from Jamendo.
 *
 * @param {string} searchQuery - freetext search (title / artist)
 * @param {string} category    - genre tag e.g. "pop", "lofi", "jazz"
 * @param {number} limit       - how many tracks to return (max 200)
 * @returns {Promise<Array>}   - array of track objects
 */
export async function fetchTracks(searchQuery = "", category = "All", limit = 30) {
  const tag      = category === "All" ? "" : category.toLowerCase().replace("-", "");
  const searchQ  = searchQuery || tag || "featured";

  const primaryURL = `${BASE_URL}/tracks/?` + new URLSearchParams({
    client_id:   CLIENT_ID,
    format:      "json",
    limit:       limit,
    include:     "musicinfo",
    search:      searchQ,
    audioformat: "mp31",
    boost:       "popularity_total",
  });

  try {
    const res  = await fetch(primaryURL);
    const data = await res.json();

    if (data.results && data.results.length > 0) {
      return data.results;
    }

    // Fallback — return popular tracks when search yields nothing
    const fallbackURL = `${BASE_URL}/tracks/?` + new URLSearchParams({
      client_id:   CLIENT_ID,
      format:      "json",
      limit:       limit,
      boost:       "popularity_total",
      audioformat: "mp32",
    });
    const fallbackRes  = await fetch(fallbackURL);
    const fallbackData = await fallbackRes.json();
    return fallbackData.results || [];

  } catch (error) {
    console.error("[Jamendo] Fetch error:", error);
    return [];
  }
}

/**
 * Format seconds as M:SS string
 * @param {number} seconds
 * @returns {string}
 */
export function formatTime(seconds) {
  if (!seconds && seconds !== 0) return "0:00";
  const m   = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
}
