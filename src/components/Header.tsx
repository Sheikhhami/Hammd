import React, { useState } from "react";
import { Menu, X, Calendar, Compass, Sparkles, BookOpen, User, LogOut, Map, Mail } from "lucide-react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onBookNow: () => void;
  bookingCount: number;
  currentUser?: any;
  onOpenAuth: () => void;
  onLogout: () => void;
}

export default function Header({ 
  activeTab, 
  setActiveTab, 
  onBookNow, 
  bookingCount,
  currentUser,
  onOpenAuth,
  onLogout
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "destinations", label: "Destinations", icon: Compass },
    { id: "packages", label: "Packages", icon: Sparkles },
    { id: "map", label: "Map View", icon: Map },
    { id: "gmail-manager", label: "Mountain Mailroom", icon: Mail },
    { id: "about", label: "About Us", icon: BookOpen }
  ];


  return (
    <header className="fixed top-0 left-0 w-full z-40 transition-all duration-300 bg-white/90 backdrop-blur-md shadow-sm border-b border-primary-brand/5">
      <div className="max-w-[1280px] mx-auto px-5 md:px-[64px] h-[72px] flex justify-between items-center">
        {/* Brand Logo and Heritage Year */}
        <div 
          onClick={() => { setActiveTab("destinations"); setMobileMenuOpen(false); }} 
          className="flex flex-col cursor-pointer group"
          id="brand-logo-container"
        >
          <span className="font-serif text-xl md:text-[24px] font-bold tracking-tight text-primary-brand group-hover:text-secondary-brand transition-colors">
            NARAN TRAVELLERS
          </span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-peak-sunrise font-sans font-bold leading-none -mt-1 pl-0.5">
            Est. 1997 • Legacy Tour
          </span>
        </div>

        {/* Regular Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8" id="desktop-nav-menu">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 font-sans text-[15px] font-medium transition-all py-2 relative cursor-pointer ${
                  isActive 
                    ? "text-primary-brand" 
                    : "text-on-surface-variant hover:text-primary-brand"
                }`}
                id={`nav-link-${item.id}`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-secondary-brand" : "text-on-surface-variant/70"}`} />
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-secondary-brand rounded-full" />
                )}
              </button>
            );
          })}

          {/* Booking History tab */}
          <button
            onClick={() => setActiveTab("my-bookings")}
            className={`flex items-center gap-2 font-sans text-[15px] font-medium transition-all py-2 relative cursor-pointer ${
              activeTab === "my-bookings" 
                ? "text-primary-brand font-semibold" 
                : "text-on-surface-variant hover:text-primary-brand"
            }`}
            id="nav-link-my-bookings"
          >
            <Calendar className="w-4 h-4 text-primary-brand/70" />
            My Bookings
            {bookingCount > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-secondary-brand text-[11px] font-bold text-white leading-none animate-pulse">
                {bookingCount}
              </span>
            )}
            {activeTab === "my-bookings" && (
              <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-secondary-brand rounded-full" />
            )}
          </button>
        </nav>

        {/* Navigation Action CTA */}
        <div className="hidden md:flex items-center space-x-4">
          {currentUser ? (
            <div className="flex items-center space-x-3 bg-stone-50 border border-outline-variant/20 px-3 py-1.5 rounded-sm shadow-sm">
              <div className="flex flex-col text-right">
                <span className="font-sans text-[11px] font-bold text-primary-brand tracking-tight max-w-[120px] truncate leading-tight">
                  {currentUser.name}
                </span>
                <span className="font-mono text-[9px] text-on-surface-variant max-w-[120px] truncate leading-none">
                  {currentUser.email}
                </span>
              </div>
              <div className="w-8 h-8 rounded-full bg-secondary-brand/10 text-secondary-brand flex items-center justify-center font-bold text-xs uppercase border border-secondary-brand/25">
                {currentUser.name ? currentUser.name.slice(0, 2) : "TR"}
              </div>
              <button
                onClick={onLogout}
                className="p-1 px-1.5 text-on-surface-variant hover:text-red-600 rounded hover:bg-red-50 cursor-pointer transition-colors"
                title="Sign Out"
                id="header-logout-button"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onOpenAuth}
              className="border border-primary-brand/35 text-primary-brand hover:bg-primary-brand hover:text-white px-4.5 py-2.5 rounded-sm font-sans text-xs font-semibold uppercase tracking-[0.08em] transition-all duration-300 active:scale-95 cursor-pointer"
              id="header-login-button"
            >
              Sign In
            </button>
          )}

          <button
            onClick={onBookNow}
            className="bg-primary-brand text-white px-6 py-2.5 rounded-sm font-sans text-xs font-semibold uppercase tracking-[0.08em] hover:bg-secondary-brand transition-all duration-300 active:scale-95 cursor-pointer hover:shadow-md"
            id="book-now-header-cta"
          >
            Book Now
          </button>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center space-x-3">
          {bookingCount > 0 && (
            <button 
              onClick={() => setActiveTab("my-bookings")}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary-container text-secondary-brand relative"
            >
              <Calendar className="w-4 h-4" />
              <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-peak-sunrise text-[9px] font-bold text-primary-brand text-white">
                {bookingCount}
              </span>
            </button>
          )}

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-primary-brand bg-surface-container-low hover:bg-surface-container-high transition-colors rounded-sm cursor-pointer"
            aria-label="Toggle navigation menu"
            id="mobile-nav-toggle"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Collapse-able mobile layout panel */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 border-b border-primary-brand/10 shadow-lg px-6 py-5 animate-slideDown" id="mobile-dropdown-menu">
          <div className="flex flex-col space-y-4">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-3 py-2 font-medium text-left ${
                    activeTab === item.id ? "text-secondary-brand font-bold" : "text-on-surface-variant"
                  }`}
                  id={`mobile-nav-${item.id}`}
                >
                  <Icon className="w-5 h-5 text-secondary-brand" />
                  {item.label}
                </button>
              );
            })}

            <button
              onClick={() => {
                setActiveTab("my-bookings");
                setMobileMenuOpen(false);
              }}
              className={`flex items-center gap-3 py-2 font-medium text-left ${
                activeTab === "my-bookings" ? "text-secondary-brand font-bold" : "text-on-surface-variant"
              }`}
              id="mobile-nav-my-bookings"
            >
              <Calendar className="w-5 h-5 text-secondary-brand" />
              My Bookings
              {bookingCount > 0 && (
                <span className="bg-secondary-brand px-2 py-0.5 text-xs text-white rounded-full font-bold ml-1">
                  {bookingCount}
                </span>
              )}
            </button>

            {currentUser ? (
              <div className="bg-stone-50 border border-outline-variant/20 p-3 rounded-sm flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-secondary-brand/10 text-secondary-brand flex items-center justify-center font-bold text-xs uppercase border border-secondary-brand/20">
                    {currentUser.name ? currentUser.name.slice(0, 2) : "TR"}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-sans text-xs font-bold text-primary-brand leading-tight">
                      {currentUser.name}
                    </span>
                    <span className="font-mono text-[10px] text-on-surface-variant leading-none">
                      {currentUser.email}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-1.5 text-xs font-bold text-red-600 hover:text-red-700 font-sans cursor-pointer py-1 px-2 rounded hover:bg-red-50"
                >
                  <LogOut className="w-4 h-4" /> Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  onOpenAuth();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 border border-primary-brand/30 text-primary-brand hover:bg-neutral-50 rounded-sm font-semibold text-xs uppercase tracking-wider text-center cursor-pointer transition-colors"
              >
                <User className="w-4 h-4 text-primary-brand/80" /> Sign In / Register
              </button>
            )}

            <div className="pt-2 border-t border-primary-brand/5">
              <button
                onClick={() => {
                  onBookNow();
                  setMobileMenuOpen(false);
                }}
                className="w-full bg-primary-brand hover:bg-secondary-brand text-white py-3 rounded-sm font-semibold text-sm uppercase tracking-wider text-center transition-all cursor-pointer"
                id="mobile-book-now-cta"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
