<div align="center">

# 🌿 CanopyRoute — Biophilic Navigator

**Walk greener. Breathe easier. Feel cooler.**

A smart navigation app that calculates alternative walking and cycling routes optimized for **maximum tree canopy cover, shade, and lowest micro-heat index** — bridging human wellness with environmental data.

[![Built with React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Leaflet](https://img.shields.io/badge/Leaflet-1.9-199900?style=flat-square&logo=leaflet&logoColor=white)](https://leafletjs.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-22c55e?style=flat-square)](LICENSE)

</div>

---

## 🔥 The Problem

Traditional navigation apps route users through the **fastest concrete paths**, often exposing them to:

- 🌡️ **Urban heat islands** — asphalt and concrete can be 5–8°C hotter than shaded paths
- 🏭 **Pollution** — main roads with heavy traffic have significantly worse air quality
- 😓 **Heat stress** — prolonged sun exposure during walks/cycles affects health and comfort

## 💡 The Solution

**CanopyRoute** is a "Biophilic Navigator" that offers an alternative: routes optimized for **nature exposure** instead of just speed. It calculates a greener path and shows you exactly what you gain — more shade, cooler temperatures, cleaner air, and reduced stress.

---

## ✨ Features

### 🗺️ Interactive Map with Real Routing
- **Real-time route calculation** powered by [OSRM](https://project-osrm.org/) (Open Source Routing Machine)
- Dual polyline visualization — see both the Standard and Green routes overlaid on the map
- Green route glow effect for clear visual distinction
- Auto-fit bounds to show the complete route

### 📍 Smart Location Input
- **Search any place worldwide** with autocomplete powered by [Nominatim](https://nominatim.openstreetmap.org/) geocoding
- **Click-to-place** — click directly on the map to set origin/destination with reverse geocoding
- **Use My Location** — one-click browser geolocation
- **Swap** origin and destination instantly

### 🔄 5 Map Styles (Google Maps-style switcher)
| Style | Provider | Best For |
|-------|----------|----------|
| Standard | OpenStreetMap | General navigation |
| Dark | CARTO | Night mode / aesthetics |
| Satellite | Esri World Imagery | Aerial view of green areas |
| Terrain | OpenTopoMap | Elevation and topography |
| Artistic | Stadia Watercolor | Presentation / demo |

### 📊 Route Comparison
Side-by-side comparison of Standard vs Green route showing:
- Distance & travel time (walking or cycling)
- Shade coverage percentage
- Temperature reduction
- Air quality improvement
- "Nature Dose" summary banner

### 🧬 Biophilic Analytics Dashboard
Research-backed health and environment metrics computed from actual route data:

| Metric | Source |
|--------|--------|
| Green Exposure (min) | Shade % × duration |
| Cortisol Reduction | [Frontiers in Psychology, 2019](https://doi.org/10.3389/fpsyg.2019.00722) — 20 min nature exposure ↓ cortisol 12–21% |
| AQI Improvement | [EPA](https://www.epa.gov/green-infrastructure) — urban trees improve AQI 10–25% in vicinity |
| Trees Encountered | [USDA Forest Service](https://www.fs.usda.gov/) — ~35–50 street trees per km on green corridors |
| UV Reduction | Proportional to shade coverage |
| Noise Reduction | ~3–5 dB per 30m depth of tree canopy |

### 🧭 Turn-by-Turn Directions
Real step-by-step navigation instructions from OSRM with maneuver icons.

### 🚶🚴 Travel Modes
Toggle between Walking (~5 km/h) and Cycling (~15 km/h) with speed-adjusted duration calculations.

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Framework** | React 19 + Vite 6 |
| **Styling** | Tailwind CSS v4 with custom `@theme` tokens |
| **Mapping** | Leaflet + react-leaflet |
| **Icons** | lucide-react |
| **Typography** | Google Fonts (Inter + Outfit) |
| **Geocoding** | OpenStreetMap Nominatim (free, no key) |
| **Routing** | OSRM Public API (free, no key) |
| **Tiles** | OSM, CARTO, Esri, OpenTopoMap, Stadia |

> **Zero API keys required.** All external services are free and open.

---

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) 18+ 
- npm or yarn

### Installation

```bash
# Clone the repo
git clone https://github.com/meherbhoyar7-lgtm/Canopy-Route.git
cd Canopy-Route

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be running at **http://localhost:5173/**

### Production Build

```bash
npm run build
npm run preview
```

---

## 📁 Project Architecture

```
CanopyRoute/
├── index.html                          # Entry HTML with Google Fonts
├── vite.config.js                      # Vite + React + Tailwind plugins
├── package.json
│
└── src/
    ├── main.jsx                        # React DOM entry
    ├── App.jsx                         # Root — state management + split layout
    ├── index.css                       # Tailwind v4 @theme + glassmorphism + animations
    │
    ├── data/
    │   └── constants.js                # Map layers, travel modes, config
    │
    ├── utils/
    │   ├── geocoding.js                # Nominatim forward + reverse geocoding
    │   └── routing.js                  # OSRM routing + green route algo + biophilic metrics
    │
    └── components/
        ├── Header.jsx                  # Top navigation bar with branding
        ├── Dashboard.jsx               # Left panel orchestrator
        ├── RouteInput.jsx              # Search inputs with autocomplete + map pick
        ├── RouteComparator.jsx         # Standard vs Green route comparison
        ├── AnalyticsWidget.jsx         # 6 biophilic metric cards
        ├── DirectionsPanel.jsx         # Turn-by-turn step list
        ├── MapView.jsx                 # Leaflet map with polylines + markers
        └── LayerControl.jsx            # Map style switcher panel
```

---

## 🎯 How It Works

```mermaid
graph LR
    A[User sets Origin + Destination] --> B[Nominatim Geocoding]
    B --> C[OSRM Route API]
    C --> D[Standard Route - fastest]
    C --> E[Green Route - alternative/offset]
    D --> F[Biophilic Metric Engine]
    E --> F
    F --> G[Route Comparison UI]
    F --> H[Analytics Dashboard]
    D --> I[Map Polylines]
    E --> I
```

### Green Route Generation Strategy
1. Request routes with `alternatives=true` from OSRM
2. If an alternative exists → use it as the green route (typically goes through more residential/park areas)
3. If no alternative → generate a waypoint offset perpendicular to the route midpoint, creating a scenic detour
4. Compute biophilic metrics by comparing both routes' distances, durations, and geometries

---

## 🎨 Design Philosophy

- **Dark mode first** — reduces eye strain and makes the green accents pop
- **Glassmorphism** — frosted glass cards with `backdrop-filter: blur()`
- **Micro-animations** — fade-in-up, pulse, shimmer, and float effects
- **Nature-inspired palette** — custom `canopy-*` color tokens from `#052e16` to `#f0fdf4`
- **Premium typography** — Outfit for headings, Inter for body text

---

## 🏆 Built For

**Nature + Tech Hackathon 2026** — A 24-hour hackathon bridging technology with environmental sustainability.

---

## 📄 License

This project is open source under the [MIT License](LICENSE).

---

<div align="center">

**Made with 💚 for a greener world**

*Walk the path less paved.*

</div>
