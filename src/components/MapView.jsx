import { useEffect, useState, useMemo } from "react";
import {
  MapContainer,
  TileLayer,
  Polyline,
  Marker,
  Popup,
  useMap,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import { MAP_DEFAULTS, MAP_LAYERS } from "../data/constants";
import { reverseGeocode } from "../utils/geocoding";
import LayerControl from "./LayerControl";
import { Loader2, MousePointerClick } from "lucide-react";

// ── Fix Leaflet default icon paths ──
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import "leaflet/dist/leaflet.css";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// ── Custom marker icons ──
const createStartIcon = () =>
  L.divIcon({
    className: "start-marker",
    html: `<div style="
      width: 22px; height: 22px; border-radius: 50%;
      background: #22c55e;
      border: 3px solid white;
      box-shadow: 0 0 0 3px rgba(34,197,94,0.25), 0 4px 12px rgba(0,0,0,0.4);
    "></div>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
  });

const createEndIcon = () =>
  L.divIcon({
    className: "end-marker",
    html: `<div style="
      width: 26px; height: 26px; border-radius: 8px;
      background: linear-gradient(135deg, #0ea5e9, #0369a1);
      border: 3px solid white;
      box-shadow: 0 0 0 3px rgba(14,165,233,0.25), 0 4px 12px rgba(0,0,0,0.4);
      display: flex; align-items: center; justify-content: center;
    "><div style="width: 7px; height: 7px; background: white; border-radius: 2px;"></div></div>`,
    iconSize: [26, 26],
    iconAnchor: [13, 13],
  });

const startIcon = createStartIcon();
const endIcon = createEndIcon();

/**
 * MapClickHandler — Listens for clicks on the map and reverse-geocodes them.
 * Captures which field is being placed before the async call so the geocoded
 * name update still works after placementMode has changed.
 */
function MapClickHandler({ placementMode, onMapClick, onOriginUpdate, onDestinationUpdate }) {
  useMapEvents({
    click: async (e) => {
      if (!placementMode) return;
      const { lat, lng } = e.latlng;
      const targetField = placementMode; // capture before async

      // Immediately place with raw coords
      const tempLocation = {
        lat,
        lng,
        name: `${lat.toFixed(5)}, ${lng.toFixed(5)}`,
        shortName: `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
      };
      onMapClick(tempLocation);

      // Reverse geocode for a proper name, then update the correct field directly
      const geocoded = await reverseGeocode(lat, lng);
      if (geocoded) {
        if (targetField === "origin") onOriginUpdate(geocoded);
        else if (targetField === "destination") onDestinationUpdate(geocoded);
      }
    },
  });

  return null;
}

/**
 * FitBoundsHelper — Auto-fits the map to show the active route
 */
function FitBoundsHelper({ polyline, shouldFit }) {
  const map = useMap();

  useEffect(() => {
    if (shouldFit && polyline?.length > 1) {
      const bounds = L.latLngBounds(polyline);
      map.fitBounds(bounds, { padding: [70, 70], maxZoom: 16 });
    }
  }, [shouldFit, polyline, map]);

  return null;
}

/**
 * FlyToHelper — Smoothly fly to a point when origin/destination is set
 */
function FlyToHelper({ point }) {
  const map = useMap();

  useEffect(() => {
    if (point) {
      map.flyTo([point.lat, point.lng], 15, { duration: 1.2 });
    }
  }, [point, map]);

  return null;
}

/**
 * MapView — Interactive Leaflet map with real routing,
 * click-to-place markers, and layer switching.
 */
export default function MapView({
  origin,
  destination,
  routeData,
  isCalculating,
  activeRoute,
  placementMode,
  onMapClick,
  onOriginUpdate,
  onDestinationUpdate,
}) {
  const [activeLayer, setActiveLayer] = useState("dark");

  const currentLayer = useMemo(
    () => MAP_LAYERS.find((l) => l.id === activeLayer) || MAP_LAYERS[1],
    [activeLayer]
  );

  const hasRoute = !!routeData;
  const standardPolyline = routeData?.standard?.polyline;
  const greenPolyline = routeData?.green?.polyline;
  const activePolyline = activeRoute === "green" ? greenPolyline : standardPolyline;

  // Determine which single point to fly to (before route is calculated)
  const flyTarget = !hasRoute ? (destination || origin) : null;

  return (
    <div className="relative w-full h-full">
      {/* ── Placement Mode Indicator ── */}
      {placementMode && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[1000] glass rounded-xl px-4 py-2.5 flex items-center gap-2.5 shadow-xl shadow-black/30 animate-scale-in">
          <MousePointerClick className="w-4 h-4 text-canopy-400 animate-pulse" />
          <span className="text-xs font-semibold text-white">
            Click on the map to set your{" "}
            <span className="text-canopy-400">
              {placementMode === "origin" ? "starting point" : "destination"}
            </span>
          </span>
        </div>
      )}

      {/* ── Map Legend ── */}
      {hasRoute && (
        <div className="absolute top-4 left-4 z-[1000] glass rounded-xl px-3 py-2 flex items-center gap-3 animate-fade-in">
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-[3px] rounded-full bg-canopy-500" />
            <span className="text-[10px] font-semibold text-canopy-300">Green</span>
          </div>
          <div className="w-px h-3 bg-white/[0.06]" />
          <div className="flex items-center gap-1.5">
            <div className="w-5 h-[3px] rounded-full bg-slate-400" />
            <span className="text-[10px] font-semibold text-slate-400">Standard</span>
          </div>
        </div>
      )}

      {/* ── Route Info Badge ── */}
      {hasRoute && (
        <div className="absolute top-4 right-4 z-[1000] glass rounded-xl px-3 py-2 flex items-center gap-2 animate-fade-in">
          <span className="text-xs">
            {activeRoute === "green" ? "🌿" : "📍"}
          </span>
          <span className="text-[11px] font-semibold text-white">
            {activeRoute === "green"
              ? routeData.green.durationText
              : routeData.standard.durationText}
          </span>
          <span className="text-[10px] text-slate-500">
            {activeRoute === "green"
              ? routeData.green.distanceText
              : routeData.standard.distanceText}
          </span>
        </div>
      )}

      {/* ── Loading Overlay ── */}
      {isCalculating && (
        <div className="absolute inset-0 z-[1000] flex items-center justify-center bg-bark-950/50 backdrop-blur-sm">
          <div className="text-center glass rounded-2xl px-8 py-6 animate-scale-in">
            <Loader2 className="w-8 h-8 text-canopy-400 animate-spin mx-auto mb-3" />
            <p className="text-sm font-semibold text-white">Computing routes…</p>
            <p className="text-xs text-slate-500 mt-1">
              Fetching real road geometry from OSRM
            </p>
          </div>
        </div>
      )}

      {/* ── Leaflet Map ── */}
      <MapContainer
        center={MAP_DEFAULTS.center}
        zoom={MAP_DEFAULTS.zoom}
        zoomControl={true}
        className="h-full w-full"
        style={{ background: "#0a0b0c" }}
      >
        <TileLayer
          key={currentLayer.id}
          url={currentLayer.url}
          attribution={currentLayer.attribution}
          maxZoom={MAP_DEFAULTS.maxZoom}
        />

        {/* Map click handler for placement */}
        <MapClickHandler
          placementMode={placementMode}
          onMapClick={onMapClick}
          onOriginUpdate={onOriginUpdate}
          onDestinationUpdate={onDestinationUpdate}
        />

        {/* Fly to single point */}
        {flyTarget && <FlyToHelper point={flyTarget} />}

        {/* Fit bounds to route */}
        <FitBoundsHelper polyline={activePolyline} shouldFit={hasRoute} />

        {/* ── Origin Marker ── */}
        {origin && (
          <Marker position={[origin.lat, origin.lng]} icon={startIcon}>
            <Popup>
              <div className="min-w-[160px]">
                <p className="text-xs font-bold text-emerald-600 mb-1">📍 Start</p>
                <p className="text-xs text-gray-700 leading-relaxed">
                  {origin.shortName || origin.name}
                </p>
              </div>
            </Popup>
          </Marker>
        )}

        {/* ── Destination Marker ── */}
        {destination && (
          <Marker position={[destination.lat, destination.lng]} icon={endIcon}>
            <Popup>
              <div className="min-w-[160px]">
                <p className="text-xs font-bold text-blue-600 mb-1">🏁 Destination</p>
                <p className="text-xs text-gray-700 leading-relaxed">
                  {destination.shortName || destination.name}
                </p>
              </div>
            </Popup>
          </Marker>
        )}

        {/* ── Route Polylines ── */}
        {hasRoute && (
          <>
            {/* Standard route */}
            <Polyline
              positions={standardPolyline}
              pathOptions={{
                color: routeData.standard.color,
                weight: activeRoute === "standard" ? 5 : 3,
                opacity: activeRoute === "standard" ? 0.85 : 0.25,
                dashArray: activeRoute === "standard" ? null : "6 10",
                lineCap: "round",
                lineJoin: "round",
              }}
            />

            {/* Green route glow */}
            <Polyline
              positions={greenPolyline}
              pathOptions={{
                color: "#22c55e",
                weight: activeRoute === "green" ? 14 : 0,
                opacity: 0.1,
                lineCap: "round",
                lineJoin: "round",
              }}
            />

            {/* Green route */}
            <Polyline
              positions={greenPolyline}
              pathOptions={{
                color: routeData.green.color,
                weight: activeRoute === "green" ? 5 : 3,
                opacity: activeRoute === "green" ? 1 : 0.25,
                dashArray: activeRoute === "green" ? null : "6 10",
                lineCap: "round",
                lineJoin: "round",
              }}
            />
          </>
        )}
      </MapContainer>

      {/* ── Layer Control ── */}
      <LayerControl activeLayer={activeLayer} onLayerChange={setActiveLayer} />
    </div>
  );
}
