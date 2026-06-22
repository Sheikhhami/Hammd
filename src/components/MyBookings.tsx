import React, { useState, useEffect } from "react";
import { Booking, Review } from "../types";
import { Calendar, Trash2, CheckCircle2, ChevronRight, XCircle, Users, Compass, AlertCircle, FileText, Star, MessageSquare, ExternalLink, Code2, Copy, Check, Printer } from "lucide-react";
import { appsScriptCode } from "../utils/appsScriptCode";
import { getGoogleSheetsAccessToken, appendBookingToGoogleSheet } from "../utils/googleSheets";

interface MyBookingsProps {
  bookings: Booking[];
  onDeleteBooking: (id: string) => void;
  onNavigateToPackages: () => void;
  reviews?: Review[];
  onAddReview?: (review: Review) => void;
  onDeleteReview?: (id: string) => void;
  onShowToast?: (message: string, type: "success" | "error" | "info") => void;
}

export default function MyBookings({ 
  bookings, 
  onDeleteBooking, 
  onNavigateToPackages,
  reviews = [],
  onAddReview,
  onDeleteReview,
  onShowToast
}: MyBookingsProps) {
  const [selectedBookingDetails, setSelectedBookingDetails] = useState<Booking | null>(null);
  
  const [reviewsState, setReviewsState] = useState<Review[]>(reviews);
  const [ratingInput, setRatingInput] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [commentInput, setCommentInput] = useState<string>("");
  const [isEditingReview, setIsEditingReview] = useState<boolean>(false);
  const [reviewSuccessMessage, setReviewSuccessMessage] = useState<string | null>(null);

  // PDF Export through Google Apps Script state
  const [isExportingPDF, setIsExportingPDF] = useState<boolean>(false);
  const [exportingBookingId, setExportingBookingId] = useState<string | null>(null);
  const [showScriptHelper, setShowScriptHelper] = useState<boolean>(false);
  const [copiedText, setCopiedText] = useState<boolean>(false);
  const [sheetsAccessToken, setSheetsAccessToken] = useState<string | null>(null);

  // Sync state if reviews prop changes
  useEffect(() => {
    if (reviews) {
      setReviewsState(reviews);
    }
  }, [reviews]);

  const existingReview = selectedBookingDetails 
    ? reviewsState.find((r) => r.bookingId === selectedBookingDetails.id)
    : null;

  // Whenever a new booking is selected, reset form fields
  useEffect(() => {
    if (selectedBookingDetails) {
      const match = reviewsState.find((r) => r.bookingId === selectedBookingDetails.id);
      if (match) {
        setRatingInput(match.rating);
        setCommentInput(match.comment);
        setIsEditingReview(false);
      } else {
        setRatingInput(5);
        setCommentInput("");
        setIsEditingReview(false);
      }
      setReviewSuccessMessage(null);
    }
  }, [selectedBookingDetails, reviewsState]);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBookingDetails) return;

    if (commentInput.trim().length < 5) {
      if (onShowToast) {
        onShowToast("Please provide any comment with at least 5 characters to give feedback.", "error");
      } else {
        alert("Please provide any comment with at least 5 characters to give feedback.");
      }
      return;
    }

    const newReview: Review = {
      id: existingReview ? existingReview.id : `REV-${Date.now()}`,
      bookingId: selectedBookingDetails.id,
      packageId: selectedBookingDetails.packageId,
      packageName: selectedBookingDetails.packageName,
      travelerName: selectedBookingDetails.travelerName,
      rating: ratingInput,
      comment: commentInput.trim(),
      reviewDate: new Date().toISOString().split("T")[0]
    };

    if (onAddReview) {
      onAddReview(newReview);
    }

    setReviewSuccessMessage(existingReview ? "Review successfully updated!" : "Review successfully submitted!");
    setIsEditingReview(false);

    // Hide success message after 4 seconds
    setTimeout(() => {
      setReviewSuccessMessage(null);
    }, 4000);
  };

  const handleDeleteClick = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onDeleteBooking(id);
    if (selectedBookingDetails?.id === id) {
      setSelectedBookingDetails(null);
    }
  };

  const handleExportPDFForBooking = async (booking: Booking) => {
    // 1. Immediately build pre-filled Google Form URL and open it in a new window/tab
    const baseUrl = "https://docs.google.com/forms/d/e/1FAIpQLSdfA2uvkFPUwBSLFhX7ZSZhcvz_uMcwystlXg8GHjOn0eBunw/viewform";
    const params = new URLSearchParams();
    params.append("entry.1069154455", booking.travelerName || "");
    params.append("entry.1804990842", booking.departureDate || "");
    params.append("entry.870570405", booking.travelerEmail || "");
    params.append("entry.1724870512", booking.travelerPhone || "");
    params.append("entry.287110585", `${booking.packageName} (Ref: ${booking.id})`);
    params.append("entry.1475115166", `$${booking.totalPrice?.toLocaleString() || ""}`);
    params.append("usp", "dialog");

    const fullFormUrl = `${baseUrl}?${params.toString()}`;

    if (onShowToast) {
      onShowToast("Launching Google Form pre-filled with your reservation data...", "success");
    }

    try {
      // Direct window.open safely triggered as a synchronous result of the user click
      window.open(fullFormUrl, "_blank", "noopener,noreferrer");
    } catch (err) {
      console.error("Popup blocked or window.open failed", err);
    }

    let accessToken = sheetsAccessToken;

    // Check if we need to obtain a Google Access Token for the Spreadsheet
    if (!accessToken) {
      const confirmSheet = window.confirm(
        "Save to Google Sheet: Do you also want to append these details directly to your Google Spreadsheet?"
      );
      if (!confirmSheet) return;

      if (onShowToast) {
        onShowToast("Opening Google Secure Authentication popup...", "info");
      }

      try {
        accessToken = await getGoogleSheetsAccessToken();
        setSheetsAccessToken(accessToken);
        if (onShowToast) {
          onShowToast("Google Sheets authentication succeeded!", "success");
        }
      } catch (err: any) {
        console.error("Sheets Auth failed:", err);
        if (onShowToast) {
          onShowToast("Google Sheets authentication aborted: " + (err.message || err.code || ""), "error");
        }
        return;
      }
    }

    setIsExportingPDF(true);
    setExportingBookingId(booking.id);

    // 2. Sync to Google Sheets
    if (onShowToast) {
      onShowToast("Appending voucher details to Google Sheet...", "info");
    }

    let sheetSuccess = false;
    try {
      await appendBookingToGoogleSheet(accessToken!, booking);
      sheetSuccess = true;
      if (onShowToast) {
        onShowToast("Voucher data appended to your Google Spreadsheet successfully!", "success");
      }
    } catch (err: any) {
      console.error("Failed to write to Google Sheets:", err);
      if (onShowToast) {
        onShowToast("Google Spreadsheet update aborted: " + (err.message || err), "error");
      }
    }

    // 3. Apps Script PDF connection (optional depending on configuration)
    const scriptUrl = (import.meta as any).env?.VITE_APPS_SCRIPT_URL || "";
    const isPlaceholder = !scriptUrl || scriptUrl.includes("...") || scriptUrl.includes("exec") && scriptUrl.length < 50;

    if (isPlaceholder) {
      if (onShowToast) {
        if (sheetSuccess) {
          onShowToast("Voucher synchronized to Google Sheets! High-Fidelity PDF email generation is not configured. (Guide shown below)", "info");
        } else {
          onShowToast("Apps Script Web App: Deployment Instructions Panel opened below.", "info");
        }
      }
      setShowScriptHelper(true);
      setIsExportingPDF(false);
      setExportingBookingId(null);
      return;
    }

    if (onShowToast) {
      onShowToast("Securing mountain ledger connection... Generating PDF and emailing guest...", "info");
    }

    try {
      await fetch(scriptUrl, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8"
        },
        body: JSON.stringify(booking)
      });

      if (onShowToast) {
        onShowToast(`High-Fidelity PDF Voucher generated and dispatched to ${booking.travelerEmail}!`, "success");
      }
    } catch (err: any) {
      console.error("Failed to connect to Google Apps Script:", err);
      if (onShowToast) {
        onShowToast("Connection refused for PDF script: check your Web App URL. " + err.message, "error");
      }
    } finally {
      setIsExportingPDF(false);
      setExportingBookingId(null);
    }
  };

  const copyScriptCodeToClipboard = () => {
    navigator.clipboard.writeText(appsScriptCode);
    setCopiedText(true);
    if (onShowToast) {
      onShowToast("Google Apps Script 'Code.gs' successfully copied to clipboard!", "success");
    }
    setTimeout(() => setCopiedText(false), 2000);
  };

  return (
    <div className="max-w-[1280px] mx-auto px-5 md:px-[64px] py-10" id="bookings-manager-root">
      {/* Overview Headings */}
      <div className="max-w-2xl text-left space-y-2 mb-10">
        <span className="text-secondary-brand font-sans text-xs uppercase tracking-[0.2em] font-semibold block">
          Traveler Administration Panel
        </span>
        <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight text-primary-brand">
          My Tour Reservations Ledger
        </h2>
        <div className="w-16 h-1 bg-peak-sunrise"></div>
        <p className="text-xs text-on-surface-variant leading-relaxed">
          Manage your travel schedule, review confirmation vouchers, track payment settlements, and review gear preparation suggestions for high-altitude passes.
        </p>
      </div>

      {bookings.length === 0 ? (
        /* Empty State */
        <div className="bg-white border border-outline-variant/30 rounded-sm p-10 md:p-16 text-center max-w-xl mx-auto space-y-6 card-shadow" id="empty-bookings-state">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-surface-container-low text-on-surface-variant/40">
            <Calendar className="w-8 h-8 text-primary-brand" />
          </div>
          <div className="space-y-2">
            <h4 className="font-serif text-xl font-bold text-primary-brand">No Active Reservations Discovered</h4>
            <p className="text-xs text-on-surface-variant max-w-sm mx-auto leading-relaxed">
              You currently have no customized tour bookings secured. Explore our hand-picked high-altitude peak and deep turquoise lake packages to design your sequence.
            </p>
          </div>
          <button
            onClick={onNavigateToPackages}
            className="inline-flex items-center gap-2 bg-secondary-brand hover:opacity-95 text-white font-sans text-xs uppercase tracking-widest font-bold px-6 py-3 rounded-sm shadow-md transition-all active:scale-95 cursor-pointer"
          >
            <Compass className="w-4 h-4 animate-spin-slow" /> Discover Packages
          </button>
        </div>
      ) : (
        /* List & Details Layout */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left panel: List of active boarding tickets */}
          <div className="lg:col-span-7 space-y-4">
            <h4 className="text-xs uppercase tracking-wider font-bold text-primary-brand mb-2">
              Secured Passports ({bookings.length})
            </h4>

            <div className="space-y-3">
              {bookings.map((booking) => {
                const isSelected = selectedBookingDetails?.id === booking.id;
                const isCancelled = booking.status === "Cancelled";

                return (
                  <div
                    key={booking.id}
                    onClick={() => setSelectedBookingDetails(booking)}
                    className={`border transition-all duration-300 rounded-sm cursor-pointer hover:shadow-md p-4 bg-white flex flex-col md:flex-row gap-4 justify-between items-start md:items-center ${
                      isSelected 
                        ? "border-secondary-brand ring-2 ring-secondary-brand/10 bg-secondary-brand/5" 
                        : "border-outline-variant/35"
                    }`}
                  >
                    <div className="flex gap-4 items-start font-sans">
                      <div className={`mt-1 p-2 rounded-sm ${isCancelled ? "bg-red-50 text-red-500" : "bg-emerald-50 text-emerald-600"}`}>
                        <CheckCircle2 className="w-5 h-5" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-serif text-base font-bold text-primary-brand">
                            {booking.packageName}
                          </span>
                          <span className="font-mono text-[10px] text-on-surface-variant px-2 py-0.5 bg-bg-light border border-outline-variant/30 rounded-sm uppercase">
                            {booking.id}
                          </span>
                        </div>
                        
                        <div className="flex gap-4 text-xs text-on-surface-variant flex-wrap">
                          <span className="flex items-center gap-1">
                            <Users className="w-3.5 h-3.5 text-on-surface-variant/75" /> {booking.numberOfTravelers} Guests
                          </span>
                          <span>Departure: <strong>{new Date(booking.departureDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</strong></span>
                        </div>
                      </div>
                    </div>

                    <div className="flex md:flex-col justify-between items-end w-full md:w-auto pt-3 md:pt-0 border-t md:border-t-0 border-outline-variant/20">
                      <div className="text-right">
                        <span className="text-[10px] uppercase font-bold text-on-surface-variant block pb-0.5">Voucher Balance</span>
                        <span className="text-base font-bold text-peak-sunrise">${booking.totalPrice.toLocaleString()}</span>
                      </div>
                      
                      <div className="flex gap-2 mt-2 items-center">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedBookingDetails(booking);
                            if (onShowToast) {
                              onShowToast(`Preparing flight / mountain passport print layout for: ${booking.id}`, "info");
                            }
                            setTimeout(() => {
                              window.print();
                            }, 250);
                          }}
                          className="text-primary-brand hover:text-secondary-brand hover:bg-bg-light p-1.5 rounded-sm transition-all cursor-pointer"
                          title="Print Booking Pass"
                          id={`print-booking-card-btn-${booking.id}`}
                        >
                          <Printer className="w-4 h-4" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleExportPDFForBooking(booking);
                          }}
                          disabled={isExportingPDF}
                          className={`p-1.5 rounded-sm transition-all cursor-pointer ${
                            exportingBookingId === booking.id
                              ? "text-secondary-brand bg-secondary-brand/10 animate-pulse"
                              : "text-primary-brand hover:text-secondary-brand hover:bg-bg-light"
                          } disabled:opacity-50`}
                          title="Export High-Fidelity PDF Voucher"
                          id={`export-pdf-card-btn-${booking.id}`}
                        >
                          {exportingBookingId === booking.id ? (
                            <svg className="animate-spin h-4 w-4 text-secondary-brand" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                          ) : (
                            <FileText className="w-4 h-4 text-red-500" />
                          )}
                        </button>
                        <button
                          onClick={(e) => handleDeleteClick(booking.id, e)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50 p-1.5 rounded-sm transition-colors cursor-pointer"
                          title="Delete Booking"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <ChevronRight className="w-4 h-4 text-on-surface-variant/70 hidden md:block" />
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>

          {/* Right panel: Active ticket inspect */}
          <div className="lg:col-span-5 bg-white border border-outline-variant/35 rounded-sm p-6 space-y-6 card-shadow sticky top-24" id="booking-details-inspector">
            {selectedBookingDetails ? (
              <div className="space-y-5">
                <div className="flex justify-between items-center pb-3 border-b border-outline-variant/20">
                  <div className="space-y-0.5">
                    <span className="text-[10px] uppercase font-bold text-on-surface-variant font-sans">Active Voucher Dossier</span>
                    <h4 className="font-serif text-lg font-bold text-primary-brand">{selectedBookingDetails.packageName}</h4>
                  </div>
                  <span className="font-mono text-xs font-bold text-secondary-brand uppercase px-2.5 py-1 bg-secondary-container/20 rounded-full">
                    {selectedBookingDetails.id}
                  </span>
                </div>

                {/* Traveler specs list */}
                <div className="space-y-3 font-sans text-xs">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-on-surface-variant block">Lead Excursionist</span>
                      <span className="font-bold text-primary-brand block mt-0.5">{selectedBookingDetails.travelerName}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-on-surface-variant block">Departure Date</span>
                      <span className="font-bold text-primary-brand block mt-0.5">
                        {new Date(selectedBookingDetails.departureDate).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-on-surface-variant block">Email Handle</span>
                      <span className="font-medium text-primary-brand block mt-0.5 break-all">{selectedBookingDetails.travelerEmail}</span>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase font-bold text-on-surface-variant block">Phone Coordinates</span>
                      <span className="font-medium text-primary-brand block mt-0.5">{selectedBookingDetails.travelerPhone}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-outline-variant/20 space-y-1.5">
                    <span className="text-[10px] uppercase font-bold text-on-surface-variant block">Add-ons secured</span>
                    {selectedBookingDetails.addons.length > 0 ? (
                      <div className="space-y-1">
                        {selectedBookingDetails.addons.map((add, i) => (
                          <div key={i} className="flex justify-between text-[11px] text-on-surface">
                            <span>{add.name}</span>
                            <span className="font-bold">${add.price}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <span className="text-[11px] text-on-surface-variant italic">No special services selected</span>
                    )}
                  </div>

                  {selectedBookingDetails.notes && (
                    <div className="pt-3 border-t border-outline-variant/20">
                      <span className="text-[10px] uppercase font-bold text-on-surface-variant block">Dietary & Custom notes</span>
                      <p className="text-[11px] text-primary-brand leading-relaxed mt-0.5 bg-bg-light p-2.5 rounded-sm border border-outline-variant/20 italic">
                        "{selectedBookingDetails.notes}"
                      </p>
                    </div>
                  )}

                  {/* High level pricing invoice ledger */}
                  <div className="pt-4 border-t border-outline-variant/20 space-y-2">
                    <div className="flex justify-between text-xs text-on-surface-variant">
                      <span>Base Fare ({selectedBookingDetails.numberOfTravelers} × ${selectedBookingDetails.packagePrice})</span>
                      <span>${(selectedBookingDetails.numberOfTravelers * selectedBookingDetails.packagePrice).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold text-primary-brand pt-2 border-t border-outline-variant/20 text-sm">
                      <span>Grand Total Ledger</span>
                      <span className="text-peak-sunrise font-sans text-base">${selectedBookingDetails.totalPrice.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Print & Apps Script Voucher Action inside the inspector */}
                  <div className="space-y-2">
                    <button
                      onClick={() => handleExportPDFForBooking(selectedBookingDetails)}
                      disabled={isExportingPDF}
                      className={`w-full mt-4 bg-primary-brand hover:bg-secondary-brand text-white py-3 rounded-sm font-semibold tracking-wider uppercase text-center flex justify-center items-center gap-2 cursor-pointer transition-all active:scale-95 text-xs disabled:opacity-50 disabled:cursor-not-allowed`}
                    >
                      <FileText className="w-4 h-4" /> 
                      {exportingBookingId === selectedBookingDetails.id ? "Exporting PDF Voucher..." : "Export High-fidelity PDF Voucher"}
                    </button>

                    {/* Low-priority Actions Panel */}
                    <div className="flex gap-2">
                      <button
                        onClick={() => window.print()}
                        className="flex-1 text-[11px] font-medium text-primary-brand/80 hover:text-primary-brand bg-bg-light hover:bg-on-surface-variant/10 py-2 border border-outline-variant/30 rounded-sm text-center transition-all cursor-pointer"
                      >
                        Print/Save Locally
                      </button>
                      <button
                        onClick={() => setShowScriptHelper(!showScriptHelper)}
                        className={`flex-1 text-[11px] font-medium py-2 rounded-sm text-center border transition-all cursor-pointer flex items-center justify-center gap-1 ${
                          showScriptHelper 
                            ? "bg-secondary-brand/15 text-secondary-brand border-secondary-brand/30" 
                            : "bg-white text-on-surface-variant hover:text-primary-brand border-outline-variant/30"
                        }`}
                      >
                        <Code2 className="w-3.5 h-3.5" />
                        {showScriptHelper ? "Hide Setup Guide" : "GAS Backend Guide"}
                      </button>
                    </div>

                    {/* Danger Zone: Permanent Deletion */}
                    <button
                      onClick={(e) => handleDeleteClick(selectedBookingDetails.id, e)}
                      className="w-full mt-1.5 bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700 py-2 border border-red-200/40 rounded-sm font-bold text-[11px] tracking-widest uppercase text-center flex justify-center items-center gap-1.5 cursor-pointer transition-all active:scale-95"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Permanent Delete Record
                    </button>
                  </div>

                  {/* Google Apps Script Deployment Documentation Helper Panel */}
                  {showScriptHelper && (
                    <div className="mt-4 p-4 bg-bg-light border border-outline-variant/35 rounded-sm space-y-4 animate-fadeIn text-left text-xs text-on-surface" id="gas-setup-tutorial-guide">
                      <div className="flex justify-between items-center pb-2 border-b border-outline-variant/20">
                        <div className="flex items-center gap-1.5 font-bold text-primary-brand text-xs">
                          <Code2 className="w-4 h-4 text-secondary-brand" />
                          <span>Google Apps Script setup helper</span>
                        </div>
                        <button
                          onClick={copyScriptCodeToClipboard}
                          className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] bg-secondary-brand text-white rounded-sm hover:opacity-90 active:scale-95 transition-all font-semibold font-sans uppercase tracking-wider cursor-pointer"
                        >
                          {copiedText ? (
                            <>
                              <Check className="w-3 h-3 text-emerald-200 fill-emerald-200" /> Copied!
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3" /> Copy Code.gs
                            </>
                          )}
                        </button>
                      </div>

                      <div className="space-y-3 font-sans leading-relaxed text-[11px]">
                        <p>
                          To fully connect your ledger, generated PDF invoice files, and automated email confirmation system:
                        </p>
                        <ol className="list-decimal pl-4 space-y-2">
                          <li>
                            Open the target Google Spreadsheet using{" "}
                            <a 
                              href="https://docs.google.com/spreadsheets/d/16VtJrOgR1CntIRKfPbKMVv09uNoby2HJ_59MhyGWgq8/edit?usp=sharing" 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="text-secondary-brand font-bold underline inline-flex items-center gap-0.5 hover:text-peak-sunrise"
                            >
                              This URL <ExternalLink className="w-2.5 h-2.5" />
                            </a>.
                          </li>
                          <li>
                            Inside the spreadsheet, navigate to the menu: <strong>Extensions &gt; Apps Script</strong>.
                          </li>
                          <li>
                            Delete any default placeholder function template and paste the copied Google Apps Script code.
                          </li>
                          <li>
                            Click the floppy disk icon or press <code>Ctrl+S</code> to save the workspace project.
                          </li>
                          <li>
                            Click the <strong>Deploy</strong> button in the top right, select <strong>New Deployment</strong>.
                          </li>
                          <li>
                            Select <strong>Web App</strong> gear icon type. Configure the permissions exactly:
                            <ul className="list-disc pl-4 mt-1 space-y-0.5">
                              <li>Execute as: <strong>Me (your account)</strong></li>
                              <li>Who has access: <strong>Anyone</strong></li>
                            </ul>
                          </li>
                          <li>
                            Deploy the project, authorize permissions, and copy the generated <strong>Web App URL</strong>.
                          </li>
                          <li>
                            Define that URL inside <code>.env</code> file as <code>VITE_APPS_SCRIPT_URL</code>.
                          </li>
                        </ol>
                      </div>
                    </div>
                  )}

                  {/* Dynamic Reviews Integration Panel inside the inspector */}
                  {selectedBookingDetails.status === "Confirmed" && (
                    <div className="pt-4 border-t border-outline-variant/20 space-y-3 font-sans text-left" id="excursionist-review-panel">
                      <div className="flex items-center gap-2 text-[10px] uppercase font-bold text-on-surface-variant">
                        <MessageSquare className="w-3.5 h-3.5 text-secondary-brand" />
                        <span>High-Altitude Excursion Review</span>
                      </div>

                      {reviewSuccessMessage && (
                        <div className="bg-emerald-50 text-emerald-700 text-[11px] p-2.5 rounded border border-emerald-200 font-medium">
                          {reviewSuccessMessage}
                        </div>
                      )}

                      {existingReview && !isEditingReview ? (
                        /* Display Existing Review */
                        <div className="bg-bg-light border border-outline-variant/25 rounded p-3 space-y-2.5">
                          <div className="flex justify-between items-center">
                            <div className="flex gap-0.5 text-peak-sunrise">
                              {[...Array(5)].map((_, i) => (
                                <Star 
                                  key={i} 
                                  className={`w-3.5 h-3.5 ${i < existingReview.rating ? "fill-peak-sunrise text-peak-sunrise" : "text-outline-variant/30"}`} 
                                />
                              ))}
                            </div>
                            <span className="text-[9px] text-on-surface-variant font-mono">
                              Reviewed on {existingReview.reviewDate}
                            </span>
                          </div>
                          
                          <p className="text-[11px] text-primary-brand italic leading-relaxed">
                            "{existingReview.comment}"
                          </p>

                          <div className="flex gap-3 pt-2 text-[10px] items-center justify-end border-t border-outline-variant/10">
                            <button
                              type="button"
                              onClick={() => {
                                setIsEditingReview(true);
                                setRatingInput(existingReview.rating);
                                setCommentInput(existingReview.comment);
                              }}
                              className="text-secondary-brand hover:underline font-bold uppercase tracking-wider cursor-pointer flex items-center gap-1"
                            >
                              Edit Review
                            </button>
                            <span className="text-on-surface-variant/30">|</span>
                            <button
                              type="button"
                              onClick={() => {
                                if (onDeleteReview) onDeleteReview(existingReview.id);
                              }}
                              className="text-red-600 hover:underline font-bold uppercase tracking-wider cursor-pointer"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ) : (
                        /* Review Form (Empty state or Editing Mode) */
                        <form onSubmit={handleReviewSubmit} className="space-y-3 bg-bg-light border border-outline-variant/20 rounded-sm p-3 text-left">
                          <div className="space-y-1">
                            <label className="text-[10px] font-bold text-on-surface-variant uppercase block">
                              {isEditingReview ? "Revise Star Rating" : "How would you rate this tour?"}
                            </label>
                            
                            {/* Interactive Stars */}
                            <div className="flex gap-1.5">
                              {[1, 2, 3, 4, 5].map((star) => {
                                const isLit = hoverRating !== null ? star <= hoverRating : star <= ratingInput;
                                return (
                                  <button
                                    key={star}
                                    type="button"
                                    onClick={() => setRatingInput(star)}
                                    onMouseEnter={() => setHoverRating(star)}
                                    onMouseLeave={() => setHoverRating(null)}
                                    className="p-0.5 transition-transform hover:scale-110 cursor-pointer focus:outline-none"
                                    title={`Rate ${star} stars`}
                                  >
                                    <Star 
                                      className={`w-5 h-5 transition-colors ${
                                        isLit 
                                          ? "fill-peak-sunrise text-peak-sunrise" 
                                          : "text-outline-variant/40"
                                      }`} 
                                    />
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          <div className="space-y-1">
                            <label htmlFor="review-comment-input" className="text-[10px] font-bold text-on-surface-variant uppercase block">
                              Comments & Feedback
                            </label>
                            <textarea
                              id="review-comment-input"
                              value={commentInput}
                              onChange={(e) => setCommentInput(e.target.value)}
                              placeholder="e.g. Beautiful mountain trails, highly experienced driver, and clear starry night cottage layout..."
                              className="w-full text-xs text-primary-brand bg-white border border-outline-variant/40 rounded-sm p-2 outline-none focus:ring-1 focus:ring-secondary-brand min-h-[72px]"
                              required
                            />
                          </div>

                          <div className="flex justify-end gap-2 text-[10px]">
                            {isEditingReview && (
                              <button
                                type="button"
                                onClick={() => setIsEditingReview(false)}
                                className="px-3 py-1.5 border border-outline-variant bg-white text-on-surface-variant uppercase font-bold rounded-sm cursor-pointer hover:bg-bg-light transition-all"
                              >
                                Cancel
                              </button>
                            )}
                            <button
                              type="submit"
                              className="px-3.5 py-1.5 bg-secondary-brand text-white uppercase font-bold rounded-sm cursor-pointer hover:opacity-95 transition-all text-[10px] tracking-wide"
                            >
                              {existingReview ? "Save Changes" : "Submit Official Review"}
                            </button>
                          </div>
                        </form>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center py-16 space-y-4 text-on-surface-variant/60">
                <FileText className="w-10 h-10 mx-auto text-primary-brand/30" />
                <div className="space-y-1 text-xs">
                  <p className="font-bold text-primary-brand">Ticket Authorization Details</p>
                  <p className="max-w-[200px] mx-auto text-[11px]">Select any confirmed excursion voucher on the left to inspect high-fidelity boarding requirements or export PDF files.</p>
                </div>
              </div>
            )}
          </div>

        </div>
      )}

      {/* Traveler Personal Reviews Ledger List at bottom of layout */}
      {bookings.length > 0 && reviewsState.filter(r => bookings.some(b => b.id === r.bookingId)).length > 0 && (
        <div className="mt-16 pt-10 border-t border-outline-variant/30 space-y-6 text-left" id="traveler-reviews-ledger-footer">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-secondary-brand tracking-[0.2em] block font-sans">Verified Ledger Entries</span>
            <h3 className="font-serif text-2xl font-bold text-primary-brand tracking-tight">
              My Submitted Excursion Reviews
            </h3>
            <p className="text-xs text-on-surface-variant max-w-sm">
              All official comments cataloged and displayed publicly on our corporate heritage logs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-sans">
            {reviewsState
              .filter(r => bookings.some(b => b.id === r.bookingId))
              .map((rev) => (
                <div key={rev.id} className="bg-white border border-outline-variant/30 rounded p-5 space-y-3.5 card-shadow flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex justify-between items-center text-[10px]">
                      <div className="flex gap-0.5 text-peak-sunrise">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-3.5 h-3.5 ${i < rev.rating ? "fill-peak-sunrise text-peak-sunrise" : "text-outline-variant/30"}`} 
                          />
                        ))}
                      </div>
                      <span className="text-on-surface-variant/70 block bg-bg-light px-2 py-0.5 border border-outline-variant/20 rounded-sm font-mono">
                        {rev.reviewDate}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[10px] text-secondary-brand font-bold uppercase tracking-wider block">{rev.packageName}</span>
                      <p className="text-xs text-primary-brand italic leading-relaxed">
                        "{rev.comment}"
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-outline-variant/15 mt-3 flex justify-between items-center text-[10px]">
                    <span className="font-bold text-primary-brand font-mono uppercase tracking-wide">
                      Ref: {rev.bookingId}
                    </span>
                    <button
                      onClick={() => {
                        if (onDeleteReview) onDeleteReview(rev.id);
                      }}
                      className="text-red-600 hover:underline font-bold uppercase tracking-wider cursor-pointer"
                    >
                      Delete Entry
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
