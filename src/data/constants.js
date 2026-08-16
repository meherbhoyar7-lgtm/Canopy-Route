/**
 * CanopyRoute — Constants & Configuration
 * Map layer definitions, default settings, and tile providers.
 */

// ── Default map configuration ──
export const MAP_DEFAULTS = {
  center: [28.6139, 77.2090], // New Delhi, India
  zoom: 13,
  minZoom: 3,
  maxZoom: 19,
};

// ── Map tile layers (similar to Google Maps layer switching) ──
export const MAP_LAYERS = [
  {
    id: "standard",
    name: "Standard",
    icon: "🗺️",
    url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
    attribution: '&copy; <a href="https://osm.org/copyright">OpenStreetMap</a>',
    preview: "https://tile.openstreetmap.org/12/2048/1360.png",
  },
  {
    id: "dark",
    name: "Dark",
    icon: "🌙",
    url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
    attribution: '&copy; <a href="https://carto.com/">CARTO</a>',
    preview: "https://a.basemaps.cartocdn.com/dark_all/12/2048/1360.png",
  },
  {
    id: "satellite",
    name: "Satellite",
    icon: "🛰️",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
    attribution: '&copy; <a href="https://www.esri.com/">Esri</a>',
    preview: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/12/1360/2048",
  },
  {
    id: "terrain",
    name: "Terrain",
    icon: "⛰️",
    url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
    attribution: '&copy; <a href="https://opentopomap.org">OpenTopoMap</a>',
    preview: "https://a.tile.opentopomap.org/12/2048/1360.png",
  },
  {
    id: "watercolor",
    name: "Artistic",
    icon: "🎨",
    url: "https://tiles.stadiamaps.com/tiles/stamen_watercolor/{z}/{x}/{y}.jpg",
    attribution: '&copy; <a href="https://stadiamaps.com/">Stadia Maps</a>',
    preview: "https://tiles.stadiamaps.com/tiles/stamen_watercolor/12/2048/1360.jpg",
  },
];

// ── Travel mode options ──
export const TRAVEL_MODES = [
  { id: "walking", label: "Walk", icon: "🚶", speed: "~5 km/h" },
  { id: "cycling", label: "Cycle", icon: "🚴", speed: "~15 km/h" },
];

// ── Maneuver icons for turn-by-turn directions ──
export const MANEUVER_ICONS = {
  depart: "🏁",
  arrive: "📍",
  turn: "↪️",
  "new name": "➡️",
  merge: "🔀",
  fork: "🔱",
  "end of road": "⬆️",
  roundabout: "🔄",
  continue: "➡️",
};
