import { useState, useCallback } from "react";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";
import MapView from "./components/MapView";
import { calculateRoutes } from "./utils/routing";

/**
 * App — Root component
 * Manages the full route calculation lifecycle and split-screen layout.
 */
export default function App() {
  // ── Location state ──
  const [origin, setOrigin] = useState(null);       // { lat, lng, name, shortName }
  const [destination, setDestination] = useState(null);

  // ── Route calculation state ──
  const [routeData, setRouteData] = useState(null);  // { standard, green, analytics }
  const [isCalculating, setIsCalculating] = useState(false);
  const [error, setError] = useState(null);

  // ── UI state ──
  const [activeRoute, setActiveRoute] = useState("green");
  const [travelMode, setTravelMode] = useState("walking");
  const [placementMode, setPlacementMode] = useState(null); // "origin" | "destination" | null

  /**
   * Calculate routes using real OSRM data
   */
  const handleCalculate = useCallback(async () => {
    if (!origin || !destination) {
      setError("Please set both a starting point and destination");
      return;
    }

    setIsCalculating(true);
    setError(null);
    setRouteData(null);

    try {
      const data = await calculateRoutes(origin, destination, travelMode);
      setRouteData(data);
      setActiveRoute("green");
    } catch (err) {
      console.error("Route calculation failed:", err);
      setError(err.message || "Failed to calculate route. Please try different locations.");
    } finally {
      setIsCalculating(false);
    }
  }, [origin, destination, travelMode]);

  /**
   * Handle map click for placing origin/destination markers
   */
  const handleMapClick = useCallback((location) => {
    if (placementMode === "origin") {
      setOrigin(location);
      setPlacementMode(destination ? null : "destination");
      setRouteData(null);
    } else if (placementMode === "destination") {
      setDestination(location);
      setPlacementMode(null);
      setRouteData(null);
    } else if (!origin) {
      setOrigin(location);
      setPlacementMode("destination");
      setRouteData(null);
    } else if (!destination) {
      setDestination(location);
      setPlacementMode(null);
      setRouteData(null);
    }
  }, [placementMode, origin, destination]);

  /**
   * Swap origin and destination
   */
  const handleSwap = useCallback(() => {
    const temp = origin;
    setOrigin(destination);
    setDestination(temp);
    setRouteData(null);
  }, [origin, destination]);

  /**
   * Clear all route data and locations
   */
  const handleClear = useCallback(() => {
    setOrigin(null);
    setDestination(null);
    setRouteData(null);
    setError(null);
    setPlacementMode(null);
  }, []);

  return (
    <div className="flex flex-col h-screen w-screen bg-bark-950 overflow-hidden">
      <Header />

      <main className="flex flex-1 overflow-hidden">
        {/* ── Left Panel: Dashboard ── */}
        <aside className="w-[440px] min-w-[400px] flex flex-col overflow-y-auto border-r border-white/[0.04] bg-bark-900/50">
          <Dashboard
            origin={origin}
            destination={destination}
            onOriginChange={setOrigin}
            onDestinationChange={setDestination}
            onCalculate={handleCalculate}
            onSwap={handleSwap}
            onClear={handleClear}
            isCalculating={isCalculating}
            routeData={routeData}
            activeRoute={activeRoute}
            onRouteToggle={setActiveRoute}
            travelMode={travelMode}
            onTravelModeChange={setTravelMode}
            error={error}
            placementMode={placementMode}
            onPlacementMode={setPlacementMode}
          />
        </aside>

        {/* ── Right Panel: Map ── */}
        <section className="flex-1 relative">
          <MapView
            origin={origin}
            destination={destination}
            routeData={routeData}
            isCalculating={isCalculating}
            activeRoute={activeRoute}
            placementMode={placementMode}
            onMapClick={handleMapClick}
            onOriginUpdate={setOrigin}
            onDestinationUpdate={setDestination}
          />
        </section>
      </main>
    </div>
  );
}
