import { TreePine, Leaf, Github } from "lucide-react";

/**
 * Header — Premium top bar with animated branding
 */
export default function Header() {
  return (
    <header className="flex items-center justify-between px-5 py-2.5 border-b border-white/[0.04] bg-bark-900/80 backdrop-blur-xl">
      {/* ── Brand ── */}
      <div className="flex items-center gap-2.5">
        <div className="relative">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-canopy-500 to-canopy-700 flex items-center justify-center shadow-lg shadow-canopy-500/15">
            <TreePine className="w-4.5 h-4.5 text-white" strokeWidth={2.5} />
          </div>
          <Leaf className="absolute -top-1 -right-1.5 w-3 h-3 text-canopy-400 animate-float" />
        </div>
        <div>
          <h1 className="font-display text-lg font-bold tracking-tight text-white leading-tight">
            Canopy<span className="text-canopy-400">Route</span>
          </h1>
          <p className="text-[9px] font-semibold text-canopy-600 uppercase tracking-[0.2em] leading-none">
            Biophilic Navigator
          </p>
        </div>
      </div>

      {/* ── Right section ── */}
      <div className="flex items-center gap-3">
        <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-canopy-500/8 border border-canopy-500/15 text-[10px] font-semibold text-canopy-400/80 uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-canopy-400 animate-pulse" />
          Live Routing
        </div>
      </div>
    </header>
  );
}
