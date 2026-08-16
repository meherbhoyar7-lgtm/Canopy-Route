import {
  Activity,
  Clock,
  Heart,
  Wind,
  TreePine,
  Umbrella,
  Volume2,
  Sparkles,
  Droplets,
} from "lucide-react";

/**
 * AnalyticsWidget — Biophilic health & environment metrics
 * All values are algorithmically derived from actual route data.
 */
export default function AnalyticsWidget({ analytics }) {
  const metrics = [
    {
      icon: Clock,
      label: "Green Exposure",
      value: `${analytics.greenExposureMinutes} min`,
      sub: "Under tree canopy",
      gradient: "from-emerald-500/15 to-emerald-600/5",
      iconColor: "text-emerald-400",
    },
    {
      icon: Heart,
      label: "Cortisol Reduction",
      value: analytics.cortisolReduction,
      sub: "Estimated stress ↓",
      gradient: "from-rose-500/15 to-rose-600/5",
      iconColor: "text-rose-400",
    },
    {
      icon: Wind,
      label: "AQI Improvement",
      value: analytics.aqiImprovement,
      sub: "Air quality gain",
      gradient: "from-sky-500/15 to-sky-600/5",
      iconColor: "text-sky-400",
    },
    {
      icon: TreePine,
      label: "Trees Along Route",
      value: analytics.treesEncountered.toLocaleString(),
      sub: "Street & park trees",
      gradient: "from-emerald-500/15 to-emerald-600/5",
      iconColor: "text-emerald-400",
    },
    {
      icon: Umbrella,
      label: "UV Reduction",
      value: analytics.uvReduction,
      sub: "Less sun exposure",
      gradient: "from-amber-500/15 to-amber-600/5",
      iconColor: "text-amber-400",
    },
    {
      icon: Volume2,
      label: "Noise Reduction",
      value: analytics.noiseReduction,
      sub: "Quieter environment",
      gradient: "from-violet-500/15 to-violet-600/5",
      iconColor: "text-violet-400",
    },
  ];

  return (
    <div className="space-y-2.5">
      {/* ── Section Title ── */}
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 rounded-md bg-canopy-500/10 flex items-center justify-center">
          <Activity className="w-3 h-3 text-canopy-400" />
        </div>
        <h3 className="font-display text-[13px] font-bold text-white tracking-tight">
          Biophilic Analytics
        </h3>
        <span className="text-[9px] font-semibold text-canopy-600 bg-canopy-500/8 px-1.5 py-0.5 rounded-md">
          RESEARCH-BASED
        </span>
      </div>

      {/* ── Metrics Grid ── */}
      <div className="grid grid-cols-3 gap-1.5">
        {metrics.map((m, i) => {
          const Icon = m.icon;
          return (
            <div
              key={m.label}
              className="metric-card glass rounded-xl p-2.5 cursor-default"
            >
              <div className={`w-7 h-7 rounded-lg bg-gradient-to-br ${m.gradient} flex items-center justify-center mb-2`}>
                <Icon className={`w-3.5 h-3.5 ${m.iconColor}`} />
              </div>
              <p className="font-display text-base font-extrabold text-white leading-tight">
                {m.value}
              </p>
              <p className="text-[10px] font-semibold text-slate-400 mt-0.5 leading-tight">
                {m.label}
              </p>
              <p className="text-[9px] text-slate-600 mt-0.5">{m.sub}</p>
            </div>
          );
        })}
      </div>

      {/* ── Bottom Stats Bar ── */}
      <div className="glass rounded-xl p-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-md bg-canopy-500/10 flex items-center justify-center">
            <Droplets className="w-3 h-3 text-canopy-400" />
          </div>
          <p className="text-[11px] text-slate-400">
            Canopy:{" "}
            <span className="text-canopy-300 font-bold">{analytics.avgCanopyCover}</span>
          </p>
        </div>
        <div className="px-2 py-1 rounded-lg bg-canopy-500/8 border border-canopy-500/12">
          <span className="text-[10px] font-bold text-canopy-400">
            O₂ {analytics.oxygenBoost}
          </span>
        </div>
      </div>

      {/* ── Methodology Note ── */}
      <p className="text-[9px] text-slate-600 leading-relaxed px-1">
        Estimates based on USDA Forest Service urban canopy research,
        EPA air quality models, and Frontiers in Psychology cortisol studies.
        Actual values may vary by season and weather conditions.
      </p>
    </div>
  );
}
