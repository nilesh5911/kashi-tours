import React, { useState, useEffect, lazy, Suspense } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, MessageCircle } from "lucide-react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FleetTab from "./components/FleetTab";
import SeoHead from "./components/SeoHead";
import NotFound from "./components/NotFound";

// Code-split non-critical tabs and modals to eliminate render-blocking JS
const BookingModal = lazy(() => import("./components/BookingModal"));
const CostEstimator = lazy(() => import("./components/CostEstimator"));
const ToursTab = lazy(() => import("./components/ToursTab"));
const ComparisonTab = lazy(() => import("./components/ComparisonTab"));
const ContactTab = lazy(() => import("./components/ContactTab"));
const VedicPujaSection = lazy(() => import("./components/VedicPujaSection"));

const TAB_TO_PATH: Record<string, string> = {
  home: "/",
  tours: "/varanasi-tour-packages",
  comparison: "/varanasi-taxi-service",
  puja: "/vedic-puja-seva",
  "cost-estimator": "/cost-estimator",
  contact: "/contact",
};

const PATH_TO_TAB: Record<string, string> = {
  "/": "home",
  "/varanasi-tour-packages": "tours",
  "/varanasi-taxi-service": "comparison",
  "/vedic-puja-seva": "puja",
  "/cost-estimator": "cost-estimator",
  "/contact": "contact",
};

const ROUTE_SEO: Record<string, { title: string; description: string; includeSchema?: boolean; noindex?: boolean }> = {
  home: {
    title: "KASI TOURS | Varanasi Taxi Service & Tour Packages",
    description: "Book chauffeur-driven Varanasi taxi service, Kashi temple tour packages, and verified Vedic Puja Seva. Reserve your ride online with KASI TOURS today.",
    includeSchema: true,
  },
  tours: {
    title: "Varanasi Tour Packages & Kashi Temple Tour | KASI TOURS",
    description: "Explore curated Varanasi tour packages, Kashi temple tour circuits, Ayodhya & Prayagraj trips, and Ganga Aarti seating. Plan your spiritual journey now.",
    includeSchema: true,
  },
  comparison: {
    title: "Varanasi Taxi Service Fleet & Luxury Classes | KASI TOURS",
    description: "Compare Executive Sedan, Innova Crysta SUV, and Tempo Traveller for your Varanasi taxi service. Transparent per-km and 120 km packages. Book now.",
  },
  puja: {
    title: "Puja Booking in Varanasi | Verified Pandit Seva | KASI TOURS",
    description: "Book verified Pandits for puja booking in Varanasi including Rudrabhishek, Ganga Aarti Sankalp, and Pind Daan with VedicSeva. Reserve your ritual today.",
  },
  "cost-estimator": {
    title: "Varanasi Taxi Fare Calculator | Trip Cost Estimator | KASI TOURS",
    description: "Calculate your exact Varanasi taxi service fare by distance, vehicle class, and 120 km package. Get instant transparent pricing and book your ride.",
  },
  contact: {
    title: "Contact KASI TOURS | 24/7 Varanasi Travel Concierge",
    description: "Contact KASI TOURS in Chetganj, Varanasi for custom Kashi temple tour packages, airport transfers, and 24/7 WhatsApp booking support. Reach out now.",
  },
  "404": {
    title: "Page Not Found | KASI TOURS",
    description: "The requested page could not be found on KASI TOURS. Return home to book Varanasi taxi service, Kashi temple tours, and Vedic Puja Seva.",
    noindex: true,
  },
};

function normalizePath(pathname: string): string {
  if (!pathname || pathname === "/") return "/";
  return pathname.replace(/\/+$/, "") || "/";
}

const TabFallback = () => (
  <div className="min-h-[45vh] flex items-center justify-center" aria-busy="true" aria-label="Loading section">
    <div className="w-8 h-8 rounded-full border-2 border-[#c5a880]/30 border-t-[#c5a880] animate-spin" />
  </div>
);

interface AppProps {
  initialPath?: string;
}

