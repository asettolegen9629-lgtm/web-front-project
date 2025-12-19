import React, { useState, useCallback, useEffect } from "react";
import { Hero } from "./components/Hero";
import { TourCard } from "./components/TourCard";
import { Features } from "./components/Features";
import { Testimonials } from "./components/Testimonials";
import { Newsletter } from "./components/Newsletter";
import { Footer } from "./components/Footer";
import { BookingDialog } from "./components/BookingDialog";
import { UserAccount } from "./components/UserAccount";
import { AdminPanel } from "./components/AdminPanel";
import { TourDetails } from "./components/TourDetails";
import { SearchFilters } from "./components/SearchFilters";
import { TourComparison } from "./components/TourComparison";
import { LiveChat } from "./components/LiveChat";
import { InteractiveMap } from "./components/InteractiveMap";
import { FAQ } from "./components/FAQ";
import { PriceCalculator } from "./components/PriceCalculator";
import { motion } from "motion/react";
import { Button } from "./components/ui/button";
import { User, Shield } from "lucide-react";

const tours = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1714412192114-61dca8f15f68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGJlYWNoJTIwcGFyYWRpc2V8ZW58MXx8fHwxNzY1OTc4Nzc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Bali Paradise",
    location: "Bali, Indonesia",
    duration: "7 Days",
    groupSize: "Up to 12",
    price: "1,299",
    rating: 4.9,
    reviews: 245,
    badge: "Popular",
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1631684181713-e697596d2165?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZSUyMGFkdmVudHVyZXxlbnwxfHx8fDE3NjU5OTUwMDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Swiss Alps Adventure",
    location: "Switzerland",
    duration: "10 Days",
    groupSize: "Up to 8",
    price: "2,499",
    rating: 5.0,
    reviews: 189,
    badge: "New",
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1725806760874-96040618865c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldXJvcGVhbiUyMGNpdHklMjBhcmNoaXRlY3R1cmV8ZW58MXx8fHwxNzY2MDAzOTM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Rome Historic Tour",
    location: "Rome, Italy",
    duration: "5 Days",
    groupSize: "Up to 15",
    price: "899",
    rating: 4.8,
    reviews: 312,
  },
  {
    id: 4,
    image: "https://images.unsplash.com/photo-1729359035276-189519a4b072?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZhcmklMjB3aWxkbGlmZSUyMGFmcmljYXxlbnwxfHx8fDE3NjYwNTQzMDB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "African Safari",
    location: "Kenya & Tanzania",
    duration: "12 Days",
    groupSize: "Up to 10",
    price: "3,199",
    rating: 5.0,
    reviews: 167,
    badge: "Premium",
  },
  {
    id: 5,
    image: "https://images.unsplash.com/photo-1585797972613-45e1ece55d98?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2lhbiUyMHRlbXBsZSUyMGN1bHR1cmV8ZW58MXx8fHwxNzY2MDMxNzA3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Kyoto Cultural Experience",
    location: "Kyoto, Japan",
    duration: "8 Days",
    groupSize: "Up to 12",
    price: "1,799",
    rating: 4.9,
    reviews: 203,
  },
  {
    id: 6,
    image: "https://images.unsplash.com/photo-1553053473-2e0089556b33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZHZlbnR1cmUlMjB0cmF2ZWwlMjBiYWNrcGFja3xlbnwxfHx8fDE3NjU5NjkwNTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Patagonia Expedition",
    location: "Argentina & Chile",
    duration: "14 Days",
    groupSize: "Up to 8",
    price: "2,899",
    rating: 5.0,
    reviews: 142,
    badge: "Adventure",
  },
  {
    id: 7,
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    title: "Maldives Paradise",
    location: "Maldives",
    duration: "6 Days",
    groupSize: "Up to 10",
    price: "2,199",
    rating: 4.9,
    reviews: 278,
    badge: "Luxury",
  },
  {
    id: 8,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    title: "Iceland Northern Lights",
    location: "Iceland",
    duration: "8 Days",
    groupSize: "Up to 12",
    price: "2,599",
    rating: 5.0,
    reviews: 195,
    badge: "Premium",
  },
  {
    id: 9,
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    title: "Santorini Sunset",
    location: "Santorini, Greece",
    duration: "5 Days",
    groupSize: "Up to 15",
    price: "1,599",
    rating: 4.8,
    reviews: 324,
    badge: "Popular",
  },
  {
    id: 10,
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    title: "Dubai Luxury Experience",
    location: "Dubai, UAE",
    duration: "7 Days",
    groupSize: "Up to 12",
    price: "2,899",
    rating: 4.9,
    reviews: 267,
    badge: "Luxury",
  },
  {
    id: 11,
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    title: "New Zealand Adventure",
    location: "New Zealand",
    duration: "12 Days",
    groupSize: "Up to 10",
    price: "3,499",
    rating: 5.0,
    reviews: 178,
    badge: "Adventure",
  },
  {
    id: 12,
    image: "https://images.unsplash.com/photo-1509003476997-83e04d6bf6f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    title: "Thailand Tropical Escape",
    location: "Thailand",
    duration: "9 Days",
    groupSize: "Up to 14",
    price: "1,499",
    rating: 4.8,
    reviews: 356,
    badge: "Popular",
  },
];

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [currentView, setCurrentView] = useState<"home" | "user" | "admin" | "tour-details">("home");
  const [selectedTourId, setSelectedTourId] = useState<number>(1);
  const [comparisonTours, setComparisonTours] = useState<any[]>([]);
  const [filteredTours, setFilteredTours] = useState(tours);
  const [currentPage, setCurrentPage] = useState(1);
  const toursPerPage = 6;

  const handleViewTourDetails = (tourId: number) => {
    setSelectedTourId(tourId);
    setCurrentView("tour-details");
  };

  const handleAddToComparison = (tour: any) => {
    if (comparisonTours.find(t => t.id === tour.id)) {
      setComparisonTours(comparisonTours.filter(t => t.id !== tour.id));
    } else if (comparisonTours.length < 3) {
      setComparisonTours([...comparisonTours, tour]);
    }
  };

  const handleRemoveFromComparison = (id: number) => {
    setComparisonTours(comparisonTours.filter(t => t.id !== id));
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [filteredTours.length]);

  useEffect(() => {
    const toursSection = document.getElementById("tours");
    if (toursSection) {
      toursSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [currentPage]);

  const handleFilterChange = useCallback((filters: any) => {
    let filtered = tours;
    
    if (filters.search) {
      filtered = filtered.filter(tour =>
        tour.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        tour.location.toLowerCase().includes(filters.search.toLowerCase())
      );
    }
    
    if (filters.priceRange && (filters.priceRange[0] !== 0 || filters.priceRange[1] !== 5000)) {
      filtered = filtered.filter(tour => {
        const price = parseInt(tour.price.replace(/,/g, ''));
        return price >= filters.priceRange[0] && price <= filters.priceRange[1];
      });
    }
    
    if (filters.duration && filters.duration.length > 0) {
      filtered = filtered.filter(tour => {
        const days = parseInt(tour.duration.split(' ')[0]);
        return filters.duration.some((dur: string) => {
          if (dur === "3-5 days") return days >= 3 && days <= 5;
          if (dur === "5-7 days") return days >= 5 && days <= 7;
          if (dur === "7-10 days") return days >= 7 && days <= 10;
          if (dur === "10+ days") return days >= 10;
          return false;
        });
      });
    }
    
    if (filters.destination && filters.destination.length > 0) {
      const destinationMap: Record<string, string[]> = {
        "Asia": ["Bali", "Indonesia", "Japan", "Kyoto"],
        "Europe": ["Switzerland", "Rome", "Italy"],
        "Africa": ["Kenya", "Tanzania"],
        "America": ["Argentina", "Chile", "Patagonia"],
        "Oceania": ["Bali", "Indonesia"],
      };
      
      filtered = filtered.filter(tour => {
        return filters.destination.some((dest: string) => {
          const locations = destinationMap[dest] || [];
          return locations.some(loc => tour.location.includes(loc));
        });
      });
    }
    
    setFilteredTours(filtered);
  }, []);
  if (currentView === "user") {
    return <UserAccount onBack={() => setCurrentView("home")} onViewTourDetails={handleViewTourDetails} />;
  }

  if (currentView === "admin") {
    return <AdminPanel onBack={() => setCurrentView("home")} />;
  }

  if (currentView === "tour-details") {
    return (
      <TourDetails
        tourId={selectedTourId}
        onBack={() => setCurrentView("home")}
        onBook={() => {
          setCurrentView("home");
          setBookingOpen(true);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Hero onBookNow={() => setBookingOpen(true)} />
      
      {/* Demo Access Buttons - Floating */}
      <div className="fixed bottom-4 sm:bottom-8 right-4 sm:right-8 flex flex-col gap-2 sm:gap-3 z-50">
        <Button
          onClick={() => setCurrentView("user")}
          className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white shadow-lg text-xs sm:text-sm px-3 sm:px-4 py-2 sm:py-2.5"
        >
          <User className="w-4 h-4 sm:w-5 sm:h-5 sm:mr-2" />
          <span className="hidden sm:inline">User Account</span>
          <span className="sm:hidden">User</span>
        </Button>
        <Button
          onClick={() => setCurrentView("admin")}
          className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white shadow-lg text-xs sm:text-sm px-3 sm:px-4 py-2 sm:py-2.5"
        >
          <Shield className="w-4 h-4 sm:w-5 sm:h-5 sm:mr-2" />
          <span className="hidden sm:inline">Admin Panel</span>
          <span className="sm:hidden">Admin</span>
        </Button>
      </div>
      
      {/* Tours Section */}
      <section id="tours" className="py-12 sm:py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8 sm:mb-12 md:mb-16"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4">
              Featured{" "}
              <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                Destinations
              </span>
            </h2>
            <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto px-4">
              Discover our handpicked selection of incredible destinations and experiences
            </p>
          </motion.div>

          <SearchFilters onFilterChange={handleFilterChange} />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {filteredTours
              .slice((currentPage - 1) * toursPerPage, currentPage * toursPerPage)
              .map((tour, index) => (
                <motion.div
                  key={tour.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <TourCard
                    {...tour}
                    onBook={() => setBookingOpen(true)}
                    onViewDetails={() => handleViewTourDetails(tour.id)}
                    onCompare={handleAddToComparison}
                  />
                </motion.div>
              ))}
          </div>
          {filteredTours.length > toursPerPage && (
            <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-2 mt-8 sm:mt-12">
              <Button
                variant="outline"
                onClick={() => {
                  setCurrentPage(prev => Math.max(1, prev - 1));
                }}
                disabled={currentPage === 1}
                className="px-4 py-2 text-sm sm:text-base"
              >
                ← Previous
              </Button>
              <div className="flex gap-1 sm:gap-2">
                {Array.from({ length: Math.ceil(filteredTours.length / toursPerPage) }, (_, i) => i + 1).map((page) => (
                  <Button
                    key={page}
                    variant={currentPage === page ? "default" : "outline"}
                    onClick={() => {
                      setCurrentPage(page);
                    }}
                    className="w-10 h-10 text-sm sm:text-base"
                  >
                    {page}
                  </Button>
                ))}
              </div>
              <Button
                variant="outline"
                onClick={() => {
                  setCurrentPage(prev => Math.min(Math.ceil(filteredTours.length / toursPerPage), prev + 1));
                }}
                disabled={currentPage === Math.ceil(filteredTours.length / toursPerPage)}
                className="px-4 py-2 text-sm sm:text-base"
              >
                Next →
              </Button>
            </div>
          )}
        </div>
      </section>

      <InteractiveMap onLocationClick={handleViewTourDetails} />
      <PriceCalculator onBook={() => setBookingOpen(true)} />
      <Features />
      <Testimonials />
      <FAQ />
      <Newsletter />
      <Footer />

      <BookingDialog open={bookingOpen} onOpenChange={setBookingOpen} />
      
      {/* Tour Comparison */}
      {comparisonTours.length > 0 && (
        <TourComparison
          tours={comparisonTours}
          onRemove={handleRemoveFromComparison}
          onClose={() => setComparisonTours([])}
          onBook={() => setBookingOpen(true)}
        />
      )}

      {/* Live Chat */}
      <LiveChat />
    </div>
  );
}