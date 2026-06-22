import React, { useState, useEffect } from "react";
import { Destination } from "../types";
import { Search, MapPin, CheckCircle, ArrowRight, Quote, Sparkles, Leaf, Flower, Flame } from "lucide-react";
import InteractiveMap from "./InteractiveMap";

interface DestinationsGridProps {
  destinations: Destination[];
  onBookNow: (packageId?: string) => void;
}

function DestinationPeakSkeleton() {
  return (
    <div className="relative h-[480px] overflow-hidden rounded-sm card-shadow border border-outline-variant/30 bg-zinc-100 flex flex-col justify-end animate-pulse">
      <div className="absolute inset-0 bg-zinc-200" />
      <div className="relative z-10 p-6 space-y-4">
        {/* Badge */}
        <div className="h-4 w-16 bg-zinc-300 rounded-sm" />
        <div className="space-y-2">
          {/* Title */}
          <div className="h-6 w-1/2 bg-zinc-300 rounded-sm" />
          {/* Stats */}
          <div className="h-4 w-24 bg-zinc-300 rounded-sm" />
        </div>
        {/* Description line placeholder */}
        <div className="space-y-1.5 pt-1">
          <div className="h-3 w-full bg-zinc-300/80 rounded-sm" />
          <div className="h-3 w-5/6 bg-zinc-300/80 rounded-sm" />
        </div>
        {/* Action button */}
        <div className="h-4 w-1/3 bg-zinc-300 rounded-sm pt-1" />
      </div>
    </div>
  );
}

function DestinationLakeTallSkeleton() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-pulse">
      {/* Tall picture area placeholder */}
      <div className="lg:col-span-7 rounded-sm overflow-hidden h-[450px] md:h-[550px] relative bg-zinc-200">
        <div className="absolute bottom-5 left-5 h-6 w-40 bg-zinc-300 rounded-sm" />
      </div>
      
      {/* Right side info block */}
      <div className="lg:col-span-5 space-y-6 lg:pl-4">
        <div className="border-l-4 border-secondary-brand/40 pl-5 space-y-2">
          <div className="h-3 w-20 bg-zinc-300 rounded-sm" />
          <div className="h-7 w-48 bg-zinc-250 rounded-sm" />
        </div>
        <div className="space-y-2">
          <div className="h-4 w-full bg-zinc-200 rounded-sm" />
          <div className="h-4 w-5/6 bg-zinc-200 rounded-sm" />
          <div className="h-4 w-4/5 bg-zinc-200 rounded-sm" />
        </div>
        {/* Bullet listings */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded-full bg-zinc-200 flex-shrink-0" />
            <div className="h-4 w-1/3 bg-zinc-200 rounded-sm" />
          </div>
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded-full bg-zinc-200 flex-shrink-0" />
            <div className="h-4 w-1/2 bg-zinc-200 rounded-sm" />
          </div>
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded-full bg-zinc-200 flex-shrink-0" />
            <div className="h-4 w-2/5 bg-zinc-200 rounded-sm" />
          </div>
        </div>
        <div className="h-10 w-36 bg-zinc-200 rounded-sm" />
      </div>
    </div>
  );
}

function DestinationLakeShortSkeleton() {
  return (
    <div className="relative h-80 rounded-sm overflow-hidden card-shadow border border-outline-variant/15 bg-zinc-200 flex items-center justify-center p-6 text-center animate-pulse">
      <div className="space-y-2.5">
        <div className="h-5 w-40 bg-zinc-300 mx-auto rounded-sm" />
        <div className="h-3 w-24 bg-zinc-300 mx-auto rounded-sm" />
        <div className="h-8 w-32 bg-zinc-300/80 mx-auto rounded-sm pt-1" />
      </div>
    </div>
  );
}

function DestinationTownSkeleton() {
  return (
    <div className="relative overflow-hidden rounded-sm card-shadow border border-outline-variant/30 h-[380px] bg-zinc-200 animate-pulse flex flex-col justify-end p-6">
      <div className="space-y-2">
        <div className="h-6 w-1/3 bg-zinc-350 rounded-sm" />
        <div className="h-4 w-20 bg-zinc-350 rounded-sm" />
      </div>
    </div>
  );
}

