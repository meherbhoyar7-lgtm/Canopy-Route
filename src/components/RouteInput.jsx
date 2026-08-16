import { useState, useCallback, useRef, useEffect } from "react";
import {
  MapPin,
  Navigation,
  Loader2,
  Sparkles,
  ArrowDownUp,
  X,
  Search,
  Crosshair,
  MousePointerClick,
} from "lucide-react";
import { searchPlaces, debounce } from "../utils/geocoding";
import { TRAVEL_MODES } from "../data/constants";

/**
 * RouteInput — Search-powered location inputs with autocomplete,
 * map click placement, current location, and travel mode selector.
 */
export default function RouteInput({
  origin,
  destination,
  onOriginChange,
  onDestinationChange,
  onCalculate,
  onSwap,
  onClear,
  isCalculating,
  travelMode,
  onTravelModeChange,
  placementMode,
  onPlacementMode,
  hasRoute,
}) {
  return (
    <div className="space-y-3">
      {/* ── Travel Mode Selector ── */}
      <div className="flex items-center gap-1.5 p-1 rounded-xl bg-bark-800/60 border border-white/[0.04]">
        {TRAVEL_MODES.map((mode) => (
          <button
            key={mode.id}
            onClick={() => onTravelModeChange(mode.id)}
            className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer ${
              travelMode === mode.id
                ? "bg-canopy-500/15 text-canopy-300 border border-canopy-500/20 shadow-sm"
                : "text-slate-500 hover:text-slate-300 border border-transparent"
            }`}
          >
            <span className="text-sm">{mode.icon}</span>
            {mode.label}
          </button>
        ))}
      </div>

      {/* ── Location Inputs Card ── */}
      <div className="glass rounded-2xl p-3 space-y-1.5">
        {/* Origin */}
        <LocationSearchInput
          id="origin"
          icon={<div className="w-3 h-3 rounded-full bg-canopy-500 shadow-sm shadow-canopy-500/30" />}
          placeholder="Choose starting point…"
          value={origin}
          onChange={onOriginChange}
          placementMode={placementMode}
          onPlacementMode={onPlacementMode}
          fieldKey="origin"
          accentColor="canopy"
        />

        {/* Connector + Swap */}
        <div className="flex items-center px-4">
          <div className="flex-1 border-t border-dashed border-white/[0.06]" />
          <button
            onClick={onSwap}
            disabled={!origin && !destination}
            className="mx-2 w-7 h-7 rounded-lg bg-bark-800 border border-white/[0.06] flex items-center justify-center text-slate-500 hover:text-canopy-400 hover:border-canopy-500/20 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
            title="Swap origin & destination"
          >
            <ArrowDownUp className="w-3.5 h-3.5" />
          </button>
          <div className="flex-1 border-t border-dashed border-white/[0.06]" />
        </div>

        {/* Destination */}
        <LocationSearchInput
          id="destination"
          icon={<Navigation className="w-3 h-3 text-sky-400" />}
          placeholder="Choose destination…"
          value={destination}
          onChange={onDestinationChange}
          placementMode={placementMode}
          onPlacementMode={onPlacementMode}
          fieldKey="destination"
          accentColor="sky"
        />
      </div>

      {/* ── Action Buttons ── */}
      <div className="flex gap-2">
        <button
          id="btn-calculate-route"
          onClick={onCalculate}
          disabled={isCalculating || !origin || !destination}
          className="group relative flex-1 py-3 rounded-xl font-display font-semibold text-sm text-white overflow-hidden transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-canopy-600 via-canopy-500 to-canopy-600 transition-all duration-300 group-hover:from-canopy-500 group-hover:via-canopy-400 group-hover:to-canopy-500 group-disabled:from-canopy-800 group-disabled:to-canopy-800" />
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity shimmer-bg" />
          <span className="relative flex items-center justify-center gap-2">
            {isCalculating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Calculating…
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                {hasRoute ? "Recalculate Route" : "Calculate Green Route"}
              </>
            )}
          </span>
        </button>

        {(origin || destination) && (
          <button
            onClick={onClear}
            className="w-11 h-11 rounded-xl bg-bark-800 border border-white/[0.06] flex items-center justify-center text-slate-500 hover:text-red-400 hover:border-red-500/20 transition-all duration-200 cursor-pointer"
            title="Clear all"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

/**
 * LocationSearchInput — Individual search input with autocomplete dropdown
 * and "pick on map" functionality.
 */
function LocationSearchInput({
  id,
  icon,
  placeholder,
  value,
  onChange,
  placementMode,
  onPlacementMode,
  fieldKey,
  accentColor,
}) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isFocused, setIsFocused] = useState(false);
  const [isSearching, setIsSearching] = useState(false);
  const inputRef = useRef(null);
  const dropdownRef = useRef(null);

  const isPlacing = placementMode === fieldKey;

  // Debounced search
  const debouncedSearch = useCallback(
    debounce(async (q) => {
      if (q.length < 3) {
        setResults([]);
        return;
      }
      setIsSearching(true);
      const places = await searchPlaces(q);
      setResults(places);
      setIsSearching(false);
    }, 350),
    []
  );

  const handleInputChange = (e) => {
    const val = e.target.value;
    setQuery(val);
    debouncedSearch(val);
  };

  const handleSelect = (place) => {
    onChange(place);
    setQuery("");
    setResults([]);
    inputRef.current?.blur();
  };

  const handleFocus = () => {
    setIsFocused(true);
    if (value) {
      setQuery(value.shortName || value.name || "");
    }
  };

  const handleBlur = () => {
    // Delay blur to allow click on dropdown
    setTimeout(() => {
      setIsFocused(false);
      setQuery("");
      setResults([]);
    }, 200);
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { reverseGeocode } = await import("../utils/geocoding");
        const loc = await reverseGeocode(pos.coords.latitude, pos.coords.longitude);
        if (loc) onChange(loc);
      },
      (err) => console.error("Geolocation error:", err),
      { enableHighAccuracy: true }
    );
  };

  const showDropdown = isFocused && (results.length > 0 || isSearching || query.length >= 3);

  return (
    <div className="relative">
      <div
        className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl transition-all duration-200 ${
          isPlacing
            ? "bg-canopy-500/10 border border-canopy-500/30 ring-1 ring-canopy-500/15"
            : isFocused
              ? `bg-bark-800 border border-${accentColor}-500/30 ring-1 ring-${accentColor}-500/10`
              : "bg-bark-800/60 border border-white/[0.04] hover:border-white/[0.08]"
        }`}
      >
        {/* Icon */}
        <div className="w-7 h-7 rounded-lg bg-white/[0.04] flex items-center justify-center shrink-0">
          {icon}
        </div>

        {/* Input / Display */}
        {isFocused ? (
          <input
            ref={inputRef}
            id={`input-${id}`}
            type="text"
            value={query}
            onChange={handleInputChange}
            onBlur={handleBlur}
            autoFocus
            placeholder={placeholder}
            className="flex-1 bg-transparent text-sm text-white placeholder:text-slate-600 focus:outline-none"
          />
        ) : (
          <button
            onClick={() => {
              setIsFocused(true);
              setTimeout(() => inputRef.current?.focus(), 50);
            }}
            className="flex-1 text-left text-sm truncate cursor-text"
          >
            {value ? (
              <span className="text-white font-medium">{value.shortName || value.name}</span>
            ) : (
              <span className="text-slate-600">{placeholder}</span>
            )}
          </button>
        )}

        {/* Action buttons */}
        <div className="flex items-center gap-1 shrink-0">
          {!isFocused && (
            <>
              <button
                onClick={handleUseCurrentLocation}
                className="w-7 h-7 rounded-lg hover:bg-white/[0.04] flex items-center justify-center text-slate-600 hover:text-canopy-400 transition-colors cursor-pointer"
                title="Use current location"
              >
                <Crosshair className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => onPlacementMode(isPlacing ? null : fieldKey)}
                className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
                  isPlacing
                    ? "bg-canopy-500/20 text-canopy-400"
                    : "hover:bg-white/[0.04] text-slate-600 hover:text-canopy-400"
                }`}
                title="Pick on map"
              >
                <MousePointerClick className="w-3.5 h-3.5" />
              </button>
            </>
          )}
          {isFocused && isSearching && (
            <Loader2 className="w-4 h-4 text-canopy-500 animate-spin" />
          )}
        </div>
      </div>

      {/* Placement mode hint */}
      {isPlacing && (
        <p className="mt-1 text-[10px] text-canopy-400 font-medium pl-3 animate-fade-in">
          ← Click anywhere on the map to set this point
        </p>
      )}

      {/* Search Results Dropdown */}
      {showDropdown && (
        <div ref={dropdownRef} className="search-dropdown">
          {isSearching && results.length === 0 && (
            <div className="flex items-center gap-2.5 px-4 py-3">
              <Loader2 className="w-4 h-4 text-canopy-500 animate-spin" />
              <span className="text-xs text-slate-400">Searching…</span>
            </div>
          )}
          {!isSearching && results.length === 0 && query.length >= 3 && (
            <div className="flex items-center gap-2.5 px-4 py-3">
              <Search className="w-4 h-4 text-slate-600" />
              <span className="text-xs text-slate-500">No results found</span>
            </div>
          )}
          {results.map((place) => (
            <button
              key={place.id}
              onMouseDown={() => handleSelect(place)}
              className="search-dropdown-item w-full text-left flex items-start gap-2.5"
            >
              <MapPin className="w-3.5 h-3.5 text-canopy-500/70 mt-0.5 shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-medium text-white truncate">
                  {place.shortName}
                </p>
                <p className="text-[10px] text-slate-500 truncate mt-0.5">
                  {place.name}
                </p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
