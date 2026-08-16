import { useState } from "react";
import { ChevronDown, ChevronUp, ListOrdered } from "lucide-react";
import { MANEUVER_ICONS } from "../data/constants";

/**
 * DirectionsPanel — Collapsible turn-by-turn directions from OSRM
 */
export default function DirectionsPanel({ route, activeRoute }) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!route?.steps?.length) return null;

  const steps = route.steps;
  const displaySteps = isExpanded ? steps : steps.slice(0, 4);

  return (
    <div className="space-y-2.5">
      {/* ── Section Title ── */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-md bg-canopy-500/10 flex items-center justify-center">
            <ListOrdered className="w-3 h-3 text-canopy-400" />
          </div>
          <h3 className="font-display text-[13px] font-bold text-white tracking-tight">
            Directions
          </h3>
          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md ${
            activeRoute === "green"
              ? "bg-canopy-500/10 text-canopy-400"
              : "bg-slate-500/10 text-slate-400"
          }`}>
            {activeRoute === "green" ? "GREEN" : "STANDARD"}
          </span>
        </div>
        <span className="text-[10px] text-slate-500">
          {steps.length} steps
        </span>
      </div>

      {/* ── Steps List ── */}
      <div className="glass rounded-xl overflow-hidden divide-y divide-white/[0.03]">
        {displaySteps.map((step, i) => {
          const emoji = MANEUVER_ICONS[step.type] || "➡️";
          return (
            <div
              key={i}
              className="step-item flex items-start gap-3 px-3.5 py-2.5"
              style={{ animationDelay: `${i * 0.04}s` }}
            >
              <div className="w-6 h-6 rounded-md bg-white/[0.03] flex items-center justify-center shrink-0 mt-0.5">
                <span className="text-xs">{emoji}</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  {step.instruction}
                </p>
                <p className="text-[10px] text-slate-600 mt-0.5">
                  {step.distance}
                </p>
              </div>
              <span className="text-[10px] text-slate-600 font-mono shrink-0 mt-0.5">
                {i + 1}
              </span>
            </div>
          );
        })}

        {/* Expand/Collapse */}
        {steps.length > 4 && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full flex items-center justify-center gap-1.5 py-2.5 text-[11px] font-semibold text-canopy-400/70 hover:text-canopy-400 hover:bg-canopy-500/5 transition-colors cursor-pointer"
          >
            {isExpanded ? (
              <>
                <ChevronUp className="w-3.5 h-3.5" />
                Show less
              </>
            ) : (
              <>
                <ChevronDown className="w-3.5 h-3.5" />
                Show all {steps.length} steps
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
}
