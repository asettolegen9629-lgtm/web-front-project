import { useState } from "react";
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
];

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [currentView, setCurrentView] = useState<"home" | "user" | "admin" | "tour-details">("home");
  const [selectedTourId, setSelectedTourId] = useState<number>(1);
  const [comparisonTours, setComparisonTours] = useState<any[]>([]);
  const [filteredTours, setFilteredTours] = useState(tours);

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

  const handleFilterChange = (filters: any) => {
    // Simple filter logic
    let filtered = tours;
    if (filters.search) {
      filtered = filtered.filter(tour =>
        tour.title.toLowerCase().includes(filters.search.toLowerCase()) ||
        tour.location.toLowerCase().includes(filters.search.toLowerCase())
      );
    }
    setFilteredTours(filtered);
  };

  // Render different views based on state
  if (currentView === "user") {
    return <UserAccount onBack={() => setCurrentView("home")} />;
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
      <div className="fixed bottom-8 right-8 flex flex-col gap-3 z-50">
        <Button
          onClick={() => setCurrentView("user")}
          className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white shadow-lg"
        >
          <User className="w-5 h-5 mr-2" />
          User Account
        </Button>
        <Button
          onClick={() => setCurrentView("admin")}
          className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white shadow-lg"
        >
          <Shield className="w-5 h-5 mr-2" />
          Admin Panel
        </Button>
      </div>
      
      {/* Tours Section */}
      <section id="tours" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl mb-4">
              Featured{" "}
              <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                Destinations
              </span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Discover our handpicked selection of incredible destinations and experiences
            </p>
          </motion.div>

          {/* Search and Filters */}
          <SearchFilters onFilterChange={handleFilterChange} />

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTours.map((tour, index) => (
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
        </div>
      </section>

      <InteractiveMap onLocationClick={handleViewTourDetails} />
      <PriceCalculator />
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