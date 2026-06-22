import React from "react";
import { Mail, Globe, Share2, Phone, MapPin } from "lucide-react";
import NewsletterSubscription from "./NewsletterSubscription";

interface FooterProps {
  setActiveTab: (tab: string) => void;
  onBookNow: () => void;
}

export default function Footer({ setActiveTab, onBookNow }: FooterProps) {
  const handleShareClick = () => {
    if (navigator.share) {
      navigator.share({
        title: "Naran Travellers | Premium Kaghan Valley Journeys",
        text: "Pioneering high-altitude tour reservations in Kaghan, Shogran, and Neelum since 1997.",
        url: window.location.href
      }).catch(err => console.log(err));
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Website link copied to your clipboard! Share it with friends.");
    }
  };

  return (
    <footer className="w-full bg-inverse-surface text-on-tertiary pt-20 pb-12 font-sans border-t border-white/5" id="site-footer">
      <div className="max-w-[1280px] mx-auto px-5 md:px-[64px] grid grid-cols-1 lg:grid-cols-12 gap-[48px] lg:gap-12 pb-16 border-b border-white/10">
        
        {/* Brand information module */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <span className="font-serif text-2xl font-bold tracking-tight text-white block">
              NARAN TRAVELLERS
            </span>
            <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-peak-sunrise block">
              PIONEERS SINCE 1997 • YOUR LEGACY IN THE MOUNTAINS
            </span>
          </div>

          <p className="text-sm opacity-60 leading-relaxed font-sans font-medium text-white/95 max-w-sm">
            © 2024 Naran Travellers. Est 1997. Your Legacy in the Mountains. We are committed to preserving the natural beauty of the Kaghan Valley while providing world-class travel experiences.
          </p>

          {/* Social shares interactive */}
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab("about")}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white hover:text-primary-brand text-white flex items-center justify-center transition-all cursor-pointer"
              aria-label="Web portals"
            >
              <Globe className="w-4 h-4" />
            </button>
            <button
              onClick={handleShareClick}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white hover:text-primary-brand text-white flex items-center justify-center transition-all cursor-pointer"
              aria-label="Share website"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <a
              href="mailto:reserve@narantravellers.com"
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white hover:text-primary-brand text-white flex items-center justify-center transition-all cursor-pointer"
              aria-label="Email handles"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Content navigation center columns map */}
        <div className="lg:col-span-4 grid grid-cols-2 gap-8 font-sans">
          
          {/* Section 1: Quick navigation */}
          <div className="space-y-4">
            <h4 className="text-secondary-fixed text-xs font-bold uppercase tracking-[0.16em] text-peak-sunrise">
              Quick Links
            </h4>
            <nav className="flex flex-col gap-3 text-xs font-semibold text-white/70">
              <button 
                onClick={() => { setActiveTab("destinations"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="hover:text-white transition-colors text-left py-1 cursor-pointer"
              >
                Destinations
              </button>
              <button 
                onClick={() => { setActiveTab("packages"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="hover:text-white transition-colors text-left py-1 cursor-pointer"
              >
                Packages
              </button>
              <button 
                onClick={() => { setActiveTab("about"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="hover:text-white transition-colors text-left py-1 cursor-pointer"
              >
                About Us
              </button>
              <button 
                onClick={() => { setActiveTab("my-bookings"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="hover:text-white transition-colors text-left py-1 cursor-pointer"
              >
                My Reservations
              </button>
            </nav>
          </div>

          {/* Section 2: Support channels */}
          <div className="space-y-4">
            <h4 className="text-secondary-fixed text-xs font-bold uppercase tracking-[0.16em] text-peak-sunrise">
              Support
            </h4>
            <nav className="flex flex-col gap-3 text-xs font-semibold text-white/70">
              <button 
                onClick={() => alert("Excursionists can read our premium mountains conservation privacy policy: All user cookies are strictly isolated offline. No information is sold to secondary commercial bodies.")}
                className="hover:text-white transition-colors text-left py-1 cursor-pointer"
              >
                Privacy Policy
              </button>
              <button 
                onClick={() => alert("Terms of Mountain Excursions: Departure dates will not change unless heavy slides or glaciers break on passes. All security adjustments governed by native guide certification.")}
                className="hover:text-white transition-colors text-left py-1 cursor-pointer"
              >
                Terms of Service
              </button>
              <a 
                href="mailto:contact@narantravellers.com"
                className="hover:text-white transition-colors text-left py-1"
              >
                Contact Mail
              </a>
              <button 
                onClick={onBookNow}
                className="hover:text-white text-peak-sunrise font-bold transition-colors text-left py-1 cursor-pointer"
              >
                Secure Room Booking
              </button>
            </nav>
          </div>

        </div>

        {/* Section 3: Newsletter mailing module */}
        <div className="lg:col-span-3 space-y-4 font-sans text-white">
          <h4 className="text-secondary-fixed text-xs font-bold uppercase tracking-[0.15em] text-peak-sunrise">
            Newsletter
          </h4>
          
          <NewsletterSubscription />
          
          {/* Quick emergency numbers */}
          <div className="pt-2 text-[10px] text-white/50 space-y-1">
            <span className="block italic">Emergency Base Camp: +92 (300) 8371997</span>
            <span className="block italic">Headquarters: Main Bypass Road, Naran Valley</span>
          </div>
        </div>

      </div>

      <div className="max-w-[1280px] mx-auto px-5 md:px-[64px] pt-8 flex flex-col sm:flex-row justify-between text-[11px] opacity-40 font-medium">
        <span>© 2026 Naran Travellers Inc. Your Legacy in the Mountains since 1997.</span>
        <span className="mt-2 sm:mt-0">Design system pairing with 'Libre Caslon Text' & Premium Modern Glassmorphism.</span>
      </div>

    </footer>
  );
}
