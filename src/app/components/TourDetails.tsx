import { motion } from "motion/react";
import { 
  MapPin, 
  Calendar, 
  Users, 
  Star, 
  Hotel, 
  Utensils, 
  Plane, 
  Camera,
  Check,
  X,
  Clock,
  Shield,
  Award,
  ChevronLeft,
  Heart,
  Share2
} from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { useState } from "react";

interface TourDetailsProps {
  tourId: number;
  onBack: () => void;
  onBook: () => void;
}

const tourData: Record<number, any> = {
  1: {
    title: "Bali Paradise",
    location: "Bali, Indonesia",
    duration: "7 Days / 6 Nights",
    groupSize: "Up to 12",
    price: "1,299",
    rating: 4.9,
    reviews: 245,
    mainImage: "https://images.unsplash.com/photo-1714412192114-61dca8f15f68?w=1200&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1559628376-f3fe5f782a2e?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=400&h=300&fit=crop",
    ],
    description: "Experience the magic of Bali with this comprehensive tour package. Visit stunning temples, pristine beaches, lush rice terraces, and immerse yourself in the rich Balinese culture. This journey combines relaxation, adventure, and cultural exploration.",
    hotel: {
      name: "Grand Bali Resort & Spa",
      rating: 5,
      type: "5-Star Luxury Resort",
      amenities: ["Infinity Pool", "Private Beach", "Spa & Wellness Center", "Fine Dining Restaurant", "Fitness Center", "Free WiFi"],
    },
    itinerary: [
      { day: 1, title: "Arrival in Bali", activities: "Airport pickup, hotel check-in, welcome dinner" },
      { day: 2, title: "Ubud Cultural Tour", activities: "Sacred Monkey Forest, Tegalalang Rice Terraces, Ubud Palace" },
      { day: 3, title: "Temple & Waterfall Day", activities: "Tanah Lot Temple, Tegenungan Waterfall, traditional dance show" },
      { day: 4, title: "Beach Day", activities: "Seminyak Beach, water sports, sunset beach dinner" },
      { day: 5, title: "Adventure Day", activities: "White water rafting, ATV ride through rice paddies" },
      { day: 6, title: "Relaxation & Shopping", activities: "Spa treatment, local market shopping, farewell dinner" },
      { day: 7, title: "Departure", activities: "Breakfast, airport transfer" },
    ],
    included: [
      "6 nights accommodation in 5-star resort",
      "Daily breakfast and 4 dinners",
      "All entrance fees to attractions",
      "Professional English-speaking guide",
      "Airport transfers",
      "All transportation during the tour",
      "Travel insurance",
    ],
    notIncluded: [
      "International flights",
      "Personal expenses",
      "Lunches (except specified)",
      "Tips and gratuities",
      "Visa fees",
    ],
    highlights: [
      "Visit iconic Tanah Lot Temple at sunset",
      "Explore the Sacred Monkey Forest Sanctuary",
      "Experience traditional Balinese dance performance",
      "Enjoy water sports at Seminyak Beach",
      "White water rafting adventure",
      "Luxurious spa treatment included",
    ],
  },
  2: {
    title: "Swiss Alps Adventure",
    location: "Switzerland",
    duration: "10 Days / 9 Nights",
    groupSize: "Up to 8",
    price: "2,499",
    rating: 5.0,
    reviews: 189,
    mainImage: "https://images.unsplash.com/photo-1631684181713-e697596d2165?w=1200&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1509003476997-83e04d6bf6f7?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1527004013197-933c4bb611b3?w=400&h=300&fit=crop",
    ],
    description: "Discover the breathtaking beauty of the Swiss Alps on this premium adventure tour. Experience world-class hiking, scenic train rides, charming alpine villages, and stunning mountain vistas that will leave you speechless.",
    hotel: {
      name: "Alpine Grand Hotel",
      rating: 5,
      type: "Mountain Resort & Spa",
      amenities: ["Mountain View Rooms", "Indoor Pool", "Ski Equipment Rental", "Gourmet Restaurant", "Spa", "Concierge Service"],
    },
    itinerary: [
      { day: 1, title: "Arrival in Zurich", activities: "Airport pickup, transfer to hotel, city orientation" },
      { day: 2, title: "Zurich Exploration", activities: "Old Town tour, Lake Zurich cruise, Swiss chocolate tasting" },
      { day: 3, title: "Lucerne & Mt. Pilatus", activities: "Train to Lucerne, Chapel Bridge, cable car to Mt. Pilatus" },
      { day: 4, title: "Interlaken Adventure", activities: "Scenic train ride, paragliding option, alpine village visit" },
      { day: 5, title: "Jungfraujoch Excursion", activities: "Journey to 'Top of Europe', Ice Palace, alpine views" },
      { day: 6, title: "Grindelwald Hiking", activities: "Guided alpine hiking, mountain photography, local lunch" },
      { day: 7, title: "Zermatt & Matterhorn", activities: "Train to Zermatt, Gornergrat Railway, Matterhorn views" },
      { day: 8, title: "Glacier Paradise", activities: "Cable car to Klein Matterhorn, glacier skiing option" },
      { day: 9, title: "Geneva & Lake Geneva", activities: "Train to Geneva, Jet d'Eau, Old Town, lakeside dinner" },
      { day: 10, title: "Departure", activities: "Breakfast, airport transfer" },
    ],
    included: [
      "9 nights in premium mountain hotels",
      "Daily breakfast and 6 dinners",
      "Swiss Travel Pass (unlimited train travel)",
      "All cable car and mountain railway tickets",
      "Professional mountain guide",
      "Airport transfers",
      "Travel insurance",
    ],
    notIncluded: [
      "International flights",
      "Lunches",
      "Personal expenses",
      "Optional activities (paragliding, skiing)",
      "Tips",
    ],
    highlights: [
      "Ride the famous Glacier Express train",
      "Visit Jungfraujoch - Top of Europe at 3,454m",
      "Experience the iconic Matterhorn mountain",
      "Hike through pristine alpine meadows",
      "Stay in luxury mountain resorts",
      "Swiss chocolate and cheese tasting",
    ],
  },
  // Add more tours as needed
};

