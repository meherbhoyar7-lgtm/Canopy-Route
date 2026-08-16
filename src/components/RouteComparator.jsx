import {
  TreePine,
  Leaf,
  ArrowRight,
  Timer,
  Ruler,
  Sun,
  Shield,
  Thermometer,
  Footprints,
  Bike,
} from "lucide-react";

/**
 * RouteComparator — Visual comparison of Standard vs Green route
 * using real calculated data from OSRM.
 */
export default function RouteComparator({
  standardRoute,
  greenRoute,
  activeRoute,
  onRouteToggle,
  analytics,
  travelMode,
}) {
  const ModeIcon = travelMode === "cycling" ? Bike : Footprints;

  const comparisonRows = [
    {
      label: "Distance",
      standard: standardRoute.distanceText,
      green: greenRoute.distanceText,
      diff: analytics.extraDistance,
    },
    {
      label: "Duration",
      standard: standardRoute.durationText,
      green: greenRoute.durationText,
      diff: analytics.extraTime,
    },
    {
      label: "Shade Coverage",
      standard: `${standardRoute.shadePercent}%`,
      green: `${greenRoute.shadePercent}%`,
      diff: analytics.shadeDifference,
      highlight: true,
    },
    {
      label: "Temperature",
      standard: "Baseline",
      green: analytics.tempReduction,
      diff: analytics.tempReduction,
      highlight: true,
    },
    {
      label: "Air Quality",
      standard: "Baseline",
      green: `${analytics.aqiImprovement} AQI`,
      diff: `${analytics.aqiImprovement}`,
      highlight: true,
    },
  ];

  return (
    <div className="space-y-2.5">
      {/* ── Section Title ── */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-md bg-canopy-500/10 flex items-center justify-center">
            <ModeIcon className="w-3 h-3 text-canopy-400" />
          </div>
          <h3 className="font-display text-[13px] font-bold text-white tracking-tight">
            Route Comparison
          </h3>
        </div>
      </div>

      {/* ── Route Toggle Cards ── */}
      <div className="grid grid-cols-2 gap-2">
        {/* Standard Route */}
        <button
          id="btn-route-standard"
          onClick={() => onRouteToggle("standard")}
          className={`relative p-3 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
            activeRoute === "standard"
              ? "border-slate-400/30 bg-slate-500/8 shadow-lg shadow-slate-500/5"
              : "border-white/[0.04] bg-bark-800/40 hover:border-white/[0.08]"
          }`}
        >
          <div className="flex items-center gap-1.5 mb-2">
            <div className="w-2 h-2 rounded-full bg-slate-400" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Standard
            </span>
          </div>
          <p className="font-display text-xl font-extrabold text-white leading-none">
            {standardRoute.durationText}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">{standardRoute.distanceText}</p>
          <div className="mt-2.5 flex items-center gap-1 px-2 py-1 rounded-md bg-orange-500/8 w-fit">
            <Sun className="w-3 h-3 text-orange-400/60" />
            <span className="text-[9px] font-semibold text-orange-400/70">
              {standardRoute.shadePercent}% shade
            </span>
          </div>
        </button>

        {/* Green Route */}
        <button
          id="btn-route-green"
          onClick={() => onRouteToggle("green")}
          className={`relative p-3 rounded-xl border text-left transition-all duration-200 cursor-pointer ${
            activeRoute === "green"
              ? "border-canopy-500/30 bg-canopy-500/6 shadow-lg shadow-canopy-500/5"
              : "border-white/[0.04] bg-bark-800/40 hover:border-canopy-500/15"
          }`}
        >
          <div className="absolute -top-2 right-2.5 px-2 py-0.5 rounded-full bg-gradient-to-r from-canopy-500 to-canopy-600 text-[8px] font-extrabold uppercase tracking-wider text-white shadow-sm shadow-canopy-500/20">
            ✦ Recommended
          </div>
          <div className="flex items-center gap-1.5 mb-2">
            <div className="w-2 h-2 rounded-full bg-canopy-400 animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-canopy-400">
              Green
            </span>
          </div>
          <p className="font-display text-xl font-extrabold text-white leading-none">
            {greenRoute.durationText}
          </p>
          <p className="text-[11px] text-slate-500 mt-1">{greenRoute.distanceText}</p>
          <div className="mt-2.5 flex items-center gap-1 px-2 py-1 rounded-md bg-canopy-500/10 w-fit">
            <TreePine className="w-3 h-3 text-canopy-400" />
            <span className="text-[9px] font-semibold text-canopy-400">
              {greenRoute.shadePercent}% shade
            </span>
          </div>
        </button>
      </div>

      {/* ── Nature Dose Banner ── */}
      <div className="relative overflow-hidden rounded-xl p-3 bg-gradient-to-r from-canopy-600/10 via-canopy-500/6 to-transparent border border-canopy-500/15">
        <div className="absolute -top-8 -right-8 w-24 h-24 bg-canopy-400/5 rounded-full blur-2xl" />
        <div className="flex items-center justify-between relative">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-canopy-500/15 flex items-center justify-center">
              <Leaf className="w-4 h-4 text-canopy-400" />
            </div>
            <div>
              <p className="text-[11px] font-bold text-canopy-300">
                Nature Dose
              </p>
              <p className="text-[10px] text-canopy-500/60 mt-0.5">
                {analytics.extraTime} for {analytics.shadeDifference} more shade
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-display text-base font-extrabold text-canopy-300">
              {analytics.tempReduction}
            </p>
            <p className="text-[9px] text-canopy-600 font-medium">cooler path</p>
          </div>
        </div>
      </div>

      {/* ── Comparison Table ── */}
      <div className="glass rounded-xl overflow-hidden divide-y divide-white/[0.03]">
        {comparisonRows.map((row) => (
          <div key={row.label} className="flex items-center justify-between px-3.5 py-2">
            <span className="text-[11px] text-slate-500 w-24">{row.label}</span>
            <span className="text-[11px] text-slate-400 font-mono w-18 text-center">
              {row.standard}
            </span>
            <ArrowRight className="w-3 h-3 text-white/10" />
            <span className="text-[11px] text-canopy-300 font-mono font-semibold w-18 text-center">
              {row.green}
            </span>
            <span
              className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md min-w-[44px] text-center ${
                row.highlight
                  ? "bg-canopy-500/12 text-canopy-400"
                  : "bg-white/[0.03] text-slate-500"
              }`}
            >
              {row.diff}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