export default function App({ initialPath }: AppProps) {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(initialPath ?? (typeof window !== "undefined" ? window.location.pathname : "/")),
  );
  const currentTab = PATH_TO_TAB[currentPath] ?? "404";
  const isCostEstimator = currentTab === "cost-estimator";

  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [selectedCarId, setSelectedCarId] = useState<string>("innova");
  const [initialPickup, setInitialPickup] = useState<string>("");
  const [initialDrop, setInitialDrop] = useState<string>("");

  const navigateToTab = (tabId: string) => {
    const targetPath = TAB_TO_PATH[tabId] ?? "/";
    if (typeof window !== "undefined") {
      window.history.pushState({}, "", targetPath);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    setCurrentPath(targetPath);
  };

  useEffect(() => {
    if (typeof window === "undefined") return;
    const handlePopState = () => setCurrentPath(normalizePath(window.location.pathname));
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const returnHome = () => navigateToTab("home");

  const handleBookCar = (carId: string) => {
    setSelectedCarId(carId);
    setInitialPickup("");
    setInitialDrop("");
    setIsBookingOpen(true);
  };

  const handleRouteBooking = (pickup: string, drop: string) => {
    setInitialPickup(pickup);
    setInitialDrop(drop);
    setSelectedCarId("innova");
    setIsBookingOpen(true);
  };

  const seo = ROUTE_SEO[currentTab] ?? ROUTE_SEO["404"];

  const renderActiveTab = () => {
    switch (currentTab) {
      case "home":
        return <FleetTab onBookCar={handleBookCar} />;
      case "tours":
        return (
          <Suspense fallback={<TabFallback />}>
            <ToursTab onPlanTrip={handleRouteBooking} />
          </Suspense>
        );
      case "comparison":
        return (
          <Suspense fallback={<TabFallback />}>
            <ComparisonTab onBookCarClass={handleBookCar} />
          </Suspense>
        );
      case "puja":
        return (
          <Suspense fallback={<TabFallback />}>
            <div className="pt-24 sm:pt-28 pb-12">
              <VedicPujaSection headingAs="h1" />
            </div>
          </Suspense>
        );
      case "contact":
        return (
          <Suspense fallback={<TabFallback />}>
            <ContactTab />
          </Suspense>
        );
      default:
        return <NotFound onReturnHome={returnHome} />;
    }
  };

  if (isCostEstimator) {
    return (
      <div className="min-h-screen bg-[#09090b] text-[#f4eee4] flex flex-col justify-between selection:bg-[#c5a880]/30 selection:text-[#f4eee4] overflow-x-hidden">
        <SeoHead
          title={seo.title}
          description={seo.description}
          path={currentPath}
        />
        <div>
          <header className="border-b border-[#c5a880]/15 px-4 py-3 sm:px-8 bg-[#121215]/95 backdrop-blur-md sticky top-0 z-50">
            <div className="mx-auto flex max-w-5xl items-center justify-between">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  returnHome();
                }}
                aria-label="KASI TOURS Home"
                className="cursor-pointer transition-transform duration-300 hover:opacity-80 hover:scale-105 focus-visible:ring-2 focus-visible:ring-[#c5a880] focus-visible:outline-none rounded-md inline-flex items-center"
              >
                <img
                  src="/images/WhatsApp Image 2026-05-31 at 11.27.48 AM-jukebox-bg-removed.png"
                  alt="KASI TOURS"
                  width={132}
                  height={44}
                  className="h-11 w-auto object-contain"
                />
              </a>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  returnHome();
                }}
                className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#c5a880]/30 px-4 text-xs font-semibold text-[#e5c299] transition hover:bg-[#c5a880]/10 cursor-pointer focus-visible:ring-2 focus-visible:ring-[#c5a880] focus-visible:outline-none"
              >
                <ArrowLeft className="h-4 w-4" /> Back to home
              </a>
            </div>
          </header>
          <main>
            <div className="mx-auto max-w-4xl px-4 pt-7 text-center sm:px-6 sm:pt-10">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-[#e5c299]">KASI TOURS · Transparent fares</p>
              <h1 className="mt-2 font-display text-3xl font-semibold text-[#f4eee4] sm:text-4xl">Calculate Your Trip Cost</h1>
              <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-[#c7c1b8]">Choose a vehicle and pricing option, enter your distance and passenger count, and see your fare update instantly.</p>
            </div>
            <Suspense fallback={<TabFallback />}>
              <CostEstimator />
            </Suspense>
          </main>
        </div>
        <Footer onNavTab={navigateToTab} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4eee4] flex flex-col justify-between selection:bg-[#c5a880]/30 selection:text-[#f4eee4] overflow-x-hidden">
      <SeoHead
        title={seo.title}
        description={seo.description}
        path={currentPath}
        noindex={seo.noindex}
        includeSchema={seo.includeSchema}
      />

      {/* Dynamic Header */}
      <Header
        currentTab={currentTab}
        setTab={navigateToTab}
        onOpenBookingModal={() => handleBookCar("innova")}
      />

      {/* Main Content Router with Layout Animations */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            {renderActiveTab()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Shared Footer block */}
      <Footer onNavTab={navigateToTab} />

      {/* Floating Interactive WhatsApp Call to Action FAB */}
      <a
        href="https://wa.me/918577900710?text=Hello%20Kasi%20Tours!%20I'd%20love%20to%20discuss%20a%20luxury%20spiritual%20journey%20to%20Varanasi."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 min-w-[56px] min-h-[56px] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-transform z-50 flex items-center justify-center cursor-pointer group focus-visible:ring-4 focus-visible:ring-[#25D366]/50 focus-visible:outline-none"
        aria-label="Contact Varanasi Travel Guide via WhatsApp"
      >
        <MessageCircle className="w-6 h-6 fill-current text-white stroke-none" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 text-xs font-sans font-bold uppercase tracking-wider transition-all duration-300">
          WhatsApp Help
        </span>
      </a>

      {/* Interactive Booking Modal - Lazily loaded on demand */}
      {isBookingOpen && (
        <Suspense fallback={null}>
          <BookingModal
            isOpen={isBookingOpen}
            onClose={() => setIsBookingOpen(false)}
            selectedCarId={selectedCarId}
            initialPickup={initialPickup}
            initialDrop={initialDrop}
          />
        </Suspense>
      )}
    </div>
  );
}