export default function DestinationsGrid({ destinations, onBookNow }: DestinationsGridProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSearchFilter, setActiveSearchFilter] = useState("All");
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 850);
    return () => clearTimeout(timer);
  }, []);

  // Filter lists based on categories
  const summits = destinations.filter(d => d.category === "Peaks");
  const lakes = destinations.filter(d => d.category === "Lakes");
  const meadows = destinations.filter(d => d.category === "Meadows");
  const towns = destinations.filter(d => d.category === "Towns");

  // Search filter results
  const filteredDestinations = destinations.filter(d => 
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.tagline.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const saifUlMalook = lakes.find(l => l.id === "saif-ul-malook") || lakes[0];
  const secondaryLakes = lakes.filter(l => l.id !== "saif-ul-malook");

  return (
    <div className="" id="destinations-view-root">
      
      {/* 1. Hero Search Section with Background */}
      <section className="relative h-[92vh] flex items-center justify-center overflow-hidden bg-primary-brand" id="destination-hero">
        {/* Background Image with blur cover and overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDd6uE0im8Irsd7QOJJd4mkb69RVqqbsEXbmGsKjmEOyn4H6ej6jdg4wq8mKh3QZODtpFBawDLrkIFUvQEKnMezqp-SrYUIStBAYgOO4-HIJExak3q-rKyeOyaCEY-Wl9wLGDifL8ms0ArQm1tBG4zT2cKgoMx0i2ujDAyzdTxVTm3xPXoB2Syl5GBg6GxxtboBgNG-OgmDgTJ7_07f9JcBxLOr2tdWntpF3KKwplMt-IBA36CmmXyEhnEJac__Tw2o-bbduy0IGijS"
            alt="Majestic Babusar Top under azure skies"
            className="w-full h-full object-cover grayscale-[10%] scale-105 blur-[1px] opacity-80"
          />
          {/* Hero Mask gradients */}
          <div className="absolute inset-0 bg-gradient-to-b from-primary-brand/30 via-primary-brand/50 to-primary-brand/90" />
        </div>

        {/* Since 1997 Heritage badge relative absolute */}
        <div className="absolute top-24 left-1/2 -translate-x-1/2 md:left-16 md:translate-x-0 z-10 font-sans">
          <div className="border border-peak-sunrise/40 text-peak-sunrise rounded-full px-5 py-2 flex items-center gap-2 bg-primary-brand/30 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-peak-sunrise animate-pulse" />
            <span className="text-[11px] font-bold tracking-[0.2em] uppercase">Since 1997 Heritage</span>
          </div>
        </div>

        {/* Central visual text container */}
        <div className="relative z-10 text-center px-5 max-w-4xl mx-auto space-y-6">
          <h1 className="font-serif text-white font-bold leading-tight drop-shadow-2xl md:text-6xl text-[38px]">
            Where to next in Kaghan?
          </h1>
          
          <p className="text-white/80 max-w-lg mx-auto font-sans text-xs md:text-sm tracking-wide leading-relaxed">
            Unveil winding mountain roads, ancient pine meadows, and magical glaciers. Choose from customized journeys guided by native storytellers.
          </p>

          {/* Search Command Center */}
          <div className="bg-white/10 p-2.5 rounded-sm flex flex-col md:flex-row gap-2.5 max-w-2xl mx-auto border border-white/20 shadow-2xl backdrop-blur-md mt-6">
            <div className="flex-1 flex items-center px-4 gap-3 bg-white">
              <MapPin className="w-5 h-5 text-primary-brand/80" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search destinations (e.g. Saif-ul-Malook, Jalkhad)"
                className="w-full bg-transparent border-none focus:ring-0 text-primary-brand font-sans py-4 text-sm outline-none placeholder-primary-brand/45"
              />
            </div>
            <button 
              onClick={() => {
                const element = document.getElementById("search-or-summits-section");
                if (element) element.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-peak-sunrise text-primary-brand hover:bg-peak-sunrise-hover uppercase font-sans text-xs font-bold tracking-widest px-8 py-4 transition-all hover:scale-98 active:scale-95 cursor-pointer rounded-sm shadow-md"
            >
              Discover
            </button>
          </div>

          {/* Search query instant suggestions container */}
          {searchQuery && (
            <div className="bg-white max-w-2xl mx-auto rounded-sm shadow-2xl p-4 text-left max-h-56 overflow-y-auto font-sans text-xs space-y-1 z-20 relative">
              <span className="block text-[10px] text-on-surface-variant font-bold uppercase pb-1.5 border-b border-outline-variant/20 mb-1">
                Instant matches found ({filteredDestinations.length})
              </span>
              {filteredDestinations.length > 0 ? (
                filteredDestinations.map(d => (
                  <div
                    key={d.id}
                    onClick={() => {
                      setSearchQuery(d.name);
                      // Scroll to specific container
                      const targetEl = document.getElementById(d.id) || document.getElementById(`section-${d.category.toLowerCase()}`);
                      if (targetEl) targetEl.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="flex justify-between items-center py-2 px-3 hover:bg-bg-light rounded-sm cursor-pointer border-b border-outline-variant/10"
                  >
                    <div>
                      <span className="font-bold text-primary-brand block">{d.name}</span>
                      <span className="text-[10px] text-on-surface-variant leading-none">{d.tagline}</span>
                    </div>
                    <span className="bg-secondary-container/35 text-secondary-brand font-bold text-[10px] px-2 py-0.5 rounded-full">{d.category}</span>
                  </div>
                ))
              ) : (
                <div className="py-4 text-center text-on-surface-variant text-xs">
                  No matching destinations located. Try typing "Lake", "Babusar", or "Siri Paye".
                </div>
              )}
            </div>
          )}

        </div>

        {/* Down Bounce Scroll indicator */}
        <div 
          onClick={() => {
            const el = document.getElementById("search-or-summits-section");
            if (el) el.scrollIntoView({ behavior: "smooth" });
          }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce text-white/50 cursor-pointer p-2 hover:text-white"
        >
          <span className="text-xs uppercase tracking-widest block font-bold text-center pb-2">Explore Wilderness</span>
          <div className="w-5 h-5 mx-auto border-r-2 border-b-2 border-white rotate-45" />
        </div>
      </section>

      {/* Main Grid Wrapper */}
      <div className="max-w-[1280px] mx-auto px-5 md:px-[64px] space-y-[120px] py-[120px]" id="search-or-summits-section">
        
        {/* Spatial Trail Route Interactive Map */}
        <div className="animate-fadeIn">
          <InteractiveMap onBookNow={(pkgId) => onBookNow(pkgId || undefined)} />
        </div>

        {/* 2. THE SUMMITS / High-Altitude Peaks */}
        <section id="section-peaks">
          <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4">
            <div className="space-y-1">
              <span className="font-sans text-xs uppercase tracking-[0.25em] font-semibold text-secondary-brand block">
                The Summits
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brand">
                High-Altitude Peaks
              </h2>
            </div>
            <button
              onClick={() => onBookNow()}
              className="font-sans text-xs uppercase tracking-widest font-semibold text-primary-brand hover:text-secondary-brand py-1 flex items-center gap-2 group transition-all"
            >
              View Tour Itineraries 
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {isLoading ? (
              <>
                <DestinationPeakSkeleton />
                <DestinationPeakSkeleton />
                <DestinationPeakSkeleton />
              </>
            ) : (
              summits.map((peak) => (
                <div 
                  key={peak.id} 
                  id={peak.id}
                  className="group relative h-[480px] overflow-hidden rounded-sm card-shadow border border-outline-variant/30 flex flex-col justify-end"
                >
                  {/* Background Image Scale visual */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-[4000ms] group-hover:scale-105"
                    style={{ backgroundImage: `url(${peak.imageUrl})` }}
                  />
                  
                  {/* Dark Vignette Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-brand/85 via-primary-brand/35 to-transparent transition-opacity" />

                  {/* Content block absolute */}
                  <div className="relative z-10 p-6 text-white space-y-2">
                    {peak.badge && (
                      <span className="text-[9px] uppercase font-bold tracking-widest px-2.5 py-1 rounded bg-peak-sunrise border border-peak-sunrise/40 text-primary-brand inline-block mb-1">
                        {peak.badge}
                      </span>
                    )}
                    <div className="flex justify-between items-center">
                      <h3 className="font-serif text-xl font-bold tracking-tight">{peak.name}</h3>
                      <span className="font-mono text-[11px] text-peak-sunrise font-bold tracking-wide">{peak.stats}</span>
                    </div>
                    <p className="font-sans text-[13px] text-white/80 leading-relaxed pl-0.5">
                      {peak.description}
                    </p>
                    
                    {/* Card Actions shown on-hover */}
                    <div className="pt-2">
                      <button
                        onClick={() => onBookNow()}
                        className="inline-flex items-center gap-2 font-sans text-xs uppercase font-bold tracking-widest text-peak-sunrise hover:text-white transition-colors cursor-pointer"
                      >
                        Book Tour Route <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* 3. LAKE MIRRORS OF HEAVEN */}
        <section className="bg-surface-container-low -mx-5 md:-mx-[64px] px-5 md:px-[64px] py-20" id="section-lakes">
          <div className="max-w-[1280px] mx-auto space-y-16">
            
            <div className="text-center space-y-2 mb-12">
              <span className="font-sans text-xs uppercase tracking-[0.25em] font-bold text-secondary-brand block">
                Mirrors of Heaven
              </span>
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-primary-brand tracking-tight">
                Iconic Lakes
              </h2>
              <div className="w-16 h-1 bg-peak-sunrise mx-auto"></div>
            </div>

            {/* In-depth feature left height layout block */}
            {isLoading ? (
              <div className="space-y-12">
                <DestinationLakeTallSkeleton />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                  <DestinationLakeShortSkeleton />
                  <DestinationLakeShortSkeleton />
                </div>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" id={saifUlMalook.id}>
                  
                  {/* Saif ul Malook picture tall */}
                  <div className="lg:col-span-7 rounded-sm overflow-hidden h-[450px] md:h-[550px] relative group card-shadow border border-outline-variant/20">
                    <div 
                      className="w-full h-full bg-cover bg-center transition-transform duration-[6000ms] group-hover:scale-105"
                      style={{ backgroundImage: `url(${saifUlMalook.imageUrl})` }}
                    />
                    <div className="absolute inset-0 bg-primary-brand/10 group-hover:bg-transparent transition-all" />
                    <span className="absolute bottom-5 left-5 bg-primary-brand text-white text-[10px] uppercase font-bold tracking-widest px-3.5 py-1.5 rounded-sm">
                      Lake Altitude: {saifUlMalook.stats}
                    </span>
                  </div>

                  {/* Information rich prose text pane right */}
                  <div className="lg:col-span-5 space-y-6 lg:pl-4">
                    <div className="border-l-4 border-secondary-brand pl-5 space-y-1.5">
                      <span className="font-sans text-xs uppercase tracking-widest font-bold text-peak-sunrise block">Fairy Tale Myth</span>
                      <h3 className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-primary-brand">
                        Saif-ul-Malook
                      </h3>
                    </div>

                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      {saifUlMalook.description} Legend suggests Prince Saif fell in love with fairy Queen Badi-ul-Jamal here. The reflecting peak is Malika Parbat, the highest peak in Kaghan range.
                    </p>

                    {/* Hand crafted feature ticks */}
                    {saifUlMalook.features && (
                      <ul className="space-y-3 font-sans text-xs font-semibold text-primary-brand">
                        {saifUlMalook.features.map((feat, idx) => (
                          <li key={idx} className="flex items-center gap-3">
                            <CheckCircle className="w-4 h-4 text-secondary-brand flex-shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <button
                      onClick={() => onBookNow("luxury-escape-3d")}
                      className="bg-peak-sunrise hover:bg-peak-sunrise-hover text-primary-brand font-semibold text-xs uppercase tracking-widest px-8 py-3.5 rounded-sm card-shadow transition-all duration-300 active:scale-95 cursor-pointer w-full sm:w-auto text-center block"
                    >
                      Plan Your Visit
                    </button>
                  </div>

                </div>

                {/* Secondary Lakes grid blocks block layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                  {secondaryLakes.map((lake) => (
                    <div 
                      key={lake.id} 
                      id={lake.id}
                      className="group relative h-80 rounded-sm overflow-hidden card-shadow border border-outline-variant/15 flex items-center justify-center p-6 text-center"
                    >
                      <div 
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-[4500ms] group-hover:scale-110"
                        style={{ backgroundImage: `url(${lake.imageUrl})` }}
                      />
                      {/* Subtle blur mask */}
                      <div className="absolute inset-0 bg-primary-brand/35 group-hover:bg-primary-brand/20 transition-all duration-300" />
                      
                      <div className="relative z-10 text-white space-y-2">
                        <h4 className="font-serif text-xl font-bold tracking-tight drop-shadow-md text-white">
                          {lake.name}
                        </h4>
                        <span className="text-[10px] text-peak-sunrise tracking-wider uppercase font-bold block pb-1 border-b border-white/20 w-32 mx-auto">
                          {lake.stats}
                        </span>
                        <p className="text-[12px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-w-xs mx-auto text-white/90 leading-relaxed font-sans font-medium">
                          {lake.description}
                        </p>
                        <button
                          onClick={() => onBookNow("trekker-paradise-7d")}
                          className="bg-white/10 hover:bg-white/20 border border-white/35 backdrop-blur-md text-[10px] font-bold uppercase tracking-widest px-4 py-2 mt-4 inline-block transition-colors rounded-sm cursor-pointer"
                        >
                          Plan Trek Excursion
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

          </div>
        </section>

        {/* 4. LUSH MEADOWS EXPEDITIONS */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center" id="section-meadows">
          {/* List and description on left */}
          <div className="lg:col-span-6 space-y-6 order-2 lg:order-1">
            <span className="bg-secondary-container/20 text-secondary-brand border border-secondary-brand/20 rounded-sm font-sans text-[10px] tracking-[0.25em] py-1.5 px-4 font-bold inline-block">
              LEGACY EXPLORATION
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brand tracking-tight">
              The Infinite Meadows
            </h2>
            <p className="text-sm text-on-surface-variant leading-relaxed">
              Where the earth meets the sky in an endless carpet of emerald green. Surrounded by ancient pine groves and wildflowers dew under clean mountain sunshine.
            </p>

            <div className="space-y-6 pt-3">
              {/* Siri Paye box item */}
              <div 
                className="flex gap-4 p-4 border border-outline-variant/30 hover:border-peak-sunrise/50 bg-white rounded-sm transition-all duration-300 cursor-pointer card-shadow group"
                onClick={() => {
                  const el = document.getElementById("siri-paye-meadows");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <div className="w-12 h-12 rounded-full bg-secondary-container/30 text-secondary-brand flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                  <Leaf className="w-5 h-5 text-secondary-brand" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-primary-brand">Siri Paye Meadows</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed mt-0.5">
                    Elevated plateau pass near Shogran, offering panoramic 360-degree lookouts over Malika Parbat and Makra Peak.
                  </p>
                </div>
              </div>

              {/* Lalazar Plateau item */}
              <div 
                className="flex gap-4 p-4 border border-outline-variant/30 hover:border-peak-sunrise/50 bg-white rounded-sm transition-all duration-300 cursor-pointer card-shadow group"
                onClick={() => {
                  const el = document.getElementById("lalazar-plateau");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <div className="w-12 h-12 rounded-full bg-secondary-container/30 text-secondary-brand flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                  <Flower className="w-5 h-5 text-secondary-brand" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold text-primary-brand">Lalazar Plateau</h4>
                  <p className="text-xs text-on-surface-variant leading-relaxed mt-0.5">
                    A lush, alpine garden in the sky, famous for wildflower blooms, tall silver-pines, and high-quality local organic tea.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Mosaic Grid layout on the right */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 h-[520px] order-1 lg:order-2">
            
            {/* Left tall picture */}
            <div className="rounded-sm overflow-hidden relative group shadow-sm border border-outline-variant/20 h-full" id="siri-paye-meadows">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-[4500ms] group-hover:scale-105"
                style={{ backgroundImage: `url(${meadows[0]?.imageUrl})` }}
                alt="Grazing wild horses on Siri Paye green meadows"
              />
              <span className="absolute top-4 left-4 font-sans text-[10px] uppercase font-bold text-white bg-primary-brand/50 backdrop-blur-sm px-2 py-1 rounded-sm">
                Siri Paye Altitude: {meadows[0]?.stats || "10,000 ft"}
              </span>
            </div>

            {/* Right stacked items: picture and dark primary card */}
            <div className="flex flex-col gap-4 h-full">
              
              {/* Upper right picture */}
              <div className="rounded-sm overflow-hidden relative group shadow-sm border border-outline-variant/20 h-[60%]" id="lalazar-plateau">
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-[4500ms] group-hover:scale-105"
                  style={{ backgroundImage: `url(${meadows[1]?.imageUrl})` }}
                  alt="Pine forests of Lalazar meadow under full sun"
                />
                <span className="absolute top-4 left-4 font-sans text-[10px] uppercase font-bold text-white bg-primary-brand/50 backdrop-blur-sm px-2 py-1 rounded-sm">
                  Lalazar Altitude: {meadows[1]?.stats || "10,200 ft"}
                </span>
              </div>

              {/* Lower right text block badge info */}
              <div className="rounded-sm bg-primary-brand p-5 flex flex-col justify-center text-white h-[40%] text-center uppercase tracking-wider space-y-1">
                <span className="text-peak-sunrise font-serif text-3xl font-bold block leading-none">25+</span>
                <span className="text-[10px] font-sans font-bold text-white/90">Years Of Meadow Expeditions</span>
                <span className="text-[9px] font-sans text-peak-sunrise/80 lowercase italic font-medium leading-none">pioneered securely since 1997</span>
              </div>

            </div>

          </div>
        </section>

        {/* 5. GATEWAY SCENIC TOWNS */}
        <section id="section-towns">
          <div className="text-center space-y-2 mb-10">
            <span className="font-sans text-xs uppercase tracking-[0.25em] font-bold text-secondary-brand block">
              Scenic Stops
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary-brand">
              Gateway Towns
            </h2>
            <div className="h-1 w-16 bg-peak-sunrise mx-auto mt-3"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {isLoading ? (
              <>
                <DestinationTownSkeleton />
                <DestinationTownSkeleton />
              </>
            ) : (
              towns.map((town) => (
                <div 
                  key={town.id} 
                  className="relative group overflow-hidden rounded-sm card-shadow border border-outline-variant/30 h-[380px]"
                >
                  {/* Image */}
                  <div 
                    className="w-full h-full bg-cover bg-center transition-all duration-[6000ms] group-hover:scale-105"
                    style={{ backgroundImage: `url(${town.imageUrl})` }}
                  />

                  {/* Dark Vignette Bottom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-brand/90 via-primary-brand/20 to-transparent" />

                  {/* Always visible Bottom text block */}
                  <div className="absolute bottom-5 left-6 text-white group-hover:opacity-0 transition-opacity duration-300 z-10 space-y-1">
                    <h3 className="font-serif text-2xl font-bold tracking-tight">{town.name}</h3>
                    <span className="text-[10px] text-peak-sunrise uppercase tracking-widest font-bold font-sans block">{town.stats}</span>
                  </div>

                  {/* Glassmorphic card overlay on hover */}
                  <div className="absolute inset-0 bg-primary-brand/85 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center p-8 text-center text-white backdrop-blur-sm space-y-4">
                    <h3 className="font-serif text-2xl font-bold tracking-tight text-white">{town.name}</h3>
                    <p className="text-xs text-white/80 leading-relaxed font-sans max-w-sm">
                      {town.description}
                    </p>
                    <button
                      onClick={() => onBookNow()}
                      className="border border-white/60 hover:bg-white hover:text-primary-brand font-medium tracking-widest text-[10px] text-white uppercase px-6 py-2.5 transition-colors duration-300 rounded-sm cursor-pointer"
                    >
                      {town.id.includes("jalkhad") ? "Explore Lodges" : "Plan Stop Over"}
                    </button>
                  </div>

                </div>
              ))
            )}
          </div>
        </section>

        {/* 6. TESTIMONIAL STAR BLOCK */}
        <section className="bg-secondary-container/10 rounded-sm border border-secondary-brand/25 p-10 md:p-20 card-shadow text-center space-y-6">
          <Quote className="w-12 h-12 text-secondary-brand mx-auto opacity-40" />
          
          <p className="font-serif text-2xl md:text-3xl text-primary-brand italic leading-relaxed max-w-3xl mx-auto">
            "Naran Travellers turned my dream of seeing the stars at Lulusar into a reality. Their 25 years of experience shows in every detail, from the safe navigation to the hidden spots only locals know."
          </p>

          <div className="flex flex-col items-center gap-1.5 font-sans">
            <span className="text-sm font-bold text-primary-brand tracking-wider uppercase leading-none">
              DR. SAMAN KHAN
            </span>
            <span className="text-xs text-on-surface-variant leading-none">
              Explored Saif-ul-Malook with us in 2023
            </span>
          </div>

          {/* Yellow interactive review stars */}
          <div className="flex justify-center gap-1">
            {[...Array(5)].map((_, idx) => (
              <span key={idx} className="text-peak-sunrise text-lg" aria-hidden="true">★</span>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
