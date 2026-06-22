import React, { useState, useEffect } from "react";
import { Mail, Send, Search, CheckCircle2, AlertCircle, Trash2, Library, Award, FileText, PlusCircle, ArrowRight, Eye, Sparkles } from "lucide-react";
import { auth } from "../firebase";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";

interface Itinerary {
  id: number;
  title: string;
  destination: string;
  duration: string;
  details: string;
  createdAt?: string;
}

interface SentLog {
  id: number;
  recipient: string;
  subject: string;
  body: string;
  status: string;
  sentAt?: string;
}

interface GmailMessageHeader {
  name: string;
  value: string;
}

interface GmailMessageDetails {
  id: string;
  snippet: string;
  subject?: string;
  from?: string;
  date?: string;
}

interface GmailManagerProps {
  authToken: string | null;
  currentUser: any;
  onOpenAuth: () => void;
  onShowToast: (message: string, type: "success" | "error" | "info") => void;
}

export default function GmailManager({ 
  authToken, 
  currentUser, 
  onOpenAuth, 
  onShowToast 
}: GmailManagerProps) {
  // Gmail integration state
  const [gmailToken, setGmailToken] = useState<string | null>(null);
  const [isAuthorizing, setIsAuthorizing] = useState(false);
  
  // Tab states
  const [activeSubTab, setActiveSubTab] = useState<"compose" | "search" | "itinerary">("compose");

  // Compose State
  const [recipient, setRecipient] = useState("");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [isSending, setIsSending] = useState(false);

  // Search State
  const [searchQuery, setSearchQuery] = useState("Naran");
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<GmailMessageDetails[]>([]);

  // PostgreSQL Backed States
  const [itineraries, setItineraries] = useState<Itinerary[]>([]);
  const [sentLogs, setSentLogs] = useState<SentLog[]>([]);
  const [isLoadingLogs, setIsLoadingLogs] = useState(false);

  // New Itinerary Form State
  const [newTitle, setNewTitle] = useState("");
  const [newDestination, setNewDestination] = useState("Lake Saif-ul-Malook");
  const [newDuration, setNewDuration] = useState("3 Days");
  const [newDetails, setNewDetails] = useState("");
  const [isSavingItinerary, setIsSavingItinerary] = useState(false);

  // Predefined email templates
  const templates = [
    {
      id: "safety",
      name: "🏔️ Alpine Safety & High-Altitude Briefing",
      subject: "Important Trekking Safety & High-Altitude Briefing - Naran",
      body: "Hello Fellow Adventurer,\n\nAs you prepare for your mountaineering excursion with Naran Travellers, please review our legacy safety briefing:\n\n1. ACCLIMATIZATION: Spend at least 24 hours at 2,500m+ before doing grueling ascents.\n2. HYDRATION: Drink 4L of water daily. Glacial streams are pristine but must be filtered.\n3. EMERGENCY COORDINATES: Emergency Base Camp (Naran bypass) is reachable at +92 (300) 8371997.\n\nClimb safely,\nNaran Travellers Expedition Team (Est. 1997)"
    },
    {
      id: "gear",
      name: "🎒 Essential Mountain Excursion Gear List",
      subject: "Your Official Mountain Excursion Gear Checklist",
      body: "Hello Climber,\n\nHere is your official Naran high-altitude gear checklist required for our upcoming meadows tour:\n\n- Outer Shell: Windproof and waterproof Gore-Tex jacket.\n- Footwear: Sturdy ankle-high trekking boots with deep tread.\n- Navigation: Thermal gloves, UV sunglasses, and headlamp.\n- Camp essentials: 4-season insulated sleeping bag.\n\nPrepare well!\nNaran Travellers Team"
    },
    {
      id: "itinerary_outline",
      name: "📍 Naran Valleys 3-Day Luxury Adventure Outline",
      subject: "Your Custom 3-Day Naran Valley Tour Outline",
      body: "Hi Traveler,\n\nHere is the premier itinerary scheduled for your Naran Valleys luxury trip:\n\n• Day 1: Arrive in Naran Valley, transfer to luxury cliffs cottage, and evening stargazing over the Kunhar River.\n• Day 2: Advanced 4x4 Jeep transfer to Lake Saif-ul-Malook & glacial walk.\n• Day 3: High-altitude hike to alpine meadows of Siri Paye, and departure.\n\nBest regards,\nNaran Travellers Team"
    }
  ];

  // Fetch Cloud SQL backed log data and itineraries
  const fetchCloudSqlData = async () => {
    if (!authToken) return;
    setIsLoadingLogs(true);
    try {
      // 1. Get Sent email logs
      const logsRes = await fetch("/api/gmail-logs", {
        headers: { "Authorization": `Bearer ${authToken}` }
      });
      if (logsRes.ok) {
        const data = await logsRes.json();
        setSentLogs(data.logs || []);
      }

      // 2. Get Custom Itineraries
      const itinRes = await fetch("/api/itineraries", {
        headers: { "Authorization": `Bearer ${authToken}` }
      });
      if (itinRes.ok) {
        const data = await itinRes.json();
        setItineraries(data.itineraries || []);
      }
    } catch (err) {
      console.error("Failed to load PostgreSQL Cloud SQL data:", err);
    } finally {
      setIsLoadingLogs(false);
    }
  };

  useEffect(() => {
    if (authToken) {
      fetchCloudSqlData();
    }
  }, [authToken]);

  // Handle Google OAuth specifically for Gmail Scopes
  const handleConnectGmail = async () => {
    setIsAuthorizing(true);
    onShowToast("Initiating Google accounts security popup...", "info");

    const provider = new GoogleAuthProvider();
    // Add scopes requested by the user
    provider.addScope("https://mail.google.com/");
    provider.addScope("https://www.googleapis.com/auth/gmail.send");
    provider.addScope("https://www.googleapis.com/auth/gmail.compose");
    provider.addScope("https://www.googleapis.com/auth/gmail.readonly");

    try {
      const result = await signInWithPopup(auth, provider);
      const credential = GoogleAuthProvider.credentialFromResult(result);
      const accessToken = credential?.accessToken;

      if (!accessToken) {
        throw new Error("Failed to extract valid access token.");
      }

      setGmailToken(accessToken);
      onShowToast("Mountain Mailroom linked successfully with Gmail scopes!", "success");
    } catch (err: any) {
      console.error("Gmail OAuth failed:", err);
      onShowToast(err.message || "OAuth validation aborted.", "error");
    } finally {
      setIsAuthorizing(false);
    }
  };

  // Populate Compose with a predefined template
  const handleApplyTemplate = (tpl: typeof templates[0]) => {
    setSubject(tpl.subject);
    setBody(tpl.body);
    onShowToast(`Applied template: ${tpl.name.slice(3)}`, "success");
  };

  // Send Email via Gmail REST API and log to Cloud SQL
  const handleSendEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!gmailToken) {
      onShowToast("Please authorize Gmail integration first.", "error");
      return;
    }

    const cleanRecipient = recipient.trim();
    if (!cleanRecipient || !cleanRecipient.includes("@")) {
      onShowToast("Please specify a valid recipient email address.", "error");
      return;
    }

    setIsSending(true);

    try {
      // Gmail RFC 2822 web format string
      const rfcMessage = [
        `To: ${cleanRecipient}`,
        `Subject: ${subject}`,
        "Content-Type: text/plain; charset=utf-8",
        "",
        body
      ].join("\r\n");

      // Base64Url encode safe
      const encodedMessage = btoa(unescape(encodeURIComponent(rfcMessage)))
        .replace(/\+/g, "-")
        .replace(/\//g, "_")
        .replace(/=+$/, "");

      const gmailApiUrl = "https://gmail.googleapis.com/gmail/v1/users/me/messages/send";
      const gmailRes = await fetch(gmailApiUrl, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${gmailToken}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ raw: encodedMessage })
      });

      if (!gmailRes.ok) {
        const errText = await gmailRes.text();
        throw new Error(`Gmail API failure: ${errText}`);
      }

      onShowToast("Email securely dispatched via official Gmail servers!", "success");

      // Log sent activity to PostgreSQL database if logged in
      if (authToken) {
        const logRes = await fetch("/api/gmail-logs", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${authToken}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            recipient: cleanRecipient,
            subject,
            body,
            status: "sent"
          })
        });

        if (logRes.ok) {
          fetchCloudSqlData(); // Refresh list to show newly logged entry
        }
      }

      // Reset
      setRecipient("");
      setSubject("");
      setBody("");
    } catch (err: any) {
      console.error("Mailing dispatcher failure:", err);
      onShowToast(err.message || "Failed to dispatch email", "error");
    } finally {
      setIsSending(false);
    }
  };

  // Search Inbox via Gmail API
  const handleSearchInbox = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!gmailToken) {
      onShowToast("Please link your Gmail account first.", "error");
      return;
    }

    setIsSearching(true);
    setSearchResults([]);

    try {
      const listUrl = `https://gmail.googleapis.com/gmail/v1/users/me/messages?maxResults=8&q=${encodeURIComponent(searchQuery)}`;
      const listResponse = await fetch(listUrl, {
        headers: { "Authorization": `Bearer ${gmailToken}` }
      });

      if (!listResponse.ok) {
        throw new Error("Failed to search messages from Gmail account.");
      }

      const listData = await listResponse.json();
      const messages = listData.messages || [];

      if (messages.length === 0) {
        onShowToast("No email matching search query found.", "info");
        setIsSearching(false);
        return;
      }

      // Fetch metadata details for each message
      const detailsList: GmailMessageDetails[] = [];
      for (const msg of messages) {
        const msgUrl = `https://gmail.googleapis.com/gmail/v1/users/me/messages/${msg.id}?format=metadata&metadataHeaders=Subject&metadataHeaders=From&metadataHeaders=Date`;
        const msgResponse = await fetch(msgUrl, {
          headers: { "Authorization": `Bearer ${gmailToken}` }
        });

        if (msgResponse.ok) {
          const msgData = await msgResponse.json();
          const headers: GmailMessageHeader[] = msgData.payload?.headers || [];
          const subject = headers.find((h) => h.name === "Subject")?.value || "No Subject";
          const from = headers.find((h) => h.name === "From")?.value || "Unknown Sender";
          const date = headers.find((h) => h.name === "Date")?.value || "";

          detailsList.push({
            id: msg.id,
            snippet: msgData.snippet || "",
            subject,
            from,
            date
          });
        }
      }

      setSearchResults(detailsList);
      onShowToast(`Discovered ${detailsList.length} matches from your inbox!`, "success");
    } catch (err: any) {
      console.error("Gmail search failed:", err);
      onShowToast(err.message || "Failed searching inbox.", "error");
    } finally {
      setIsSearching(false);
    }
  };

  // Write Travel Itinerary to Cloud SQL DB
  const handleSaveItinerary = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authToken) {
      onOpenAuth();
      return;
    }

    if (!newTitle.trim() || !newDetails.trim()) {
      onShowToast("Please specify itinerary title and details.", "error");
      return;
    }

    setIsSavingItinerary(true);

    try {
      const res = await fetch("/api/itineraries", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${authToken}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          title: newTitle.trim(),
          destination: newDestination,
          duration: newDuration,
          details: newDetails.trim()
        })
      });

      if (!res.ok) {
        throw new Error("Could not preserve travel itinerary in Cloud SQL.");
      }

      onShowToast("Travel itinerary backed up to Cloud SQL successfully!", "success");
      setNewTitle("");
      setNewDetails("");
      fetchCloudSqlData(); // Reload itineraries from backend
    } catch (err: any) {
      console.error("Save itinerary failed:", err);
      onShowToast(err.message || "Local database write failed.", "error");
    } finally {
      setIsSavingItinerary(false);
    }
  };

  // Delete an itinerary from Cloud SQL DB
  const handleDeleteItinerary = async (id: number) => {
    const isConfirmed = window.confirm("Are you sure you want to permanently delete this travel itinerary from Cloud SQL database?");
    if (!isConfirmed) return;

    try {
      const res = await fetch(`/api/itineraries/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${authToken}` }
      });

      if (res.ok) {
        onShowToast("Itinerary removed from Cloud SQL.", "success");
        fetchCloudSqlData();
      } else {
        throw new Error("Unable to delete selected itinerary.");
      }
    } catch (err: any) {
      console.error("Delete itinerary failed:", err);
      onShowToast(err.message || "Failed to update record.", "error");
    }
  };

  // Export/populate saved itinerary content into email compose tab
  const handleEmailItinerary = (itin: Itinerary) => {
    setActiveSubTab("compose");
    setSubject(`Expedition Outline: ${itin.title} - ${itin.destination}`);
    setBody(`Hello,\n\nI want to share this custom expedition itinerary outline compiled using Naran Travellers :\n\n📍 Destination: ${itin.destination}\n⏳ Duration: ${itin.duration}\n\n✨ ITINERARY HIGHLIGHTS:\n${itin.details}\n\nLet me know what you think!\nBest regards`);
    onShowToast("Itinerary loaded to compose editor!", "info");
  };

  return (
    <section className="py-[48px] max-w-[1200px] mx-auto px-5 md:px-[64px]" id="mountain-mailroom-dashboard">
      
      {/* Editorial Header Hero */}
      <div className="border-b border-primary-brand/10 pb-8 mb-10 text-stone-900 font-sans" id="mailroom-intro">
        <span className="text-xs uppercase tracking-[0.25em] text-peak-sunrise font-black font-sans block mb-2">
          INTEGRATED SERVICES PORTAL
        </span>
        <h2 className="text-3xl md:text-[40px] font-serif font-semibold tracking-tight text-primary-brand leading-none mb-4">
          Mountain Mailroom & Cloud SQL Planner
        </h2>
        <p className="text-sm text-on-surface-variant max-w-[720px] leading-relaxed">
          Link your Gmail safely via Google OAuth to explore your high-altitude communications, dispatch safety briefings, or project mountaineering plans directly backed by highly-durable, secure Cloud SQL (PostgreSQL) databases.
        </p>
      </div>

      {!authToken ? (
        <div className="bg-white p-8 rounded-sm border border-outline-variant/30 text-center shadow-sm space-y-4 max-w-[500px] mx-auto my-12" id="unauthenticated-placeholder">
          <AlertCircle className="w-12 h-12 text-peak-sunrise mx-auto" />
          <h3 className="font-serif text-lg font-bold">Account Registration Required</h3>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            Please register or sign in to Naran Travellers to sync your mail briefs, compile travel plans, and safely save databases records.
          </p>
          <button 
            onClick={onOpenAuth}
            className="w-full bg-primary-brand hover:opacity-95 text-white py-2.5 px-4 rounded-sm text-xs font-bold cursor-pointer transition-colors"
          >
            Sign In / Register Now
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start" id="mailroom-interface-grid">
          
          {/* Left Column: Gmail Linkage status & Cloud SQL Statistics */}
          <div className="lg:col-span-4 space-y-6" id="mailroom-settings-sidebar">
            
            {/* 1. Gmail Link box */}
            <div className="bg-white p-6 rounded-sm border border-outline-variant/30 shadow-sm space-y-4">
              <div className="flex items-center gap-2.5">
                <div className={`p-2 rounded-sm ${gmailToken ? "bg-emerald-50 text-emerald-600" : "bg-amber-100 text-peak-sunrise"}`}>
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs font-bold font-sans uppercase tracking-[0.1em] text-primary-brand">
                    Gmail Connection State
                  </h3>
                  <p className="text-[11px] text-on-surface-variant">
                    {gmailToken ? "Connected with official scopes" : "Awaiting user authentication"}
                  </p>
                </div>
              </div>

              {gmailToken ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-bold bg-emerald-50/50 p-2.5 rounded-sm border border-emerald-100">
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                    <span>Gmail Linked Server-Side</span>
                  </div>
                  <p className="text-[10px] text-on-surface-variant/80 italic leading-relaxed">
                    You can search your inbox messages or dispatch itineraries directly using your real Gmail account safely.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-[11px] text-on-surface-variant leading-relaxed">
                    Link your Gmail to search messages, receive climb updates, or export blueprints safely to your inbox.
                  </p>
                  
                  {/* Styled Sign In With Google button */}
                  <button 
                    onClick={handleConnectGmail}
                    disabled={isAuthorizing}
                    className="w-full bg-white hover:bg-stone-50 border border-outline-variant/70 text-on-surface py-2.5 px-4 rounded-sm cursor-pointer transition-all flex items-center justify-center gap-2.5"
                    id="link-gmail-gsi-btn"
                  >
                    {isAuthorizing ? (
                      <div className="h-4 w-4 border-2 border-primary-brand border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-4 h-4 flex-shrink-0">
                          <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                          <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                          <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                          <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                        </svg>
                        <span className="text-xs font-bold font-sans">Connect Mountain Mailroom</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* 2. Cloud SQL Storage Metrics */}
            <div className="bg-gradient-to-br from-primary-brand to-[#0f2921] text-white p-6 rounded-sm shadow-sm space-y-4">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-peak-sunrise font-black font-sans leading-none block">
                    DATABASE TELEMETRY
                  </span>
                  <h3 className="font-serif text-base font-bold">Cloud SQL Active</h3>
                </div>
                <div className="bg-peak-sunrise/20 border border-peak-sunrise/40 text-[10px] text-peak-sunrise font-bold py-0.5 px-2 rounded-sm uppercase font-mono tracking-wider animate-pulse">
                  Ready
                </div>
              </div>

              <div className="space-y-2 border-t border-white/10 pt-3">
                <div className="flex justify-between text-xs opacity-80 font-sans">
                  <span>Engine:</span>
                  <span className="font-mono text-peak-sunrise">PostgreSQL (Drizzle)</span>
                </div>
                <div className="flex justify-between text-xs opacity-80 font-sans">
                  <span>Planners Synced:</span>
                  <span>{itineraries.length} records</span>
                </div>
                <div className="flex justify-between text-xs opacity-80 font-sans">
                  <span>Mailing Logs:</span>
                  <span>{sentLogs.length} logs synced</span>
                </div>
                <div className="flex justify-between text-xs opacity-80 font-sans">
                  <span>Firebase Token Status:</span>
                  <span className="text-emerald-400 font-bold">Verified</span>
                </div>
              </div>

              <p className="text-[10px] text-white/50 leading-relaxed italic">
                All itinerary creations and mail activity logging writes natively to Google Cloud SQL (asia-southeast1 database cluster). Relational constraints prevent orphan records.
              </p>
            </div>

            {/* 3. Predefined Quick templates */}
            <div className="bg-white p-6 rounded-sm border border-outline-variant/30 shadow-sm space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-[0.1em] text-primary-brand font-sans flex items-center gap-1.5">
                <Library className="w-4 h-4 text-peak-sunrise" />
                <span>Expedition Mail Templates</span>
              </h4>
              <p className="text-[11px] text-on-surface-variant mb-2">
                Click a template to load safety outlines, checklist coordinates, or schedules into your compose board:
              </p>
              <div className="space-y-2">
                {templates.map((tpl) => (
                  <button
                    key={tpl.id}
                    onClick={() => handleApplyTemplate(tpl)}
                    className="w-full text-left p-2 rounded-[3px] border border-stone-100 hover:border-peak-sunrise/30 hover:bg-stone-50 transition-colors text-xs text-on-surface font-sans cursor-pointer flex items-center justify-between"
                  >
                    <span className="truncate pr-2 font-medium">{tpl.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 flex-shrink-0 text-on-surface-variant/45" />
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Dynamic Tabs (Compose, Search Inbox, Save custom Itineraries) */}
          <div className="lg:col-span-8 bg-white rounded-sm border border-outline-variant/30 shadow-sm overflow-hidden" id="mailroom-working-hub">
            
            {/* Hub tabs bar */}
            <div className="flex border-b border-outline-variant/20 bg-stone-50" id="hub-tabs-list">
              <button
                onClick={() => setActiveSubTab("compose")}
                className={`flex-1 py-4 px-3 md:px-5 font-sans font-medium text-xs md:text-sm tracking-wide text-center border-b-[2.5px] transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  activeSubTab === "compose"
                    ? "border-primary-brand text-primary-brand font-bold bg-white"
                    : "border-transparent text-on-surface-variant hover:text-primary-brand hover:bg-stone-100/50"
                }`}
                id="tab-btn-compose"
              >
                <Send className="w-3.5 h-3.5 text-secondary-brand" />
                Compose & Dispatch
              </button>
              <button
                onClick={() => setActiveSubTab("search")}
                className={`flex-1 py-4 px-3 md:px-5 font-sans font-medium text-xs md:text-sm tracking-wide text-center border-b-[2.5px] transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  activeSubTab === "search"
                    ? "border-primary-brand text-primary-brand font-bold bg-white"
                    : "border-transparent text-on-surface-variant hover:text-primary-brand hover:bg-stone-100/50"
                }`}
                id="tab-btn-search"
              >
                <Search className="w-3.5 h-3.5 text-secondary-brand" />
                Inbox Explorer
              </button>
              <button
                onClick={() => setActiveSubTab("itinerary")}
                className={`flex-1 py-4 px-3 md:px-5 font-sans font-medium text-xs md:text-sm tracking-wide text-center border-b-[2.5px] transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  activeSubTab === "itinerary"
                    ? "border-primary-brand text-primary-brand font-bold bg-white"
                    : "border-transparent text-on-surface-variant hover:text-primary-brand hover:bg-stone-100/50"
                }`}
                id="tab-btn-itinerary"
              >
                <PlusCircle className="w-3.5 h-3.5 text-secondary-brand" />
                Postgres Travel Planner
              </button>
            </div>

            {/* Hub body */}
            <div className="p-6 md:p-8" id="hub-tab-body">
              
              {/* TAB 1: COMPOSE */}
              {activeSubTab === "compose" && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <h3 className="font-serif text-lg font-bold text-primary-brand flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-peak-sunrise" />
                      Dispatch Official Alpine Mail
                    </h3>
                    <p className="text-xs text-on-surface-variant">
                      Draft an alpine advisory or use any template. Sending logs will be preserved in Cloud SQL.
                    </p>
                  </div>

                  {!gmailToken ? (
                    <div className="border border-dashed border-outline-variant/60 rounded-sm p-8 text-center bg-stone-50 space-y-3">
                      <AlertCircle className="w-8 h-8 text-peak-sunrise mx-auto" />
                      <h4 className="text-xs font-bold text-primary-brand">Mailing Engine Offline</h4>
                      <p className="text-[11px] text-on-surface-variant max-w-[360px] mx-auto">
                        Gmail authorization token is required to dispatch real emails. Please link your Gmail account using the sidebar.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSendEmail} className="space-y-4">
                      
                      <div className="space-y-1.5">
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-primary-brand">
                          Recipient Email Address (To)
                        </label>
                        <input
                          type="email"
                          required
                          value={recipient}
                          onChange={(e) => setRecipient(e.target.value)}
                          placeholder="recipient@example.com"
                          className="w-full bg-stone-50 border border-outline border-outline-variant/40 rounded-sm px-3.5 py-2.5 text-xs focus:ring-1 focus:ring-peak-sunrise outline-none font-sans"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-primary-brand">
                          Mailing Subject Line
                        </label>
                        <input
                          type="text"
                          required
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          placeholder="Expedition Update or Travel Notice"
                          className="w-full bg-stone-50 border border-outline border-outline-variant/40 rounded-sm px-3.5 py-2.5 text-xs focus:ring-1 focus:ring-peak-sunrise outline-none font-sans"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <div className="flex justify-between items-center">
                          <label className="block text-[11px] font-bold uppercase tracking-wider text-primary-brand">
                            Email Message Body
                          </label>
                          <span className="text-[10px] text-on-surface-variant/70 italic">
                            Double check all high-altitude coordinates.
                          </span>
                        </div>
                        <textarea
                          required
                          rows={8}
                          value={body}
                          onChange={(e) => setBody(e.target.value)}
                          placeholder="Type your message details here..."
                          className="w-full bg-stone-50 border border-outline border-outline-variant/40 rounded-sm px-3.5 py-2.5 text-xs focus:ring-1 focus:ring-peak-sunrise outline-none font-mono leading-relaxed"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSending}
                        className="w-full bg-secondary-brand hover:opacity-95 text-white py-3 px-4 rounded-sm text-xs font-bold cursor-pointer transition-all flex items-center justify-center gap-2"
                      >
                        {isSending ? (
                          <>
                            <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            <span>Dispatching securely via Gmail...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-3.5 h-3.5" />
                            <span>Dispatch Email & Sync to SQL</span>
                          </>
                        )}
                      </button>

                    </form>
                  )}

                  {/* Gmail Sent Log Ledger */}
                  <div className="pt-6 border-t border-outline-variant/20 space-y-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-primary-brand flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-peak-sunrise" />
                      <span>Live Sent Communication Ledger (Cloud SQL backed)</span>
                    </h4>
                    
                    {sentLogs.length === 0 ? (
                      <p className="text-[11px] opacity-70 italic font-sans pl-1">
                        No previous sent mails found logged to Cloud SQL database.
                      </p>
                    ) : (
                      <div className="space-y-2.5 max-h-[220px] overflow-y-auto pr-1">
                        {sentLogs.map((log) => (
                          <div 
                            key={log.id} 
                            className="p-3 bg-stone-50 rounded-sm border border-outline-variant/25 font-sans space-y-1.5 hover:border-peak-sunrise/20 transition-colors"
                          >
                            <div className="flex justify-between items-start text-[11px]">
                              <span className="font-bold text-primary-brand truncate max-w-[200px]">
                                To: {log.recipient}
                              </span>
                              <span className="font-mono text-on-surface-variant/70 text-[9px]">
                                {log.sentAt ? new Date(log.sentAt).toLocaleString() : ""}
                              </span>
                            </div>
                            <p className="text-xs font-serif font-bold text-stone-800 line-clamp-1 pl-1">
                              {log.subject}
                            </p>
                            <p className="text-[10px] text-on-surface-variant/80 line-clamp-2 pl-1 bg-white p-1.5 rounded-sm border border-stone-100 font-mono">
                              {log.body}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                </div>
              )}

              {/* TAB 2: SEARCH */}
              {activeSubTab === "search" && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <h3 className="font-serif text-lg font-bold text-primary-brand">
                      Search Linked Gmail Inbox
                    </h3>
                    <p className="text-xs text-on-surface-variant">
                      Query your real Gmail inbox for tour vouchers, climb notifications, or high-altitude updates.
                    </p>
                  </div>

                  {!gmailToken ? (
                    <div className="border border-dashed border-outline-variant/60 rounded-sm p-8 text-center bg-stone-50 space-y-3">
                      <AlertCircle className="w-8 h-8 text-peak-sunrise mx-auto" />
                      <h4 className="text-xs font-bold text-primary-brand">Search Index Offline</h4>
                      <p className="text-[11px] text-on-surface-variant max-w-[360px] mx-auto">
                        Gmail authorization token is required to query your inbox. Please link your Gmail account using the sidebar.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      <form onSubmit={handleSearchInbox} className="flex gap-2">
                        <input
                          type="text"
                          required
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search queries (e.g. Naran, booking, voucher)"
                          className="flex-grow bg-stone-50 border border-outline border-outline-variant/40 rounded-sm px-3.5 py-2 text-xs focus:ring-1 focus:ring-peak-sunrise outline-none font-sans"
                        />
                        <button
                          type="submit"
                          disabled={isSearching}
                          className="bg-primary-brand hover:opacity-95 text-white py-2 px-4 rounded-sm text-xs font-bold cursor-pointer transition-all flex items-center gap-1.5 min-w-[100px] justify-center"
                        >
                          {isSearching ? (
                            <div className="h-4.5 w-4.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          ) : (
                            <>
                              <Search className="w-3.5 h-3.5" />
                              <span>Search</span>
                            </>
                          )}
                        </button>
                      </form>

                      {/* Display Search results list */}
                      <div className="space-y-3 pt-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                          Query Results Matches
                        </h4>

                        {searchResults.length === 0 ? (
                          <div className="p-8 text-center border rounded-sm bg-stone-50/50">
                            <p className="text-xs text-on-surface-variant italic">
                              {isSearching ? "Searching your authentic folders..." : "Enter a search query above to filter real-time inbox items."}
                            </p>
                          </div>
                        ) : (
                          <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                            {searchResults.map((msg) => (
                              <div 
                                key={msg.id} 
                                className="p-3 bg-white hover:bg-stone-50/75 border border-outline-variant/30 rounded-sm text-xs font-sans space-y-2 transition-all hover:shadow-sm"
                              >
                                <div className="flex justify-between items-start text-[10px] text-on-surface-variant">
                                  <span className="font-bold truncate max-w-[220px]">
                                    From: {msg.from}
                                  </span>
                                  <span className="font-mono">{msg.date}</span>
                                </div>
                                <div className="font-serif font-bold text-stone-800 text-[13px] border-b border-stone-50 pb-1">
                                  {msg.subject}
                                </div>
                                <p className="text-xs text-on-surface-variant font-mono pl-1 leading-relaxed italic line-clamp-2">
                                  {msg.snippet}...
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                </div>
              )}

              {/* TAB 3: POSTGRES TRAVEL PLANNER */}
              {activeSubTab === "itinerary" && (
                <div className="space-y-6">
                  <div className="space-y-1">
                    <h3 className="font-serif text-lg font-bold text-primary-brand flex items-center gap-1.5">
                      <FileText className="w-5 h-5 text-peak-sunrise" />
                      Plan Custom Mountaineering Trip (Cloud SQL)
                    </h3>
                    <p className="text-xs text-on-surface-variant">
                      Compile and preserve customized high-altitude tour itineraries inside our Postgres database. You can directly edit and email draft schedules via Gmail!
                    </p>
                  </div>

                  {/* Saving Itinerary Form */}
                  <form onSubmit={handleSaveItinerary} className="p-4 bg-stone-50 rounded-sm border border-outline border-outline-variant/40 space-y-3">
                    <h4 className="text-[11px] font-extrabold uppercase tracking-widest text-primary-brand">
                      Compile New Outline
                    </h4>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold text-on-surface-variant mb-1 uppercase">
                          Itinerary Title
                        </label>
                        <input
                          type="text"
                          required
                          value={newTitle}
                          onChange={(e) => setNewTitle(e.target.value)}
                          placeholder="Saif-ul-Malook Honeymoon Escape"
                          className="w-full bg-white border border-outline-variant/50 rounded-sm px-2.5 py-1.5 text-xs outline-none focus:ring-1 focus:ring-peak-sunrise"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-on-surface-variant mb-1 uppercase">
                          Target Destination
                        </label>
                        <select
                          value={newDestination}
                          onChange={(e) => setNewDestination(e.target.value)}
                          className="w-full bg-white border border-outline-variant/50 rounded-sm px-2.5 py-1.5 text-xs outline-none focus:ring-1 focus:ring-peak-sunrise"
                        >
                          <option value="Lake Saif-ul-Malook">Lake Saif-ul-Malook</option>
                          <option value="Babusar Top Pass">Babusar Top Pass</option>
                          <option value="Ansoo Lake Crest">Ansoo Lake Crest</option>
                          <option value="Siri Paye Meadows">Siri Paye Meadows</option>
                          <option value="Lulusar Lake Basin">Lulusar Lake Basin</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-on-surface-variant mb-1 uppercase">
                          Estimated Duration
                        </label>
                        <select
                          value={newDuration}
                          onChange={(e) => setNewDuration(e.target.value)}
                          className="w-full bg-white border border-outline-variant/50 rounded-sm px-2.5 py-1.5 text-xs outline-none focus:ring-1 focus:ring-peak-sunrise"
                        >
                          <option value="2 Days">2 Days (Express)</option>
                          <option value="3 Days">3 Days (Recommended)</option>
                          <option value="5 Days">5 Days (Standard)</option>
                          <option value="7 Days">7 Days (Full Expedition)</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-[10px] font-bold text-on-surface-variant uppercase">
                        Highlights & Details
                      </label>
                      <textarea
                        required
                        rows={3}
                        value={newDetails}
                        onChange={(e) => setNewDetails(e.target.value)}
                        placeholder="Day 1: Jeep ride to Siri Paye... Day 2: Glacial walk..."
                        className="w-full bg-white border border-outline-variant/50 rounded-sm px-2.5 py-1.5 text-xs outline-none focus:ring-1 focus:ring-peak-sunrise font-mono"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSavingItinerary}
                      className="w-full bg-primary-brand hover:opacity-95 text-white py-2 px-4 rounded-sm text-xs font-bold cursor-pointer transition-all flex items-center justify-center gap-1.5"
                    >
                      {isSavingItinerary ? (
                        <div className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <PlusCircle className="w-3.5 h-3.5" />
                          <span>Save to PostgreSQL Database</span>
                        </>
                      )}
                    </button>
                  </form>

                  {/* List Saved Itineraries */}
                  <div className="space-y-4 pt-4">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-primary-brand">
                      Saved Travel Drafts (Preserved in Cloud SQL)
                    </h4>

                    {itineraries.length === 0 ? (
                      <div className="text-center p-6 border rounded-sm bg-stone-50/40">
                        <p className="text-[11px] text-on-surface-variant italic">
                          No saved itineraries found in Cloud SQL PG database. Create your first outline above!
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3" id="saved-itinerary-list">
                        {itineraries.map((itin) => (
                          <div 
                            key={itin.id} 
                            className="p-4 bg-stone-50 rounded-sm border border-outline-variant/30 font-sans relative hover:border-peak-sunrise/30 transition-all shadow-sm flex flex-col md:flex-row md:items-start justify-between gap-4"
                          >
                            <div className="space-y-1.5 max-w-[85%]">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-serif font-bold text-sm text-primary-brand">
                                  {itin.title}
                                </span>
                                <span className="text-[9px] bg-secondary-brand/10 border border-secondary-brand/20 text-secondary-brand font-bold py-0.5 px-2 rounded-sm uppercase tracking-wider">
                                  {itin.duration}
                                </span>
                                <span className="text-[9px] bg-stone-100 border border-stone-200 text-stone-600 font-bold py-0.5 px-2 rounded-sm uppercase tracking-wider">
                                  {itin.destination}
                                </span>
                              </div>
                              <p className="text-[11px] text-stone-800 whitespace-pre-line bg-white/75 p-2 rounded-sm border border-stone-100 font-mono leading-relaxed">
                                {itin.details}
                              </p>
                            </div>

                            <div className="flex md:flex-col gap-2 justify-end self-end md:self-start">
                              <button
                                onClick={() => handleEmailItinerary(itin)}
                                className="bg-secondary-brand text-white py-1.5 px-3 rounded-sm text-[10px] font-bold hover:opacity-90 flex items-center justify-center gap-1.5 cursor-pointer"
                                title="Draft as Email via Gmail"
                              >
                                <Mail className="w-3 h-3" />
                                <span>Email Draft</span>
                              </button>
                              <button
                                onClick={() => handleDeleteItinerary(itin.id)}
                                className="bg-white hover:bg-red-50 border border-red-100 text-red-500 hover:text-red-600 p-1.5 rounded-sm text-xs cursor-pointer flex items-center justify-center"
                                title="Delete from SQL Cloud"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                </div>
              )}

            </div>

          </div>

        </div>
      )}
      
    </section>
  );
}
