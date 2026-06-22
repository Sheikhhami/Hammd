import React from "react";
import { Sparkles, Heart, ShieldAlert, Award, ArrowRight, Quote, Star } from "lucide-react";
import { Review } from "../types";

interface AboutUsProps {
  onExploreTours: () => void;
  reviews?: Review[];
}

export default function AboutUs({ onExploreTours, reviews = [] }: AboutUsProps) {
  return (
    <div className="max-w-[1280px] mx-auto px-5 md:px-[64px] py-16 space-y-24" id="about-us-root">
      
      {/* Overview Intro Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <span className="text-secondary-brand font-sans text-xs uppercase tracking-[0.25em] font-bold block">
            Our Legacy
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-primary-brand">
            Pioneering Kaghan Passages Since 1997
          </h2>
          <div className="w-16 h-1 bg-peak-sunrise"></div>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            In the spring of 1997, a group of native brothers from the Kunhar highlands combined their deep knowledge of traditional sheep routes with a passion for high-altitude trekking to assemble Naran Travellers.
          </p>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            Today, that family-run team represents the oldest operational agency in the Kaghan Valley. We guide thousands of travelers annually to frozen lakes, quiet base camps, and majestic flower plateaus with professional, world-class comfort.
          </p>

          <div className="pt-3">
            <button
              onClick={onExploreTours}
              className="inline-flex items-center gap-2 bg-primary-brand hover:bg-secondary-brand text-white font-sans text-xs uppercase tracking-widest font-bold px-6 py-3.5 rounded-sm transition-all"
            >
              Explore Our Custom Tours <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scenic vintage photo frame */}
        <div className="lg:col-span-6 relative h-[420px] md:h-[480px] rounded-sm overflow-hidden shadow-xl border border-outline-variant/30">
          <div 
            className="w-full h-full bg-cover bg-center transition-transform duration-[6000ms] hover:scale-105"
            style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDd6uE0im8Irsd7QOJJd4mkb69RVqqbsEXbmGsKjmEOyn4H6ej6jdg4wq8mKh3QZODtpFBawDLrkIFUvQEKnMezqp-SrYUIStBAYgOO4-HIJExak3q-rKyeOyaCEY-Wl9wLGDifL8ms0ArQm1tBG4zT2cKgoMx0i2ujDAyzdTxVTm3xPXoB2Syl5GBg6GxxtboBgNG-OgmDgTJ7_07f9JcBxLOr2tdWntpF3KKwplMt-IBA36CmmXyEhnEJac__Tw2o-bbduy0IGijS')` }}
          />
          <div className="absolute inset-0 bg-primary-brand/15" />
          <div className="absolute bottom-5 right-5 bg-white/95 backdrop-blur-md p-4 max-w-[200px] border border-outline-variant/30 text-center">
            <span className="font-serif text-lg font-bold text-primary-brand block leading-none pb-1 border-b border-outline-variant/30 mb-1">
              Est. 1997
            </span>
            <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider block">
              29 Years Mountain Legacy Trusted
            </span>
          </div>
        </div>
      </section>

      {/* Legacy Core Pillars section */}
      <section className="space-y-12">
        <div className="text-center space-y-2">
          <span className="text-secondary-brand font-sans text-xs uppercase tracking-[0.2em] font-semibold block">
            Values & Vision
          </span>
          <h3 className="font-serif text-3xl font-bold tracking-tight text-primary-brand">
            Our Guiding Foundations
          </h3>
          <div className="w-16 h-1 bg-peak-sunrise mx-auto mt-3"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Pillar 1 */}
          <div className="bg-white border border-outline-variant/35 rounded-sm p-6 space-y-4 card-shadow font-sans">
            <div className="w-10 h-10 rounded-full bg-secondary-container/30 text-secondary-brand flex items-center justify-center">
              <Heart className="w-5 h-5 text-secondary-brand" />
            </div>
            <h4 className="font-serif text-lg font-bold text-primary-brand">Environmental Sovereignty</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              We pledge to preserve the fragile high-altitude ecosystem of Kaghan and Neelum. We employ silent solar charging systems and collect trash along our trekking corridors.
            </p>
          </div>

          {/* Pillar 2 */}
          <div className="bg-white border border-outline-variant/35 rounded-sm p-6 space-y-4 card-shadow font-sans">
            <div className="w-10 h-10 rounded-full bg-secondary-container/30 text-secondary-brand flex items-center justify-center">
              <ShieldAlert className="w-5 h-5 text-secondary-brand" />
            </div>
            <h4 className="font-serif text-lg font-bold text-primary-brand">Absolute Safety Certification</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Every driver and packaging guide in our network is licensed for rugged off-highway terrain. We traverse cliffs using updated vehicle safety brakes and carry full medical packs.
            </p>
          </div>

          {/* Pillar 3 */}
          <div className="bg-white border border-outline-variant/35 rounded-sm p-6 space-y-4 card-shadow font-sans">
            <div className="w-10 h-10 rounded-full bg-secondary-container/30 text-secondary-brand flex items-center justify-center">
              <Award className="w-5 h-5 text-secondary-brand" />
            </div>
            <h4 className="font-serif text-lg font-bold text-primary-brand">Native Economic Stewardship</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              We recruit, train, and pay local porters, horse handlers, mountain lodge owners, and storytellers a premium sustainable wage, cultivating generational pride.
            </p>
          </div>
        </div>
      </section>

      {/* Historical Quote Block */}
      <section className="bg-primary-brand text-white p-8 md:p-16 rounded-sm text-center relative overflow-hidden" id="about-us-quote-banner">
        <div className="absolute inset-x-0 bottom-0 top-0 opacity-15">
          <div className="bg-[radial-gradient(#f59e0b_1px,transparent_1px)] [background-size:16px_16px] w-full h-full" />
        </div>
        <div className="relative z-10 space-y-6">
          <Quote className="w-10 h-10 text-peak-sunrise mx-auto" />
          <p className="font-serif text-xl md:text-2xl italic tracking-wide max-w-2xl mx-auto leading-relaxed">
            "We do not build pathways to conquer the peaks. We craft experiences to understand them. The mountains don't alter to suit our schedules. We explore them with deep respect."
          </p>
          <div className="flex flex-col items-center gap-1 font-sans">
            <span className="text-xs uppercase font-bold tracking-[0.2em] text-peak-sunrise">Founder Statement</span>
            <span className="text-xs text-white/80 leading-none">The Late Haji Bashir Rahman, 1997</span>
          </div>
        </div>
      </section>

      {/* Dynamic Excursionist Reviews Section */}
      <section className="space-y-10" id="community-reviews-section">
        <div className="text-center space-y-2">
          <span className="text-secondary-brand font-sans text-xs uppercase tracking-[0.2em] font-semibold block">
            Excursionist Ledger
          </span>
          <h3 className="font-serif text-3xl font-bold tracking-tight text-primary-brand">
            What Our Climbers & Families Say
          </h3>
          <div className="w-16 h-1 bg-peak-sunrise mx-auto mt-3"></div>
          <p className="max-w-md mx-auto text-xs text-on-surface-variant leading-relaxed">
            Real feedback collected directly from our high-altitude confirmation ledger. Experience verified through native tracking.
          </p>
        </div>

        {reviews.length === 0 ? (
          <div className="text-center py-12 bg-white border border-outline-variant/30 rounded-sm card-shadow text-on-surface-variant/60 font-sans text-xs">
            <p>No traveler reviews submitted to the ledger yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((rev) => (
              <div 
                key={rev.id} 
                className="bg-white border border-outline-variant/35 rounded-sm p-6 space-y-4 card-shadow flex flex-col justify-between font-sans relative hover:border-peak-sunrise/40 transition-colors"
                id={`about-review-card-${rev.id}`}
              >
                <div className="space-y-3">
                  {/* Rating Stars */}
                  <div className="flex gap-1 text-peak-sunrise">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${i < rev.rating ? "fill-peak-sunrise text-peak-sunrise" : "text-outline/30"}`} 
                      />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className="text-xs text-primary-brand leading-relaxed italic">
                    "{rev.comment}"
                  </p>
                </div>

                <div className="pt-4 border-t border-outline-variant/15 flex justify-between items-center text-[10px]">
                  <div>
                    <span className="font-bold text-primary-brand uppercase tracking-wider block">
                      {rev.travelerName}
                    </span>
                    <span className="text-on-surface-variant block mt-0.5">
                      {rev.packageName}
                    </span>
                  </div>
                  <span className="text-on-surface-variant/70 block bg-bg-light px-2 py-0.5 border border-outline-variant/20 rounded-sm font-mono">
                    {new Date(rev.reviewDate).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

    </div>
  );
}
