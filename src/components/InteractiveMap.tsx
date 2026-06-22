import React, { useState, useMemo } from "react";
import { Destination, Package } from "../types";
import { destinationsList, packagesList } from "../data";
import { MapPin, Compass, Navigation, Info, Layers, Eye, Route, Calendar, ArrowRight, Sparkles, Sliders } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface InteractiveMapProps {
  onBookNow: (packageId: string) => void;
  highlightedPackageId?: string;
}

interface MapNode {
  id: string;
  name: string;
  type: string;
  x: number; // Percent from left
  y: number; // Percent from top
  elevation?: string;
  description: string;
  imageUrl?: string;
  isAnchor?: boolean;
}

export default function InteractiveMap({ onBookNow, highlightedPackageId }: InteractiveMapProps) {
  // Local state
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>("saif-ul-malook");
  const [selectedPkgId, setSelectedPkgId] = useState<string>(highlightedPackageId || "All");
  const [mapMode, setMapMode] = useState<"standard" | "elevation" | "satellite">("standard");

  // Define complete real spatial map nodes including the central Naran anchor
  const nodes = useMemo<MapNode[]>(() => {
    const list: MapNode[] = [
      {
        id: "naran-hub",
        name: "Naran (Valley Center)",
        type: "Hub",
        x: 48,
        y: 52,
        elevation: "7,900 ft",
        description: "The primary hospitality hub and central gateway of Kaghan Valley. Winding mountain jeeps, local heritage trout grids, and vibrant stargazing routes start here.",
        imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCF07CNz2IPT9q7YPo1Il9cwURE655OSvb2hmdBet20JisiXWfuRo58ULzlxbgj5flleHj3xH100f4ZDfxbFxXrX-WQwLOsbATVFgbDZ5GsRk102pWS2_FRvEUffDVvUmCqzj6CsGKUhI5ng7GK-613qurN1Cq-7pjONL6YCYdeZDEoqMt6LbVhWCCsrmDOSA79Zgo0TZPLNJDMvGm0DfKr58MTCJahcSaEWb40j_kr8gQTpxTWX2JwPEFQ_Uh_wdS8Oq8Gp6f_nU6c",
        isAnchor: true
      }
    ];

    destinationsList.forEach(dest => {
      // Find suitable matching coordinates on our custom vertical valley map
      let x = 50;
      let y = 50;

      switch (dest.id) {
        case "kiwai-town":
          x = 34; y = 90;
          break;
        case "siri-paye-meadows":
          x = 22; y = 78;
          break;
        case "manshi-peak":
          x = 42; y = 70;
          break;
        case "saif-ul-malook":
          x = 68; y = 48;
          break;
        case "lalazar-plateau":
          x = 76; y = 38;
          break;
        case "jalkhad-town":
          x = 40; y = 35;
          break;
        case "dudipatsar-lake":
          x = 60; y = 24;
          break;
        case "lulusar-lake":
          x = 38; y = 18;
          break;
        case "noori-top":
          x = 76; y = 16;
          break;
        case "babusar-top":
          x = 46; y = 7;
          break;
        default:
          break;
      }

      list.push({
        id: dest.id,
        name: dest.name,
        type: dest.category,
        x,
        y,
        elevation: dest.stats,
        description: dest.description,
        imageUrl: dest.imageUrl
      });
    });

    return list;
  }, []);

  // Map package routes list to geographical node sequences
  const packageRoutes = useMemo(() => {
    return {
      "luxury-escape-3d": ["kiwai-town", "naran-hub", "saif-ul-malook"],
      "family-adventure-5d": ["kiwai-town", "siri-paye-meadows", "naran-hub", "saif-ul-malook", "lalazar-plateau"],
      "trekker-paradise-7d": ["kiwai-town", "siri-paye-meadows", "manshi-peak", "naran-hub", "jalkhad-town", "dudipatsar-lake", "lulusar-lake", "noori-top"],
      "honeymoon-bliss-4d": ["kiwai-town", "siri-paye-meadows", "naran-hub", "saif-ul-malook"],
      "shogran-escape-2d": ["kiwai-town", "siri-paye-meadows"],
      "ultimate-trek-6d": ["kiwai-town", "naran-hub", "noori-top", "babusar-top"],
      "sharan-forest-4d": ["kiwai-town", "naran-hub"] // Sharan forest is close to Kiwai/Naran
    };
  }, []);

  // Filter logic: retrieve packages passing through active selectedNodeId
  const packagesPassingThrough = useMemo(() => {
    if (!selectedNodeId) return [];
    return packagesList.filter(pkg => {
      const stops = packageRoutes[pkg.id as keyof typeof packageRoutes] || [];
      return stops.includes(selectedNodeId);
    });
  }, [selectedNodeId, packageRoutes]);

  // Highlight sequence for selected Package
  const activeRouteStops = useMemo(() => {
    if (selectedPkgId === "All") return [];
    return packageRoutes[selectedPkgId as keyof typeof packageRoutes] || [];
  }, [selectedPkgId, packageRoutes]);

  // Selected Node structure object
  const selectedNode = useMemo(() => {
    return nodes.find(n => n.id === selectedNodeId) || null;
  }, [selectedNodeId, nodes]);

  // Calculate high-contrast styling based on mapMode
  const mapBackground = useMemo(() => {
    switch (mapMode) {
      case "satellite":
        return "bg-slate-950 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-950 via-slate-900 to-black";
      case "elevation":
        return "bg-neutral-900 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neutral-800 via-neutral-900 to-black text-white";
      case "standard":
      default:
        return "bg-stone-50 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-stone-100 via-stone-50 to-white";
    }
  }, [mapMode]);

  return (
    <div className="card-shadow border border-outline-variant/30 rounded-sm overflow-hidden bg-white max-w-[1280px] mx-auto px-4 md:px-6 py-8 space-y-6" id="interactive-map-section">
      
      {/* Detail header visual */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-outline-variant/20 pb-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="p-1 px-2.5 rounded-sm bg-peak-sunrise/10 text-peak-sunrise text-[10px] font-sans font-bold tracking-widest uppercase flex items-center gap-1.5 border border-peak-sunrise/20">
              <Sparkles className="w-3 h-3 text-peak-sunrise" /> Mountain Grid Spatial Context
            </span>
            <span className="text-secondary-brand/60 text-[10px] uppercase font-bold tracking-[0.2em]">Kaghan Highway Map</span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary-brand tracking-tight flex items-center gap-2">
            <Compass className="w-6 h-6 text-peak-sunrise" /> Kaghan Valley Interactive Route Guide
          </h2>
          <p className="text-xs text-on-surface-variant max-w-2xl leading-relaxed">
            Click on any trail junction, high peak, or beautiful lake to trace elevation stats, local folk stories, and discover custom itineraries passing directly through that coordinate.
          </p>
        </div>

        {/* Map Control Actions */}
        <div className="flex items-center gap-2 font-sans text-xs bg-surface-container-low p-1.5 rounded border border-outline-variant/20">
          <Sliders className="w-3.5 h-3.5 text-on-surface-variant/70 ml-1" />
          <button
            onClick={() => setMapMode("standard")}
            className={`px-3 py-1.5 rounded-sm uppercase tracking-wider font-bold duration-200 cursor-pointer text-[10px] ${
              mapMode === "standard" 
                ? "bg-primary-brand text-white" 
                : "text-on-surface-variant/80 hover:bg-neutral-200/50"
            }`}
          >
            Tactile
          </button>
          <button
            onClick={() => setMapMode("elevation")}
            className={`px-3 py-1.5 rounded-sm uppercase tracking-wider font-bold duration-200 cursor-pointer text-[10px] ${
              mapMode === "elevation" 
                ? "bg-secondary-brand text-white" 
                : "text-on-surface-variant/80 hover:bg-neutral-200/50"
            }`}
          >
            Altitude Outline
          </button>
          <button
            onClick={() => setMapMode("satellite")}
            className={`px-3 py-1.5 rounded-sm uppercase tracking-wider font-bold duration-200 cursor-pointer text-[10px] ${
              mapMode === "satellite" 
                ? "bg-cyan-900 text-white" 
                : "text-on-surface-variant/80 hover:bg-neutral-200/50"
            }`}
          >
            Cosmic Night
          </button>
        </div>
      </div>

      {/* Primary Selector Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        <div className="md:col-span-3 space-y-4">
          <div className="bg-stone-50/50 border border-outline-variant/20 rounded-sm p-4 space-y-4">
            <h4 className="font-serif text-sm font-bold text-primary-brand border-b border-outline-variant/20 pb-2 flex items-center gap-1.5">
              <Route className="w-4 h-4 text-secondary-brand" /> Filter Tour Itineraries
            </h4>
            <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1 no-scrollbar-y">
              <button
                onClick={() => setSelectedPkgId("All")}
                className={`w-full text-left p-2.5 rounded-sm border transition-all text-xs flex items-center justify-between cursor-pointer ${
                  selectedPkgId === "All"
                    ? "bg-primary-brand text-white border-primary-brand"
                    : "bg-white text-primary-brand hover:bg-stone-50 border-outline-variant/30"
                }`}
              >
                <span className="font-bold">Show Complete Valley Grid</span>
                <span className={`text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded ${selectedPkgId === "All" ? "bg-white/20 text-white" : "bg-neutral-100 text-neutral-600"}`}>All</span>
              </button>
              {packagesList.map(pkg => (
                <button
                  key={pkg.id}
                  onClick={() => {
                    setSelectedPkgId(pkg.id);
                    // Select first node of route as default review focus
                    const stops = packageRoutes[pkg.id as keyof typeof packageRoutes] || [];
                    if (stops.length > 0) {
                      setSelectedNodeId(stops[0]);
                    }
                  }}
                  className={`w-full text-left p-2.5 rounded-sm border transition-[all_duration_300ms] text-xs flex flex-col gap-0.5 cursor-pointer ${
                    selectedPkgId === pkg.id
                      ? "bg-secondary-brand text-white border-secondary-brand scale-[1.01]"
                      : "bg-white text-primary-brand hover:border-secondary-brand/40 border-outline-variant/30"
                  }`}
                >
                  <span className="font-bold line-clamp-1">{pkg.name}</span>
                  <span className={`text-[9px] font-mono tracking-wider ${selectedPkgId === pkg.id ? "text-peak-sunrise/95" : "text-secondary-brand/75"}`}>{pkg.duration} • {stopsCount(pkg.id)} Waypoints</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Stats Helper or Legend */}
          <div className="bg-stone-50/50 border border-outline-variant/20 rounded-sm p-4 space-y-3 font-sans text-xs">
            <h5 className="font-serif font-bold text-primary-brand text-[13px] border-b border-outline-variant/15 pb-1 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-secondary-brand" /> Map Legends & Elements
            </h5>
            <div className="space-y-2 text-[11px] text-on-surface-variant">
              <div className="flex items-center gap-2">
                <span className="w-3 h-[3px] bg-sky-400 block rounded" />
                <span>Kunhar River Stream</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-1 border-t-2 border-dashed border-amber-500 block" />
                <span>Kaghan Pass Highway (N-15 Route)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-4 h-4 rounded-full border-2 border-amber-500 bg-white flex items-center justify-center text-[8px] font-bold text-amber-500">★</span>
                <span>Active Package Waypoint</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-primary-brand border border-white block" />
                <span>Valley Central Hub (Anchor)</span>
              </div>
            </div>
          </div>
        </div>

        {/* The Vector Visual Map Middle Canvas */}
        <div className="md:col-span-6 relative aspect-square md:aspect-[4/5] lg:aspect-[4/4.5] border border-outline-variant/25 rounded-sm overflow-hidden flex flex-col justify-between">
          
          {/* Real Map Canvas Background Container */}
          <div className={`absolute inset-0 transition-colors duration-500 ${mapBackground}`}>
            
            {/* Mountain vectors representing altitude contours in elevation mode */}
            {mapMode === "elevation" && (
              <div className="absolute inset-0 opacity-15 pointer-events-none">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/1999/xlink">
                  <path d="M 0,100 C 150,150 250,50 400,100 T 800,100" stroke="#fff" strokeWidth="1" fill="none" />
                  <path d="M 0,200 C 120,250 280,180 440,220 T 800,200" stroke="#fff" strokeWidth="1" fill="none" />
                  <path d="M 0,350 C 200,380 300,280 500,320 T 800,350" stroke="#fff" strokeWidth="1" fill="none" />
                  <path d="M 0,500 C 150,450 350,550 500,480 T 800,500" stroke="#fff" strokeWidth="1" fill="none" />
                </svg>
              </div>
            )}

            {/* Satellite Grid Overlay */}
            {mapMode === "satellite" && (
              <div className="absolute inset-0 opacity-5 pointer-events-none bg-[linear-gradient(rgba(18,110,254,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(18,110,254,0.1)_1px,transparent_1px)] bg-[size:20px_20px]" />
            )}

            {/* SVG Roads, Rivers and Connection lines */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              <defs>
                <linearGradient id="riverGlow" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#0284c7" stopOpacity="0.4" />
                </linearGradient>
                <linearGradient id="highwayGlow" x1="0%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.9" />
                </linearGradient>
              </defs>

              {/* 1. KUNHAR RIVER VECTOR PATH (South representing bottoms to mountains top) */}
              <path
                d="M 28 95 C 32 87, 34 82, 32 76 C 30 70, 48 65, 48 55 C 48 45, 42 40, 40 35 C 38 30, 40 22, 38 18 C 36 14, 42 10, 45 5"
                fill="none"
                stroke="url(#riverGlow)"
                strokeWidth={mapMode === "satellite" ? "1.5" : "3.5"}
                className={`transition-all duration-300 ${mapMode === "satellite" ? "stroke-cyan-500/60" : "opacity-80"}`}
              />

              {/* 2. MAIN N-15 KAGHAN VALLEY HIGHWAY (Paved road linking Kiwai to Babusar) */}
              <path
                id="main-valley-highway"
                d="M 34 90 Q 32 83, 31 76 Q 30 69, 44 64 T 48 52 Q 48 43, 40 35 Q 38 27, 38 18 T 46 7"
                fill="none"
                stroke={mapMode === "standard" ? "#d1d5db" : "rgba(255,255,255,0.15)"}
                strokeWidth="2.5"
                strokeDasharray="4,4"
              />

              {/* 3. DYNAMIC ACTIVE PATHWAY HIGHLIGHT */}
              {selectedPkgId !== "All" && activeRouteStops.length > 1 && (
                <path
                  d={generateSVGPathFromStops(activeRouteStops)}
                  fill="none"
                  stroke={mapMode === "satellite" ? "#06b6d4" : "#eab308"}
                  strokeWidth="3.5"
                  className="animate-pulse"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </svg>

            {/* Render Map Nodes */}
            <AnimatePresence>
              {nodes.map(node => {
                const isSelected = selectedNodeId === node.id;
                const isHighlightedOnActiveRoute = selectedPkgId === "All" || activeRouteStops.includes(node.id);
                
                return (
                  <div
                    key={node.id}
                    className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10 transition-transform hover:scale-110"
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    onClick={() => setSelectedNodeId(node.id)}
                    id={`map-node-${node.id}`}
                  >
                    {/* Glowing outer circle indicator for selected/active route */}
                    <div className="relative flex items-center justify-center">
                      
                      {isSelected && (
                        <span className="absolute inline-flex h-8 w-8 rounded-full bg-peak-sunrise/30 border border-peak-sunrise/40 animate-ping" />
                      )}

                      {/* Small visual beacon */}
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center shadow-md border-2 transition-all ${
                        node.isAnchor
                          ? "bg-primary-brand text-white border-white w-5 h-5 scale-105"
                          : isHighlightedOnActiveRoute
                            ? isSelected
                              ? "bg-peak-sunrise text-primary-brand border-white"
                              : "bg-amber-500 text-white border-white"
                            : "bg-stone-300 text-stone-600 border-stone-200 opacity-60"
                      }`}>
                        {node.isAnchor ? (
                          <Navigation className="w-2.5 h-2.5 rotate-45" />
                        ) : isSelected ? (
                          <MapPin className="w-3 h-3 text-primary-brand" />
                        ) : (
                          <span className="w-1.5 h-1.5 rounded-full bg-white" />
                        )}
                      </div>

                      {/* Floating Text Labels */}
                      <span className={`absolute mt-1 text-[10px] font-sans font-bold whitespace-nowrap px-1.5 py-0.5 rounded backdrop-blur-sm shadow-[0_1px_2px_rgba(0,0,0,0.15)] pointer-events-none transition-colors ${
                        node.isAnchor 
                          ? "bg-primary-brand/90 text-white border border-primary-brand/20 -top-6"
                          : isSelected
                            ? "bg-peak-sunrise text-primary-brand border border-peak-sunrise -top-6"
                            : mapMode !== "standard"
                              ? isHighlightedOnActiveRoute
                                ? "text-white bg-black/60 -bottom-5"
                                : "text-stone-500 bg-black/30 -bottom-5"
                              : isHighlightedOnActiveRoute
                                ? "text-primary-brand bg-white/90 border border-outline-variant/10 -bottom-5"
                                : "text-stone-400 bg-white/40 -bottom-5"
                      }`}>
                        {node.name.replace(" (Valley Center)", "")}
                      </span>
                    </div>
                  </div>
                );
              })}
            </AnimatePresence>

          </div>

          {/* Bottom Interactive floating hint */}
          <div className="relative z-10 p-3 bg-white/95 backdrop-blur-sm border-t border-outline-variant/20 flex justify-between items-center text-[10.5px] font-sans font-semibold text-primary-brand">
            <span className="flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-secondary-brand animate-bounce" /> Click mapping markers inside valley to fetch info panel.
            </span>
            <span className="text-[9.5px] bg-secondary-container/30 px-2 py-0.5 rounded font-mono font-bold tracking-wide text-secondary-brand">
              N-15 Altitudes Matrix
            </span>
          </div>

        </div>

        {/* Detailed Geographical Sidebar context panel */}
        <div className="md:col-span-3">
          <AnimatePresence mode="wait">
            {selectedNode ? (
              <motion.div
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                transition={{ duration: 0.25 }}
                className="border border-outline-variant/30 rounded-sm overflow-hidden bg-stone-50/20 shadow-sm flex flex-col h-full"
                id={`node-info-${selectedNode.id}`}
              >
                {/* Visual Header image */}
                {selectedNode.imageUrl && (
                  <div className="relative aspect-[16/10] overflow-hidden bg-primary-brand border-b border-outline-variant/10">
                    <img
                      src={selectedNode.imageUrl}
                      alt={selectedNode.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <span className="absolute bottom-3 left-3 font-mono font-bold text-[10px] text-peak-sunrise flex items-center gap-1">
                      <Compass className="w-3.5 h-3.5" /> Elevation: {selectedNode.elevation || "Variable"}
                    </span>
                  </div>
                )}

                <div className="p-4 flex-grow flex flex-col justify-between space-y-4">
                  {/* Title & Metadata */}
                  <div className="space-y-2">
                    <div>
                      <span className="text-[9px] uppercase font-bold text-secondary-brand tracking-widest block">
                        {selectedNode.type}
                      </span>
                      <h4 className="font-serif text-lg font-bold text-primary-brand leading-snug">
                        {selectedNode.name}
                      </h4>
                    </div>

                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      {selectedNode.description}
                    </p>
                  </div>

                  {/* Tours visiting this specific spatial waypoint */}
                  <div className="space-y-2.5 pt-2 border-t border-outline-variant/20">
                    <span className="text-[10px] uppercase font-bold text-primary-brand/80 pb-0.5 block tracking-wider">
                      Scenic Tours stopping here:
                    </span>
                    {packagesPassingThrough.length > 0 ? (
                      <div className="space-y-1.5">
                        {packagesPassingThrough.map(pkg => (
                          <div
                            key={pkg.id}
                            className="flex items-center justify-between p-2 rounded bg-white hover:bg-white border border-outline-variant/20 transition-all text-[11px]"
                          >
                            <div className="flex flex-col">
                              <span className="font-bold text-primary-brand line-clamp-1">{pkg.name}</span>
                              <span className="text-[10px] text-on-surface-variant font-medium">{pkg.duration}</span>
                            </div>
                            <button
                              onClick={() => onBookNow(pkg.id)}
                              className="bg-peak-sunrise text-primary-brand hover:scale-105 active:scale-95 duration-200 text-[10px] uppercase tracking-wider font-extrabold px-2.5 py-1.5 rounded-sm cursor-pointer"
                              title="Book immediately"
                            >
                              Go
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="p-3 bg-white/70 border border-outline-variant/10 rounded text-center text-[11px] text-on-surface-variant">
                        No direct scheduled packages pass this node. Consult office guides for custom jeep charters.
                      </div>
                    )}
                  </div>

                  {/* Button prompt as general fail-safe */}
                  <div className="pt-2">
                    <button
                      onClick={() => {
                        const firstPkgWithThisStops = packagesPassingThrough[0];
                        if (firstPkgWithThisStops) {
                          onBookNow(firstPkgWithThisStops.id);
                        } else {
                          onBookNow("");
                        }
                      }}
                      className="w-full bg-primary-brand text-white hover:bg-secondary-brand py-2 rounded-sm text-center font-sans font-bold text-[11px] tracking-wider uppercase block"
                    >
                      Book Tour Package
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="border border-outline-variant/30 rounded-sm p-8 text-center bg-stone-50/20 text-on-surface-variant text-xs space-y-2 flex flex-col justify-center items-center h-full">
                <Compass className="w-10 h-10 text-neutral-300 animate-spin-slow" />
                <h4 className="font-serif font-bold text-primary-brand">No Junction Selected</h4>
                <p className="max-w-xs text-[11px]">
                  Click any landmark node on the central map diagram to load historic insights, peak heights, and stop packages.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

    </div>
  );

  // Quick helper to fetch stop counts or positions
  function stopsCount(packageId: string): number {
    const stops = packageRoutes[packageId as keyof typeof packageRoutes] || [];
    return stops.length;
  }

  // Generate SVG custom road outline coordinates sequentially corresponding to chosen package path stops
  function generateSVGPathFromStops(stops: string[]): string {
    if (stops.length === 0) return "";
    let pathString = "";
    stops.forEach((stopId, idx) => {
      const node = nodes.find(n => n.id === stopId);
      if (node) {
        const prefix = idx === 0 ? "M" : "L";
        pathString += ` ${prefix} ${node.x} ${node.y}`;
      }
    });
    return pathString;
  }
}
