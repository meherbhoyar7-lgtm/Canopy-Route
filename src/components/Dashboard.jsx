import RouteInput from "./RouteInput";
import RouteComparator from "./RouteComparator";
import AnalyticsWidget from "./AnalyticsWidget";
import DirectionsPanel from "./DirectionsPanel";
import { Loader2, AlertCircle, MapPinPlus } from "lucide-react";

/**
 * Dashboard — Left panel master layout
 */
export default function Dashboard({
  origin,
  destination,
  onOriginChange,
  onDestinationChange,
  onCalculate,
  onSwap,
  onClear,
  isCalculating,
  routeData,
  activeRoute,
  onRouteToggle,
  travelMode,
  onTravelModeChange,
  error,
  placementMode,
  onPlacementMode,
}) {
  const hasRoute = !!routeData;

  return (
    <div className="flex flex-col h-full">
      {/* ── Route Inputs ── */}
      <div className="p-4 pb-3">
        <RouteInput
          origin={origin}
          destination={destination}
          onOriginChange={onOriginChange}
          onDestinationChange={onDestinationChange}
          onCalculate={onCalculate}
          onSwap={onSwap}
          onClear={onClear}
          isCalculating={isCalculating}
          travelMode={travelMode}
          onTravelModeChange={onTravelModeChange}
          placementMode={placementMode}
          onPlacementMode={onPlacementMode}
          hasRoute={hasRoute}
        />
      </div>

      {/* ── Error Message ── */}
      {error && (
        <div className="mx-4 mb-3 px-3.5 py-2.5 rounded-xl bg-red-500/8 border border-red-500/15 flex items-start gap-2.5 animate-fade-in-up">
          <AlertCircle className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
          <p className="text-xs text-red-300/90 leading-relaxed">{error}</p>
        </div>
      )}

      {/* ── Scrollable Results Area ── */}
      <div className="flex-1 overflow-y-auto px-4 pb-6 space-y-3">
        {/* Loading State */}
        {isCalculating && (
          <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-canopy-500/15 to-canopy-600/10 flex items-center justify-center mb-4 animate-pulse-green">
              <Loader2 className="w-6 h-6 text-canopy-400 animate-spin" />
            </div>
            <p className="text-sm text-canopy-300 font-semibold">
              Calculating routes…
            </p>
            <p className="text-xs text-slate-500 mt-1.5 max-w-[240px] leading-relaxed">
              Fetching real road data, analyzing canopy coverage, computing biophilic metrics
            </p>
            <div className="mt-5 w-52 h-1 rounded-full bg-bark-800 overflow-hidden">
              <div className="h-full rounded-full bg-gradient-to-r from-canopy-600 to-canopy-400 animate-progress" />
            </div>
          </div>
        )}

        {/* Results */}
        {hasRoute && !isCalculating && (
          <>
            <div className="animate-fade-in-up">
              <RouteComparator
                standardRoute={routeData.standard}
                greenRoute={routeData.green}
                activeRoute={activeRoute}
                onRouteToggle={onRouteToggle}
                analytics={routeData.analytics}
                travelMode={travelMode}
              />
            </div>

            <div className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <AnalyticsWidget analytics={routeData.analytics} />
            </div>

            <div className="animate-fade-in-up" style={{ animationDelay: "0.18s" }}>
              <DirectionsPanel
                route={activeRoute === "green" ? routeData.green : routeData.standard}
                activeRoute={activeRoute}
              />
            </div>
          </>
        )}

        {/* Empty State */}
        {!hasRoute && !isCalculating && !error && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-14 h-14 rounded-2xl bg-canopy-500/8 border border-canopy-500/10 flex items-center justify-center mb-4">
              <MapPinPlus className="w-6 h-6 text-canopy-600/60" />
            </div>
            <p className="text-sm text-slate-400 font-medium leading-relaxed">
              Search for places or click on the map
              <br />
              <span className="text-slate-500">to set your start and destination</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
