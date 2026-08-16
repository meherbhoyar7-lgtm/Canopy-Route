/**
 * Geocoding utility using OpenStreetMap Nominatim API (free, no key required)
 * Handles forward geocoding (address → coords) and reverse geocoding (coords → address)
 */

const NOMINATIM_BASE = "https://nominatim.openstreetmap.org";

/**
 * Search for places matching a query string
 * @param {string} query - Search text
 * @returns {Promise<Array>} Array of place results
 */
export async function searchPlaces(query) {
  if (!query || query.trim().length < 3) return [];

  try {
    const params = new URLSearchParams({
      q: query,
      format: "json",
      addressdetails: "1",
      limit: "6",
      "accept-language": "en",
    });

    const res = await fetch(`${NOMINATIM_BASE}/search?${params}`, {
      headers: { "User-Agent": "CanopyRoute-Hackathon/1.0" },
    });

    if (!res.ok) throw new Error("Geocoding failed");

    const data = await res.json();
    return data.map((item) => ({
      id: item.place_id,
      name: item.display_name,
      shortName: buildShortName(item),
      lat: parseFloat(item.lat),
      lng: parseFloat(item.lon),
      type: item.type,
      category: item.category,
    }));
  } catch (err) {
    console.error("Geocoding error:", err);
    return [];
  }
}

/**
 * Reverse geocode coordinates to an address
 * @param {number} lat
 * @param {number} lng
 * @returns {Promise<object|null>}
 */
export async function reverseGeocode(lat, lng) {
  try {
    const params = new URLSearchParams({
      lat: lat.toString(),
      lon: lng.toString(),
      format: "json",
      addressdetails: "1",
      "accept-language": "en",
    });

    const res = await fetch(`${NOMINATIM_BASE}/reverse?${params}`, {
      headers: { "User-Agent": "CanopyRoute-Hackathon/1.0" },
    });

    if (!res.ok) throw new Error("Reverse geocoding failed");

    const data = await res.json();
    return {
      id: data.place_id,
      name: data.display_name,
      shortName: buildShortName(data),
      lat: parseFloat(data.lat),
      lng: parseFloat(data.lon),
    };
  } catch (err) {
    console.error("Reverse geocoding error:", err);
    return null;
  }
}

/**
 * Build a concise display name from Nominatim response
 */
function buildShortName(item) {
  const addr = item.address || {};
  const parts = [];

  if (addr.road) parts.push(addr.road);
  else if (addr.pedestrian) parts.push(addr.pedestrian);
  else if (addr.neighbourhood) parts.push(addr.neighbourhood);

  if (addr.suburb) parts.push(addr.suburb);
  else if (addr.city_district) parts.push(addr.city_district);

  if (addr.city || addr.town || addr.village) {
    parts.push(addr.city || addr.town || addr.village);
  }

  if (parts.length === 0) {
    // Fallback: take first two parts of display_name
    return item.display_name.split(",").slice(0, 2).join(",").trim();
  }

  return parts.slice(0, 3).join(", ");
}

/**
 * Debounce helper
 */
export function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}
