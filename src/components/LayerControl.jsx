import { useState, useRef, useEffect } from "react";
import { Layers, X } from "lucide-react";
import { MAP_LAYERS } from "../data/constants";

/**
 * LayerControl — Google Maps-style map layer switcher
 * Shows a floating button that opens a panel with tile layer previews.
 */
export default function LayerControl({ activeLayer, onLayerChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const panelRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    const handleClick = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [isOpen]);

  return (
    <div className="absolute bottom-5 right-5 z-[1000]" ref={panelRef}>
      {/* ── Layer Panel ── */}
      {isOpen && (
        <div className="layer-panel absolute bottom-14 right-0 w-[280px] glass rounded-2xl p-3 shadow-2xl shadow-black/40">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-display text-xs font-bold text-white tracking-tight">
              Map Type
            </h4>
            <button
              onClick={() => setIsOpen(false)}
              className="w-6 h-6 rounded-md hover:bg-white/[0.05] flex items-center justify-center text-slate-500 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {MAP_LAYERS.map((layer) => (
              <button
                key={layer.id}
                onClick={() => {
                  onLayerChange(layer.id);
                  setIsOpen(false);
                }}
                className={`group relative rounded-xl overflow-hidden border-2 transition-all duration-200 cursor-pointer ${
                  activeLayer === layer.id
                    ? "border-canopy-500 shadow-md shadow-canopy-500/10"
                    : "border-transparent hover:border-white/10"
                }`}
              >
                {/* Preview image */}
                <div className="aspect-square bg-bark-800 flex items-center justify-center overflow-hidden">
                  <img
                    src={layer.preview}
                    alt={layer.name}
                    className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-opacity"
                    loading="lazy"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                  {/* Fallback if image fails */}
                  <span className="absolute text-xl">{layer.icon}</span>
                </div>
                {/* Label */}
                <div className={`px-1.5 py-1.5 text-center ${
                  activeLayer === layer.id ? "bg-canopy-500/10" : "bg-bark-800/50"
                }`}>
                  <span className={`text-[10px] font-semibold ${
                    activeLayer === layer.id ? "text-canopy-300" : "text-slate-400"
                  }`}>
                    {layer.name}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Toggle Button ── */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-lg transition-all duration-200 cursor-pointer ${
          isOpen
            ? "bg-canopy-500 text-white shadow-canopy-500/20"
            : "glass text-slate-300 hover:text-white hover:border-white/10"
        }`}
        title="Change map type"
      >
        <Layers className="w-4.5 h-4.5" />
      </button>
    </div>
  );
}
