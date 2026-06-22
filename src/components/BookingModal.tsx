import React, { useState } from "react";
import { Package, Booking } from "../types";
import { X, Check, CreditCard, Sparkles, AlertCircle, FileText, Share2 } from "lucide-react";

interface BookingModalProps {
  packagesList: Package[];
  selectedPackageId?: string;
  onClose: () => void;
  onSaveBooking: (newBooking: Booking) => void;
  onNavigateToBookings: () => void;
  currentUser?: any;
}

export default function BookingModal({
  packagesList,
  selectedPackageId,
  onClose,
  onSaveBooking,
  onNavigateToBookings,
  currentUser
}: BookingModalProps) {
  // Find current active selection
  const preSelectedPackage = packagesList.find(pkg => pkg.id === selectedPackageId) || packagesList[0];

  const [activePkg, setActivePkg] = useState<Package>(preSelectedPackage);
  const [name, setName] = useState(currentUser?.name || "");
  const [email, setEmail] = useState(currentUser?.email || "");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [travelers, setTravelers] = useState<number>(2);
  const [notes, setNotes] = useState("");

  // Add-ons list
  const [addonsSelection, setAddonsSelection] = useState<{ id: string; name: string; price: number; perPerson: boolean }[]>([
    { id: "photography", name: "Premium Drone & DSL Portfolio (+ $120)", price: 120, perPerson: false },
    { id: "jeep-upgrade", name: "Land Cruiser V8 Jeep Upgrade (+ $150/person)", price: 150, perPerson: true },
    { id: "luxury-stay", name: "High-Altitude Glamping Upgrade (+ $250)", price: 250, perPerson: false }
  ]);
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  
  // Confirmed booking state to show voucher rather than form
  const [createdBooking, setCreatedBooking] = useState<Booking | null>(null);

  // Handle packet update
  const handlePackageChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const pkg = packagesList.find(p => p.id === event.target.value);
    if (pkg) setActivePkg(pkg);
  };

  // Addon handle
  const toggleAddon = (id: string) => {
    if (selectedAddonIds.includes(id)) {
      setSelectedAddonIds(selectedAddonIds.filter(item => item !== id));
    } else {
      setSelectedAddonIds([...selectedAddonIds, id]);
    }
  };

  // Calculations
  const basePrice = activePkg.price * travelers;
  const addonCost = selectedAddonIds.reduce((sum, currentId) => {
    const matched = addonsSelection.find(ad => ad.id === currentId);
    if (!matched) return sum;
    return sum + (matched.perPerson ? matched.price * travelers : matched.price);
  }, 0);
  const totalCost = basePrice + addonCost;

  // Handle submit form
  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone || !date) {
      alert("Please fulfill all designated traveler information inputs.");
      return;
    }

    // Build booking object
    const finalAddons = selectedAddonIds.map(id => {
      const ad = addonsSelection.find(a => a.id === id)!;
      return {
        id: ad.id,
        name: ad.name,
        price: ad.perPerson ? ad.price * travelers : ad.price
      };
    });

    const bookingPayload: Booking = {
      id: "NT-" + Math.floor(100000 + Math.random() * 900000),
      packageId: activePkg.id,
      packageName: activePkg.name,
      packagePrice: activePkg.price,
      travelerName: name,
      travelerEmail: email,
      travelerPhone: phone,
      departureDate: date,
      numberOfTravelers: travelers,
      addons: finalAddons,
      totalPrice: totalCost,
      status: "Confirmed",
      notes: notes,
      bookingDate: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
      })
    };

    onSaveBooking(bookingPayload);
    setCreatedBooking(bookingPayload);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-primary-brand/60 backdrop-blur-md overflow-y-auto animate-fadeIn" id="booking-modal-overlay">
      <div className="relative bg-white w-full max-w-2xl rounded-sm shadow-2xl overflow-hidden my-auto" id="booking-modal-body">
        
        {/* Header - changes layout based on booking confirmation status */}
        <div className="bg-primary-brand text-white px-6 py-5 flex justify-between items-center border-b border-white/10">
          <div>
            <span className="text-[10px] uppercase font-semibold tracking-[0.25em] text-peak-sunrise block">
              {createdBooking ? "Journey Reserved" : "Excursion Reservation Wizard"}
            </span>
            <h3 className="font-serif text-lg md:text-xl font-bold">
              {createdBooking ? "Booking Confirmed" : "Custom Kaghan Valley Tour"}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white p-1 hover:bg-white/10 rounded-full transition-colors cursor-pointer"
            aria-label="Close booking modal"
            id="close-booking-modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!createdBooking ? (
          /* Form Content */
          <form onSubmit={handleBookSubmit} className="p-6 space-y-5 max-h-[78vh] overflow-y-auto">
            
            {/* Form Section 1: Choose Tour Package */}
            <div className="space-y-2">
              <label htmlFor="package-select" className="block text-xs uppercase tracking-[0.1em] font-semibold text-primary-brand">
                Select Your Excursion Package
              </label>
              <select
                id="package-select"
                value={activePkg.id}
                onChange={handlePackageChange}
                className="w-full border border-outline-variant/60 rounded-sm px-3.5 py-2.5 text-sm font-sans bg-bg-light outline-none focus:border-secondary-brand transition-colors text-primary-brand"
              >
                {packagesList.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — ${p.price}/person ({p.duration})
                  </option>
                ))}
              </select>
            </div>

            {/* Price reference alert bar */}
            <div className="bg-surface-container-low border border-secondary-container rounded-sm p-4 flex gap-3 items-center">
              <Sparkles className="w-5 h-5 text-secondary-brand flex-shrink-0" />
              <div className="text-xs text-primary-brand/85 leading-relaxed">
                Selected package option includes premium accommodation suites, 4x4 offroad jeep shuttle pathways, full heritage mountain guides, and traditional local meal buffets.
              </div>
            </div>

            {/* Form Section 2: Traveler details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="traveler-name" className="block text-xs uppercase tracking-wider font-semibold text-on-surface-variant">
                  Lead Traveler Name
                </label>
                <input
                  id="traveler-name"
                  type="text"
                  required
                  placeholder="e.g. Dr. Saman Khan"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-outline-variant/65 rounded-sm px-3.5 py-2.5 text-sm font-sans placeholder-on-surface-variant/40 outline-none focus:border-secondary-brand transition-colors text-primary-brand"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="traveler-email" className="block text-xs uppercase tracking-wider font-semibold text-on-surface-variant">
                  Email Address
                </label>
                <input
                  id="traveler-email"
                  type="email"
                  required
                  placeholder="e.g. samankhan@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-outline-variant/65 rounded-sm px-3.5 py-2.5 text-sm font-sans placeholder-on-surface-variant/40 outline-none focus:border-secondary-brand transition-colors text-primary-brand"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="traveler-phone" className="block text-xs uppercase tracking-wider font-semibold text-on-surface-variant">
                  Phone / Whatsapp Number
                </label>
                <input
                  id="traveler-phone"
                  type="tel"
                  required
                  placeholder="e.g. +92 300 1234567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full border border-outline-variant/65 rounded-sm px-3.5 py-2.5 text-sm font-sans placeholder-on-surface-variant/40 outline-none focus:border-secondary-brand transition-colors text-primary-brand"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label htmlFor="departure-date" className="block text-xs uppercase tracking-wider font-semibold text-on-surface-variant">
                    Departure Date
                  </label>
                  <input
                    id="departure-date"
                    type="date"
                    required
                    min="2026-06-25"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full border border-outline-variant/65 rounded-sm px-3.5 py-2 text-sm font-sans outline-none focus:border-secondary-brand transition-colors text-primary-brand"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="traveler-count" className="block text-xs uppercase tracking-wider font-semibold text-on-surface-variant">
                    Traveler Count
                  </label>
                  <input
                    id="traveler-count"
                    type="number"
                    min="1"
                    max="12"
                    required
                    value={travelers}
                    onChange={(e) => setTravelers(parseInt(e.target.value) || 1)}
                    className="w-full border border-outline-variant/65 rounded-sm px-3.5 py-2 text-sm font-sans outline-none">
                  </input>
                </div>
              </div>
            </div>

            {/* Form Section 3: Premium Add-ons */}
            <div className="space-y-3">
              <span className="block text-xs uppercase tracking-[0.1em] font-bold text-primary-brand">
                Curate Premium Add-On Options
              </span>
              <div className="space-y-2">
                {addonsSelection.map((item) => {
                  const isChecked = selectedAddonIds.includes(item.id);
                  return (
                    <label
                      key={item.id}
                      onClick={() => toggleAddon(item.id)}
                      className={`flex justify-between items-center p-3 border rounded-sm cursor-pointer hover:bg-surface-container-low transition-all ${
                        isChecked 
                          ? "border-secondary-brand bg-secondary-container/10" 
                          : "border-outline-variant/40"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded-sm border flex items-center justify-center transition-all ${
                          isChecked ? "bg-secondary-brand border-secondary-brand text-white" : "border-outline-variant text-transparent"
                        }`}>
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span className="text-xs font-semibold text-primary-brand">{item.name}</span>
                      </div>
                      <span className="text-[11px] font-sans font-bold text-secondary-brand block">
                        {item.perPerson ? "Per Person" : "Per Group"}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Custom Notes */}
            <div className="space-y-1.5">
              <label htmlFor="notes-area" className="block text-xs uppercase tracking-wider font-semibold text-on-surface-variant">
                Dietary Restrictions or Custom Requests (Optional)
              </label>
              <textarea
                id="notes-area"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Vegetarian diet request, wheelchair-accessible support"
                className="w-full border border-outline-variant/65 rounded-sm p-3 text-xs font-sans placeholder-on-surface-variant/40 outline-none focus:border-secondary-brand transition-colors text-primary-brand"
              />
            </div>

            {/* Live Pricing Summary Block */}
            <div className="bg-bg-light border border-outline-variant/30 rounded-sm p-5 space-y-3">
              <span className="block text-xs uppercase tracking-widest font-bold text-primary-brand/80 pb-2 border-b border-outline-variant/20">
                Fare Projection Summarization
              </span>
              <div className="flex justify-between text-xs text-on-surface-variant font-medium">
                <span>Base Package Cost ({travelers} × ${activePkg.price}):</span>
                <span>${basePrice.toLocaleString()}</span>
              </div>
              {selectedAddonIds.length > 0 && (
                <div className="flex justify-between text-xs text-on-surface-variant font-medium">
                  <span>Selected Premium Add-ons Cost:</span>
                  <span>+${addonCost.toLocaleString()}</span>
                </div>
              )}
              <div className="flex justify-between font-serif text-base font-bold text-primary-brand pt-2 border-t border-outline-variant/20">
                <span>Invoice Total Multi-Currency Cost:</span>
                <span className="text-peak-sunrise font-sans text-lg">${totalCost.toLocaleString()}</span>
              </div>
            </div>

            {/* Submit Action */}
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-xs uppercase font-semibold tracking-wider text-on-surface-variant hover:text-primary-brand rounded-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-secondary-brand hover:opacity-95 text-white font-sans text-xs uppercase tracking-widest font-bold px-8 py-3 rounded-sm shadow-md flex items-center gap-2 cursor-pointer transition-all active:scale-95"
                id="sumbit-excursion-booking"
              >
                <CreditCard className="w-4 h-4" /> Secure My Booking
              </button>
            </div>
          </form>
        ) : (
          /* Confirmation Boarding Voucher view */
          <div className="p-6 space-y-6">
            <div className="text-center space-y-2">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-secondary-container text-secondary-brand rounded-full mx-auto my-1 animate-pulse">
                <Check className="w-6 h-6 stroke-[3]" />
              </div>
              <h4 className="font-serif text-xl font-bold text-primary-brand">Congratulations, {createdBooking.travelerName}!</h4>
              <p className="text-xs text-on-surface-variant max-w-sm mx-auto">
                Your majestic mountain passage through Kaghan Valley is officialized. Find your booking voucher card details printed live below.
              </p>
            </div>

            {/* Boarding Pass Ticket Rendering */}
            <div className="border border-outline-variant/40 rounded-sm overflow-hidden shadow-sm bg-bg-light" id="scenic-boarding-voucher bg-white">
              
              {/* Ticket Top bar */}
              <div className="bg-primary-brand p-4 text-white flex justify-between items-center text-xs">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-peak-sunrise" />
                  <span className="font-serif font-bold tracking-tight">NARAN TRAVELLERS VOUCHER</span>
                </div>
                <div className="font-mono text-peak-sunrise font-bold">{createdBooking.id}</div>
              </div>

              {/* Ticket Body grids */}
              <div className="p-5 space-y-4 text-xs font-sans text-primary-brand">
                
                {/* Visual grid details */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-4 border-b border-outline-variant/20 font-sans">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-on-surface-variant block">Selected Tour Excursion</span>
                    <span className="font-serif text-sm font-bold text-primary-brand tracking-tight mt-0.5 block">{createdBooking.packageName}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-on-surface-variant block">Primary Excursionist</span>
                    <span className="text-xs font-bold leading-none mt-1 block">{createdBooking.travelerName}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-on-surface-variant block">Target Departure Date</span>
                    <span className="text-xs font-bold leading-none mt-1 block">{new Date(createdBooking.departureDate).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric"
                    })}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-on-surface-variant block">Total Group Travelers</span>
                    <span className="text-xs font-bold leading-none mt-1 block">{createdBooking.numberOfTravelers} Guests</span>
                  </div>
                </div>

                {/* Second row contact info */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pb-4 border-b border-outline-variant/20">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-on-surface-variant block">Contact Email</span>
                    <span className="font-medium">{createdBooking.travelerEmail}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-on-surface-variant block">Phone Coordinates</span>
                    <span className="font-medium">{createdBooking.travelerPhone}</span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-on-surface-variant block">Payment Method Status</span>
                    <span className="text-secondary-brand font-bold uppercase tracking-wider text-[10px]">● Paid via Cash / Wire Transfer</span>
                  </div>
                </div>

                {/* Itemized add-ons summary */}
                {createdBooking.addons.length > 0 && (
                  <div className="pb-4 border-b border-outline-variant/20 space-y-1.5">
                    <span className="text-[10px] uppercase font-bold text-on-surface-variant block pb-0.5">Approved Premium Add-Ons</span>
                    <div className="space-y-1">
                      {createdBooking.addons.map((add, idx) => (
                        <div key={idx} className="flex justify-between items-center text-[11px] text-on-surface-variant">
                          <span className="flex items-center gap-1.5 font-medium">
                            <span className="w-1 h-1 rounded-full bg-secondary-brand block"></span>
                            {add.name}
                          </span>
                          <span className="font-bold">${add.price}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Ticket Bottom bar details with fine print */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center pt-2 gap-3">
                  <div className="space-y-1">
                    <span className="text-[9px] text-on-surface-variant leading-none flex gap-1 items-center">
                      <AlertCircle className="w-3 h-3 text-secondary-brand" /> Advisement advice: Carry rain windcheaters, layered warmers, and physical CNIC cards.
                    </span>
                    <span className="text-[9px] text-on-surface-variant/80 block leading-tight">
                      Voucher reservation generated on {createdBooking.bookingDate}. Managed securely by Naran Travellers Inc. since 1997.
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-bold text-on-surface-variant block">Total Ledger Paid</span>
                    <span className="text-xl font-serif text-peak-sunrise font-bold">${createdBooking.totalPrice.toLocaleString()}</span>
                  </div>
                </div>

              </div>

            </div>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  // Let state update properly
                  setTimeout(() => {
                    onNavigateToBookings();
                  }, 200);
                }}
                className="bg-bg-light border border-outline-variant hover:bg-surface-container-low text-primary-brand font-sans text-xs uppercase tracking-wider font-bold px-5 py-3 rounded-sm text-center cursor-pointer transition-all active:scale-95"
                id="view-all-vouchers-cta"
              >
                Go To My Bookings Ledger
              </button>

              <button
                type="button"
                onClick={() => {
                  window.print();
                }}
                className="bg-primary-brand text-white hover:bg-secondary-brand font-sans text-xs uppercase tracking-wider font-bold px-6 py-3 rounded-sm flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-95"
                id="print-itinerary-cta"
              >
                <Share2 className="w-4 h-4" /> Print or PDF Export Itinerary
              </button>

              <button
                type="button"
                onClick={onClose}
                className="bg-secondary-brand text-white hover:opacity-95 font-sans text-xs uppercase tracking-wider font-bold px-6 py-3 rounded-sm text-center cursor-pointer transition-all active:scale-95"
                id="close-confirmation-modal"
              >
                Close Window
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
