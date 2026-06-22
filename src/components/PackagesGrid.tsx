import React, { useState, useEffect } from "react";
import { Package } from "../types";
import { Star, Clock, Calendar, Check, Compass, Eye, Heart, ArrowRight, MapPin, ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import InteractiveMap from "./InteractiveMap";
import MountainWeather from "./MountainWeather";

interface PackagesGridProps {
  packages: Package[];
  onBookNow: (packageId: string) => void;
}

function PackageSkeleton() {
  return (
    <div className="bg-white rounded-sm card-shadow border border-outline-variant/30 flex flex-col overflow-hidden animate-pulse">
      {/* Upper aspect ratio image block placeholder */}
      <div className="relative aspect-[4/3] bg-zinc-200" />
      
      {/* Lower metadata details container */}
      <div className="p-6 flex flex-col flex-grow space-y-4">
        <div className="space-y-2">
          {/* Category */}
          <div className="h-3.5 w-1/4 bg-zinc-200 rounded-sm" />
          {/* Package Name */}
          <div className="h-6 w-3/4 bg-zinc-200 rounded-sm" />
        </div>

        {/* Feature tags */}
        <div className="flex gap-2">
          <div className="h-6 w-16 bg-zinc-200 rounded-sm" />
          <div className="h-6 w-20 bg-zinc-200 rounded-sm" />
          <div className="h-6 w-14 bg-zinc-200 rounded-sm" />
        </div>

        {/* Dynamic Itinerary Trigger line */}
        <div className="pt-2 border-t border-outline-variant/15 flex justify-between items-center">
          <div className="h-4 w-1/3 bg-zinc-200 rounded-sm" />
          <div className="h-4 w-4 bg-zinc-200 rounded-full" />
        </div>

        {/* Pricing block row bottom */}
        <div className="mt-auto pt-4 border-t border-outline-variant/20 flex items-center justify-between">
          <div className="space-y-1">
            <div className="h-3 w-16 bg-zinc-200 rounded-sm" />
            <div className="h-6 w-24 bg-zinc-200 rounded-sm" />
          </div>
          <div className="h-10 w-24 bg-zinc-200 rounded-sm" />
        </div>
      </div>
    </div>
  );
}

export default function PackagesGrid({ packages, onBookNow }: PackagesGridProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All Packages");
  const [expandedPackageId, setExpandedPackageId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Trigger loading effect when the category tab switches to simulate dynamic network retrieval
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, [activeCategory]);

  const categories = [
    "All Packages",
    "Family Tours",
    "Honeymoon",
    "Adventure & Trekking",
    "Short Getaways"
  ];

  // Dynamic filter
  const filteredPackages = activeCategory === "All Packages" 
    ? packages 
    : packages.filter(p => p.category === activeCategory);

  const toggleItinerary = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (expandedPackageId === id) {
      setExpandedPackageId(null);
    } else {
      setExpandedPackageId(id);
    }
  };

  return (
    <div className="" id="packages-view-root">
      
      {/* 1. Hero Section for Excursion Packages */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden bg-primary-brand" id="packages-hero">
        <div className="absolute inset-0 z-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCF07CNz2IPT9q7YPo1Il9cwURE655OSvb2hmdBet20JisiXWfuRo58ULzlxbgj5flleHj3xH100f4ZDfxbFxXrX-WQwLOsbATVFgbDZ5GsRk102pWS2_FRvEUffDVvUmCqzj6CsGKUhI5ng7GK-613qurN1Cq-7pjONL6YCYdeZDEoqMt6LbVhWCCsrmDOSA79Zgo0TZPLNJDMvGm0DfKr58MTCJahcSaEWb40j_kr8gQTpxTWX2JwPEFQ_Uh_wdS8Oq8Gp6f_nU6c"
            alt="Scenic view of clean Kaghan Lake Valley"
            className="w-full h-full object-cover grayscale-[15%] scale-105 blur-[2.5px] opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary-brand/40 to-primary-brand/85" />
        </div>

        <div className="relative z-10 text-center px-5 max-w-4xl space-y-4">
          <span className="text-peak-sunrise font-sans text-xs md:text-sm uppercase tracking-[0.3em] font-bold block mb-2">
            Exclusive Journeys since 1997
          </span>
          <h1 className="font-serif text-[36px] md:text-5xl lg:text-6xl text-white font-bold tracking-tight">
            Explore Our Kaghan Valley Packages
          </h1>
          <div className="w-16 h-1 bg-peak-sunrise mx-auto mt-4"></div>
        </div>
      </section>

      {/* 2. Horizontal Filtration Bar */}
      <div className="bg-white sticky top-[72px] z-30 shadow-sm border-b border-outline-variant/20">
        <div className="max-w-[1280px] mx-auto px-5 md:px-[64px]">
          <div className="flex items-center gap-6 overflow-x-auto py-5 no-scrollbar scroll-smooth" id="category-filter-bar">
            {categories.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setExpandedPackageId(null);
                  }}
                  className={`whitespace-nowrap font-sans text-[14px] font-semibold tracking-wide py-1.5 border-b-2 transition-all cursor-pointer ${
                    isSelected 
                      ? "text-primary-brand border-primary-brand font-bold" 
                      : "text-on-surface-variant/70 border-transparent hover:text-primary-brand"
                  }`}
                  id={`filter-tab-${cat.replace(/\s+/g, '-').toLowerCase()}`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 3. Package Grid Directory */}
      <section className="max-w-[1280px] mx-auto px-5 md:px-[64px] py-16 space-y-16">
        
        {/* Interactive map visual to showcase routes and highlights */}
        <div className="animate-fadeIn">
          <InteractiveMap onBookNow={(pkgId) => onBookNow(pkgId)} />
        </div>

        {/* Mountain weather tracker widget */}
        <div className="animate-fadeIn">
          <MountainWeather />
        </div>
        
        {/* Dynamic empty state filter checks or isLoading skeleton screens */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" id="packages-loading-skeleton-grid">
            <PackageSkeleton />
            <PackageSkeleton />
            <PackageSkeleton />
          </div>
        ) : filteredPackages.length === 0 ? (
          <div className="py-24 text-center space-y-4 max-w-sm mx-auto" id="no-category-packages">
            <Compass className="w-12 h-12 text-primary-brand/35 mx-auto animate-spin-slow" />
            <h4 className="font-serif text-lg font-bold text-primary-brand">No Matches Discovered</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              We currently have no available custom itineraries defined for <strong>{activeCategory}</strong>. Please check our other category selections.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            <AnimatePresence mode="popLayout">
              {filteredPackages.map((pkg) => {
                const isExpanded = expandedPackageId === pkg.id;

                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    key={pkg.id}
                    className="group bg-white rounded-sm card-shadow border border-outline-variant/30 hover:border-peak-sunrise/55 transition-all duration-300 flex flex-col overflow-hidden"
                    id={`package-card-${pkg.id}`}
                  >
                    {/* Upper view image stack */}
                    <div className="relative aspect-[4/3] overflow-hidden bg-primary-brand">
                      <img
                        src={pkg.imageUrl}
                        alt={pkg.name}
                        onClick={() => onBookNow(pkg.id)}
                        className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-700 cursor-pointer"
                      />
                      
                      {/* Altitude rating badge absolute */}
                      <div className="absolute top-4 right-4 bg-primary-brand/90 backdrop-blur-sm text-white px-3 py-1 font-sans text-[11px] font-bold flex items-center gap-1.5 rounded-sm">
                        <span className="text-peak-sunrise">★</span> {pkg.rating.toFixed(1)}
                      </div>

                      {/* Est 1997 Heritage badge relative absolute if present */}
                      {pkg.badge && (
                        <div className="absolute top-4 left-4 border border-peak-sunrise/40 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-peak-sunrise font-sans text-[11px] font-bold uppercase tracking-wider">
                          {pkg.badge}
                        </div>
                      )}

                      {/* Duration absolute label bottom left */}
                      <div className="absolute bottom-3 left-4 bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold uppercase px-2 py-1 tracking-wider rounded-sm flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-peak-sunrise" /> {pkg.duration}
                      </div>
                    </div>

                    {/* Lower Description details container */}
                    <div className="p-6 flex flex-col flex-grow space-y-4">
                      
                      {/* Title headings */}
                      <div>
                        <span className="text-[10px] uppercase font-bold text-secondary-brand tracking-widest block pb-1">
                          {pkg.category}
                        </span>
                        <h3 
                          onClick={() => onBookNow(pkg.id)}
                          className="font-serif text-xl font-bold text-primary-brand group-hover:text-secondary-brand transition-colors cursor-pointer tracking-tight"
                        >
                          {pkg.name}
                        </h3>
                      </div>

                      {/* Ticked features lists */}
                      <div className="flex flex-wrap gap-2">
                        {pkg.tags.map((tag, idx) => (
                          <span 
                            key={idx}
                            className="bg-surface-container-low text-primary-brand text-[11px] font-bold font-sans px-2.5 py-1 rounded-sm border border-outline-variant/30 block"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Interactive expandable Itinerary button */}
                      <div className="pt-2 border-t border-outline-variant/15 flex flex-col">
                        <button
                          onClick={(e) => toggleItinerary(pkg.id, e)}
                          className="flex justify-between items-center text-xs font-semibold text-on-surface-variant hover:text-primary-brand uppercase tracking-wider py-1 cursor-pointer"
                        >
                          <span className="flex items-center gap-1.5">
                            <Eye className="w-4 h-4 text-secondary-brand" /> {isExpanded ? "Hide Itinerary Plan" : "View Day-by-Day Plan"}
                          </span>
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>

                        {/* Interactive itinerary items schedule block */}
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden space-y-3 pt-3 mt-1.5 pl-1.5"
                          >
                            {pkg.days.map((d) => (
                              <div key={d.day} className="relative pl-4 border-l border-secondary-brand/40 space-y-0.5">
                                <span className="absolute -left-1.5 top-0 w-3 h-3 rounded-full bg-secondary-brand border-2 border-white" />
                                <span className="text-[10px] font-bold uppercase text-peak-sunrise">Day {d.day}: {d.title}</span>
                                <p className="text-[11px] text-on-surface-variant leading-relaxed">
                                  {d.description}
                                </p>
                              </div>
                            ))}
                          </motion.div>
                        )}
                      </div>

                      {/* Pricing block row bottom */}
                      <div className="mt-auto pt-4 border-t border-outline-variant/20 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] font-bold tracking-widest text-on-surface-variant uppercase block">Starting Fare</span>
                          <span className="font-sans text-xl font-bold text-peak-sunrise block leading-none">${pkg.price.toLocaleString()}</span>
                        </div>
                        <button
                          onClick={() => onBookNow(pkg.id)}
                          className="bg-primary-brand text-white hover:bg-peak-sunrise hover:text-primary-brand px-6 py-3 font-sans text-xs uppercase font-bold tracking-widest duration-300 cursor-pointer rounded-sm"
                          id={`book-now-${pkg.id}`}
                        >
                          Book Now
                        </button>
                      </div>

                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

          </div>
        )}

        {/* 4. Secondary Testimonial block matching original template */}
        <section className="bg-secondary-container/10 py-16 px-5 border-t border-b border-secondary-brand/10 text-center space-y-5">
          <div className="inline-flex text-peak-sunrise text-4xl leading-none">“</div>
          <p className="font-serif text-2xl lg:text-3xl italic text-primary-brand max-w-4xl mx-auto leading-relaxed">
            "Naran Travellers turned our family vacation into a historical journey. Their experience in the valley is unmatched."
          </p>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-[1px] bg-outline-variant/40" />
            <p className="font-sans font-bold text-[11px] uppercase tracking-widest text-primary-brand">
              The Rahman Family, 2023
            </p>
            <div className="w-12 h-[1px] bg-outline-variant/40" />
          </div>
        </section>

      </section>

    </div>
  );
}