export function TourDetails({ tourId, onBack, onBook }: TourDetailsProps) {
  const tour = tourData[tourId] || tourData[1];
  const [selectedImage, setSelectedImage] = useState(tour.mainImage);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-[60vh] overflow-hidden">
        <motion.img
          key={selectedImage}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          src={selectedImage}
          alt={tour.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        
        {/* Back Button */}
        <Button
          onClick={onBack}
          variant="ghost"
          className="absolute top-6 left-6 text-white bg-black/30 hover:bg-black/50 backdrop-blur-sm"
        >
          <ChevronLeft className="w-5 h-5 mr-1" />
          Назад
        </Button>

        {/* Action Buttons */}
        <div className="absolute top-6 right-6 flex gap-3">
          <Button
            size="icon"
            variant="ghost"
            className="text-white bg-black/30 hover:bg-black/50 backdrop-blur-sm"
          >
            <Heart className="w-5 h-5" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            className="text-white bg-black/30 hover:bg-black/50 backdrop-blur-sm"
          >
            <Share2 className="w-5 h-5" />
          </Button>
        </div>

        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex items-center gap-2 mb-4">
                <MapPin className="w-5 h-5" />
                <span className="text-lg">{tour.location}</span>
              </div>
              <h1 className="text-5xl mb-4">{tour.title}</h1>
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="text-lg">{tour.rating} ({tour.reviews} отзывов)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  <span>{tour.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  <span>{tour.groupSize}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Gallery Thumbnails */}
      <div className="bg-black/90 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-4 overflow-x-auto">
            <motion.img
              whileHover={{ scale: 1.05 }}
              src={tour.mainImage}
              alt="Main"
              className={`h-20 w-32 object-cover rounded-lg cursor-pointer ${selectedImage === tour.mainImage ? 'ring-2 ring-cyan-400' : 'opacity-70 hover:opacity-100'}`}
              onClick={() => setSelectedImage(tour.mainImage)}
            />
            {tour.gallery.map((img: string, idx: number) => (
              <motion.img
                key={idx}
                whileHover={{ scale: 1.05 }}
                src={img}
                alt={`Gallery ${idx + 1}`}
                className={`h-20 w-32 object-cover rounded-lg cursor-pointer ${selectedImage === img ? 'ring-2 ring-cyan-400' : 'opacity-70 hover:opacity-100'}`}
                onClick={() => setSelectedImage(img)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl mb-4">О туре</h2>
              <p className="text-gray-600 text-lg leading-relaxed">{tour.description}</p>
            </motion.div>

            {/* Hotel Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                    <Hotel className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl mb-1">{tour.hotel.name}</h3>
                    <div className="flex items-center gap-2 mb-2">
                      {[...Array(tour.hotel.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                      <span className="text-gray-600 ml-1">{tour.hotel.type}</span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {tour.hotel.amenities.map((amenity: string, idx: number) => (
                    <Badge key={idx} variant="secondary" className="bg-white">
                      {amenity}
                    </Badge>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Tabs for detailed info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Tabs defaultValue="itinerary" className="space-y-6">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="itinerary">Маршрут</TabsTrigger>
                  <TabsTrigger value="included">Что включено</TabsTrigger>
                  <TabsTrigger value="highlights">Особенности</TabsTrigger>
                </TabsList>

                {/* Itinerary */}
                <TabsContent value="itinerary" className="space-y-4">
                  {tour.itinerary.map((item: any, idx: number) => (
                    <Card key={idx} className="p-6 hover:shadow-lg transition-shadow">
                      <div className="flex gap-4">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white">
                            {item.day}
                          </div>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-xl mb-2">{item.title}</h4>
                          <p className="text-gray-600">{item.activities}</p>
                        </div>
                      </div>
                    </Card>
                  ))}
                </TabsContent>

                {/* Included/Not Included */}
                <TabsContent value="included">
                  <div className="grid md:grid-cols-2 gap-6">
                    <Card className="p-6">
                      <h3 className="text-xl mb-4 flex items-center gap-2">
                        <Check className="w-6 h-6 text-green-500" />
                        Включено
                      </h3>
                      <ul className="space-y-3">
                        {tour.included.map((item: string, idx: number) => (
                          <li key={idx} className="flex items-start gap-2">
                            <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </Card>
                    <Card className="p-6">
                      <h3 className="text-xl mb-4 flex items-center gap-2">
                        <X className="w-6 h-6 text-red-500" />
                        Не включено
                      </h3>
                      <ul className="space-y-3">
                        {tour.notIncluded.map((item: string, idx: number) => (
                          <li key={idx} className="flex items-start gap-2">
                            <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                            <span className="text-gray-700">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </Card>
                  </div>
                </TabsContent>

                {/* Highlights */}
                <TabsContent value="highlights">
                  <div className="grid md:grid-cols-2 gap-4">
                    {tour.highlights.map((highlight: string, idx: number) => (
                      <Card key={idx} className="p-4 hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-3">
                          <Award className="w-6 h-6 text-cyan-600" />
                          <span className="text-gray-700">{highlight}</span>
                        </div>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </motion.div>
          </div>

          {/* Right Column - Booking Card */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="sticky top-6"
            >
              <Card className="p-6 shadow-xl">
                <div className="text-center mb-6">
                  <div className="text-gray-600 mb-2">От</div>
                  <div className="text-5xl bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-1">
                    ${tour.price}
                  </div>
                  <div className="text-gray-500">на человека</div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <Clock className="w-5 h-5 text-cyan-600" />
                    <div>
                      <div className="text-sm text-gray-600">Продолжительность</div>
                      <div className="font-medium">{tour.duration}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <Users className="w-5 h-5 text-cyan-600" />
                    <div>
                      <div className="text-sm text-gray-600">Размер группы</div>
                      <div className="font-medium">{tour.groupSize}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <Shield className="w-5 h-5 text-cyan-600" />
                    <div>
                      <div className="text-sm text-gray-600">Страховка</div>
                      <div className="font-medium">Включена</div>
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={onBook}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white h-14 text-lg"
                >
                  Забронировать сейчас
                </Button>

                <div className="mt-4 text-center text-sm text-gray-500">
                  <Shield className="w-4 h-4 inline mr-1" />
                  Бесплатная отмена за 48 часов
                </div>
              </Card>

              {/* Features */}
              <Card className="p-6 mt-6">
                <h3 className="text-lg mb-4">Почему выбрать нас?</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="text-sm">Лучшая цена гарантирована</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="text-sm">24/7 поддержка клиентов</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="text-sm">Опытные гиды</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="text-sm">Гибкое бронирование</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
