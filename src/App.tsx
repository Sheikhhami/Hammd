import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import DestinationsGrid from "./components/DestinationsGrid";
import PackagesGrid from "./components/PackagesGrid";
import InteractiveMap from "./components/InteractiveMap";
import AboutUs from "./components/AboutUs";
import MyBookings from "./components/MyBookings";
import BookingModal from "./components/BookingModal";
import ToastContainer from "./components/ToastContainer";
import AuthModal from "./components/AuthModal";
import GmailManager from "./components/GmailManager";

import { Booking, Review, Toast } from "./types";
import { destinationsList, packagesList } from "./data";
import { Calendar, Compass, ArrowRight, Flame } from "lucide-react";
import { collection, doc, setDoc, updateDoc, deleteDoc, getDocs, onSnapshot } from "firebase/firestore";
import { db } from "./firebase";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("destinations");
  const [bookingModalOpen, setBookingModalOpen] = useState<boolean>(false);
  const [selectedPackageId, setSelectedPackageId] = useState<string | undefined>(undefined);
  
  // Custom auth states
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [authToken, setAuthToken] = useState<string | null>(localStorage.getItem("naran_trav_token"));
  const [authModalOpen, setAuthModalOpen] = useState<boolean>(false);

  // Validate session on token change or startup
  useEffect(() => {
    const fetchMe = async () => {
      if (!authToken) return;
      try {
        const res = await fetch("/api/auth/me", {
          headers: {
            "Authorization": `Bearer ${authToken}`
          }
        });
        if (res.ok) {
          const data = await res.json();
          if (data.authenticated) {
            setCurrentUser(data.user);
            showToast(`Logged in successfully as ${data.user.name}!`, "success");
          }
        } else {
          localStorage.removeItem("naran_trav_token");
          setAuthToken(null);
          setCurrentUser(null);
        }
      } catch (err) {
        console.error("Session fetch failed:", err);
      }
    };
    fetchMe();
  }, [authToken]);

  const handleAuthSuccess = (token: string, user: any) => {
    localStorage.setItem("naran_trav_token", token);
    setAuthToken(token);
    setCurrentUser(user);
  };

  const handleLogout = () => {
    localStorage.removeItem("naran_trav_token");
    setAuthToken(null);
    setCurrentUser(null);
    showToast("Successfully logged out from Naran Travellers.", "success");
  };

  // Custom toast notification list state
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = (message: string, type: "success" | "error" | "info" = "success") => {
    const id = `toast-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const handleCloseToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Initialize booking state with a luxury sample booking (matching historical/seeded items)
  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: "NT-293817",
      packageId: "luxury-escape-3d",
      packageName: "3-Day Luxury Escape",
      packagePrice: 850,
      travelerName: "Dr. Saman Khan",
      travelerEmail: "samankhan@gmail.com",
      travelerPhone: "+92 370 8739198",
      departureDate: "2026-07-15",
      numberOfTravelers: 2,
      addons: [
        { id: "photography", name: "Premium Drone & DSL Portfolio (+ $120)", price: 120 }
      ],
      totalPrice: 1820,
      status: "Confirmed",
      bookingDate: "June 20, 2026",
      notes: "Request mountain cliffs cottage with clear stargazing overlook windows."
    }
  ]);

  // Initialize reviews state with default values
  const [reviews, setReviews] = useState<Review[]>([
    {
      id: "REV-1001",
      bookingId: "NT-293817",
      packageId: "luxury-escape-3d",
      packageName: "3-Day Luxury Escape",
      travelerName: "Dr. Saman Khan",
      rating: 5,
      comment: "Our guided excursion through Naran and Saif-ul-Malook was absolute perfection! The team's legacy and native storytellers knew exactly where to point out deep history. Unbelievable stargazing over mountain cliffs!",
      reviewDate: "2026-06-21"
    },
    {
      id: "REV-1002",
      bookingId: "NT-000000",
      packageId: "trekker-paradise-7d",
      packageName: "7-Day Trekker's Paradise",
      travelerName: "The Rahman Family",
      rating: 5,
      comment: "Incredible guidance for our family of six through the elevated meadows of Siri Paye and Shogran. Extremely professional drivers on tricky narrow pathways. We felt safe throughout.",
      reviewDate: "2026-05-12"
    }
  ]);

  // Seeding and subscriptions hook
  useEffect(() => {
    // 1. Core database automated seeding function (runs once if cloud tables are empty)
    const seedDatabaseIfEmpty = async () => {
      try {
        const bookingsSnap = await getDocs(collection(db, "bookings"));
        if (bookingsSnap.empty) {
          const defaultBooking: Booking = {
            id: "NT-293817",
            packageId: "luxury-escape-3d",
            packageName: "3-Day Luxury Escape",
            packagePrice: 850,
            travelerName: "Dr. Saman Khan",
            travelerEmail: "samankhan@gmail.com",
            travelerPhone: "+92 370 8739198",
            departureDate: "2026-07-15",
            numberOfTravelers: 2,
            addons: [
              { id: "photography", name: "Premium Drone & DSL Portfolio (+ $120)", price: 120 }
            ],
            totalPrice: 1820,
            status: "Confirmed",
            bookingDate: "June 20, 2026",
            notes: "Request mountain cliffs cottage with clear stargazing overlook windows."
          };
          await setDoc(doc(db, "bookings", defaultBooking.id), defaultBooking);
        }

        const reviewsSnap = await getDocs(collection(db, "reviews"));
        if (reviewsSnap.empty) {
          const defaultReviews: Review[] = [
            {
              id: "REV-1001",
              bookingId: "NT-293817",
              packageId: "luxury-escape-3d",
              packageName: "3-Day Luxury Escape",
              travelerName: "Dr. Saman Khan",
              rating: 5,
              comment: "Our guided excursion through Naran and Saif-ul-Malook was absolute perfection! The team's legacy and native storytellers knew exactly where to point out deep history. Unbelievable stargazing over mountain cliffs!",
              reviewDate: "2026-06-21"
            },
            {
              id: "REV-1002",
              bookingId: "NT-000000",
              packageId: "trekker-paradise-7d",
              packageName: "7-Day Trekker's Paradise",
              travelerName: "The Rahman Family",
              rating: 5,
              comment: "Incredible guidance for our family of six through the elevated meadows of Siri Paye and Shogran. Extremely professional drivers on tricky narrow pathways. We felt safe throughout.",
              reviewDate: "2026-05-12"
            }
          ];
          for (const rev of defaultReviews) {
            await setDoc(doc(db, "reviews", rev.id), rev);
          }
        }
      } catch (err) {
        console.error("Auto seeding of Firestore database collections failed: ", err);
      }
    };

    seedDatabaseIfEmpty();

    // 2. Real-time multi-device cloud synchronizers
    const bookingsRef = collection(db, "bookings");
    const unsubscribeBookings = onSnapshot(bookingsRef, (snapshot) => {
      const docsData: Booking[] = [];
      snapshot.forEach((doc) => {
        docsData.push(doc.data() as Booking);
      });
      // Sort so most recent bookings are listed first based on custom ID or layout
      docsData.sort((a, b) => b.id.localeCompare(a.id));
      setBookings(docsData);
    }, (error) => {
      console.error("Error subscribing to bookings database:", error);
    });

    const reviewsRef = collection(db, "reviews");
    const unsubscribeReviews = onSnapshot(reviewsRef, (snapshot) => {
      const docsData: Review[] = [];
      snapshot.forEach((doc) => {
        docsData.push(doc.data() as Review);
      });
      // Sort reviews newest first
      docsData.sort((a, b) => b.id.localeCompare(a.id));
      setReviews(docsData);
    }, (error) => {
      console.error("Error subscribing to reviews database:", error);
    });

    return () => {
      unsubscribeBookings();
      unsubscribeReviews();
    };
  }, []);

  const handleAddReview = async (newReview: Review) => {
    try {
      const isUpdate = reviews.some(r => r.id === newReview.id || r.bookingId === newReview.bookingId);
      await setDoc(doc(db, "reviews", newReview.id), newReview);
      
      showToast(
        isUpdate 
          ? "Your excursion review has been successfully updated!" 
          : `Thank you! Your official review for "${newReview.packageName}" has been submitted successfully.`,
        "success"
      );
    } catch (err) {
      console.error("Failed to write/update review on cloud:", err);
      showToast("Could not submit review to the database. Please try again.", "error");
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    try {
      await deleteDoc(doc(db, "reviews", reviewId));
      showToast("Ledger entry: Review was successfully removed.", "info");
    } catch (err) {
      console.error("Failed to delete review from cloud ledger:", err);
      showToast("Unable to delete review. Try again.", "error");
    }
  };

  // Open booking modal
  const handleOpenBooking = (packageId?: string) => {
    setSelectedPackageId(packageId);
    setBookingModalOpen(true);
  };

  // Add new booking to cloud database
  const handleSaveNewBooking = async (newBooking: Booking) => {
    try {
      await setDoc(doc(db, "bookings", newBooking.id), newBooking);
      showToast(`Excursion reservation ${newBooking.id} has been successfully completed!`, "success");
    } catch (err) {
      console.error("Failed to save booking to cloud:", err);
      showToast("Booking reservation failed. Please check internet connection.", "error");
    }
  };

  // Delete booking from cloud database
  const handleDeleteBooking = async (bookingId: string) => {
    try {
      await deleteDoc(doc(db, "bookings", bookingId));
      showToast(`Reservation entry ${bookingId} has been successfully deleted from the ledger.`, "success");
    } catch (err) {
      console.error("Failed to delete booking in cloud:", err);
      showToast("Failed to delete tour reservation item.", "error");
    }
  };

  // Switch screen directly
  const handleExploreTours = () => {
    setActiveTab("packages");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col justify-between font-sans text-on-surface bg-bg-light relative overflow-x-hidden">
      
      {/* 1. Header Toolbar */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onBookNow={() => handleOpenBooking()}
        bookingCount={bookings.filter((b) => b.status === "Confirmed").length}
        currentUser={currentUser}
        onOpenAuth={() => setAuthModalOpen(true)}
        onLogout={handleLogout}
      />

      {/* 2. Primary Page Orchestration Content */}
      <main className="flex-grow pt-[72px]" id="site-content-main">
        {activeTab === "destinations" && (
          <div className="animate-fadeIn">
            <DestinationsGrid 
              destinations={destinationsList} 
              onBookNow={(pkgId) => handleOpenBooking(pkgId)} 
            />
          </div>
        )}

        {activeTab === "packages" && (
          <div className="animate-fadeIn">
            <PackagesGrid 
              packages={packagesList} 
              onBookNow={(pkgId) => handleOpenBooking(pkgId)} 
            />
          </div>
        )}

        {activeTab === "map" && (
          <div className="animate-fadeIn py-6 px-4 md:px-0">
            <InteractiveMap 
              onBookNow={(pkgId) => handleOpenBooking(pkgId)} 
            />
          </div>
        )}

        {activeTab === "about" && (
          <div className="animate-fadeIn">
            <AboutUs onExploreTours={handleExploreTours} reviews={reviews} />
          </div>
        )}

        {activeTab === "my-bookings" && (
          <div className="animate-fadeIn">
            <MyBookings
              bookings={bookings}
              onDeleteBooking={handleDeleteBooking}
              onNavigateToPackages={handleExploreTours}
              reviews={reviews}
              onAddReview={handleAddReview}
              onDeleteReview={handleDeleteReview}
              onShowToast={showToast}
            />
          </div>
        )}

        {activeTab === "gmail-manager" && (
          <div className="animate-fadeIn">
            <GmailManager
              authToken={authToken}
              currentUser={currentUser}
              onOpenAuth={() => setAuthModalOpen(true)}
              onShowToast={showToast}
            />
          </div>
        )}

      </main>

      {/* Quick Interactive floating widgets for better UX on Mobile screens */}
      {activeTab !== "my-bookings" && (
        <button
          onClick={() => handleOpenBooking()}
          className="fixed bottom-6 right-6 z-40 bg-secondary-brand hover:opacity-95 text-white w-14 h-14 rounded-full md:hidden flex items-center justify-center cursor-pointer transition-transform duration-300 hover:scale-105 active:scale-95 animate-subtle-pulse"
          aria-label="Book Excursion Now"
          title="Reserve Excursion"
          id="floating-quick-book-now"
        >
          <Calendar className="w-5 h-5 text-white" />
        </button>
      )}

      {/* 3. Global Site Sitemap Footer */}
      <Footer 
        setActiveTab={setActiveTab} 
        onBookNow={() => handleOpenBooking()} 
      />

      {/* 4. Complete Reservation wizard modal slide overlay */}
      {bookingModalOpen && (
        <BookingModal
          packagesList={packagesList}
          selectedPackageId={selectedPackageId}
          onClose={() => setBookingModalOpen(false)}
          onSaveBooking={handleSaveNewBooking}
          onNavigateToBookings={() => setActiveTab("my-bookings")}
          currentUser={currentUser}
        />
      )}

      {/* 5. Complete Account Registration & Sign In overlay panel */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
        showToast={showToast}
      />

      {/* 6. Animated Toast Notification System */}
      <ToastContainer toasts={toasts} onCloseToast={handleCloseToast} />

    </div>
  );
}
