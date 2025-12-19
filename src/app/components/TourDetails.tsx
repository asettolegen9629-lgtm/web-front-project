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
import { useState, useEffect } from "react";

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
  3: {
    title: "Rome Historic Tour",
    location: "Rome, Italy",
    duration: "5 Days / 4 Nights",
    groupSize: "Up to 15",
    price: "899",
    rating: 4.8,
    reviews: 312,
    mainImage: "https://images.unsplash.com/photo-1725806760874-96040618865c?w=1200&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1529260830199-42c24126f198?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1515542622106-78bda8ba0e5b?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1529260830199-42c24126f198?w=400&h=300&fit=crop",
    ],
    description: "Immerse yourself in the eternal city's rich history and culture. Visit iconic landmarks, explore ancient ruins, and savor authentic Italian cuisine in this comprehensive tour of Rome.",
    hotel: {
      name: "Grand Hotel Rome",
      rating: 4,
      type: "4-Star Boutique Hotel",
      amenities: ["Historic Location", "Rooftop Restaurant", "Spa", "Free WiFi", "Concierge", "Airport Shuttle"],
    },
    itinerary: [
      { day: 1, title: "Arrival & Colosseum", activities: "Airport pickup, hotel check-in, Colosseum tour, Roman Forum" },
      { day: 2, title: "Vatican City", activities: "Vatican Museums, Sistine Chapel, St. Peter's Basilica" },
      { day: 3, title: "Historic Center", activities: "Trevi Fountain, Pantheon, Spanish Steps, Piazza Navona" },
      { day: 4, title: "Ancient Rome", activities: "Palatine Hill, Baths of Caracalla, Appian Way, catacombs tour" },
      { day: 5, title: "Departure", activities: "Breakfast, last-minute shopping, airport transfer" },
    ],
    included: [
      "4 nights in 4-star hotel",
      "Daily breakfast",
      "All entrance fees",
      "Professional guide",
      "Airport transfers",
      "Public transport pass",
      "Travel insurance",
    ],
    notIncluded: [
      "International flights",
      "Lunches and dinners",
      "Personal expenses",
      "Tips",
      "Visa fees",
    ],
    highlights: [
      "Skip-the-line Colosseum tour",
      "Vatican Museums and Sistine Chapel",
      "Authentic Italian cooking class",
      "Evening walking tour of historic center",
      "Visit to Trevi Fountain",
      "Roman Forum and Palatine Hill",
    ],
  },
  4: {
    title: "African Safari",
    location: "Kenya & Tanzania",
    duration: "12 Days / 11 Nights",
    groupSize: "Up to 10",
    price: "3,199",
    rating: 5.0,
    reviews: 167,
    mainImage: "https://images.unsplash.com/photo-1729359035276-189519a4b072?w=1200&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400&h=300&fit=crop",
    ],
    description: "Experience the ultimate African safari adventure. Witness the Great Migration, spot the Big Five, and stay in luxury lodges while exploring the vast savannas of Kenya and Tanzania.",
    hotel: {
      name: "Safari Luxury Lodge",
      rating: 5,
      type: "5-Star Safari Lodge",
      amenities: ["Game Viewing Deck", "Swimming Pool", "Spa", "Fine Dining", "Guided Safaris", "Wildlife Library"],
    },
    itinerary: [
      { day: 1, title: "Arrival in Nairobi", activities: "Airport pickup, hotel check-in, city tour" },
      { day: 2, title: "Nairobi to Maasai Mara", activities: "Transfer to Maasai Mara, afternoon game drive" },
      { day: 3, title: "Maasai Mara Full Day", activities: "Early morning game drive, Big Five spotting, Maasai village visit" },
      { day: 4, title: "Maasai Mara to Serengeti", activities: "Cross border to Tanzania, Serengeti game drive" },
      { day: 5, title: "Serengeti Safari", activities: "Full day game drive, witness Great Migration" },
      { day: 6, title: "Serengeti to Ngorongoro", activities: "Morning game drive, transfer to Ngorongoro Crater" },
      { day: 7, title: "Ngorongoro Crater", activities: "Descend into crater, full day wildlife viewing" },
      { day: 8, title: "Lake Manyara", activities: "Game drive in Lake Manyara National Park" },
      { day: 9, title: "Tarangire National Park", activities: "Elephant viewing, baobab trees, game drive" },
      { day: 10, title: "Arusha", activities: "Transfer to Arusha, cultural tour, local market" },
      { day: 11, title: "Relaxation Day", activities: "Spa treatment, optional activities, farewell dinner" },
      { day: 12, title: "Departure", activities: "Breakfast, airport transfer" },
    ],
    included: [
      "11 nights in luxury safari lodges",
      "All meals (breakfast, lunch, dinner)",
      "All game drives and park fees",
      "Professional safari guide",
      "Airport transfers",
      "All transportation",
      "Travel insurance",
    ],
    notIncluded: [
      "International flights",
      "Visa fees",
      "Personal expenses",
      "Tips and gratuities",
      "Optional activities",
    ],
    highlights: [
      "Witness the Great Migration",
      "Spot the Big Five (lion, leopard, elephant, buffalo, rhino)",
      "Maasai cultural experience",
      "Ngorongoro Crater descent",
      "Hot air balloon safari (optional)",
      "Luxury safari lodge accommodation",
    ],
  },
  5: {
    title: "Kyoto Cultural Experience",
    location: "Kyoto, Japan",
    duration: "8 Days / 7 Nights",
    groupSize: "Up to 12",
    price: "1,799",
    rating: 4.9,
    reviews: 203,
    mainImage: "https://images.unsplash.com/photo-1585797972613-45e1ece55d98?w=1200&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1494500764479-0c8f2919a3d8?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1494500764479-0c8f2919a3d8?w=400&h=300&fit=crop",
    ],
    description: "Discover the ancient capital of Japan. Experience traditional tea ceremonies, visit historic temples, explore beautiful gardens, and immerse yourself in authentic Japanese culture.",
    hotel: {
      name: "Traditional Ryokan Kyoto",
      rating: 4,
      type: "Traditional Japanese Inn",
      amenities: ["Tatami Rooms", "Onsen (Hot Spring)", "Kaiseki Dining", "Garden Views", "Cultural Activities", "Free WiFi"],
    },
    itinerary: [
      { day: 1, title: "Arrival in Kyoto", activities: "Airport pickup, hotel check-in, Gion district walk" },
      { day: 2, title: "Temples & Shrines", activities: "Fushimi Inari Shrine, Kiyomizu-dera Temple, traditional lunch" },
      { day: 3, title: "Cultural Experience", activities: "Tea ceremony, kimono rental, bamboo grove walk" },
      { day: 4, title: "Nara Day Trip", activities: "Todai-ji Temple, Nara Park with deer, traditional crafts" },
      { day: 5, title: "Arashiyama", activities: "Bamboo forest, monkey park, river cruise, traditional dinner" },
      { day: 6, title: "Cooking Class", activities: "Japanese cooking class, market visit, sake tasting" },
      { day: 7, title: "Free Day", activities: "Optional activities, shopping, onsen experience" },
      { day: 8, title: "Departure", activities: "Breakfast, airport transfer" },
    ],
    included: [
      "7 nights in traditional ryokan",
      "Daily breakfast and 4 dinners",
      "All temple and shrine entrance fees",
      "Professional guide",
      "Airport transfers",
      "JR Pass for local travel",
      "Travel insurance",
    ],
    notIncluded: [
      "International flights",
      "Lunches",
      "Personal expenses",
      "Tips",
      "Visa fees",
    ],
    highlights: [
      "Traditional tea ceremony experience",
      "Visit Fushimi Inari Shrine with thousands of torii gates",
      "Stay in authentic ryokan with onsen",
      "Bamboo grove walk in Arashiyama",
      "Japanese cooking class",
      "Nara Park with friendly deer",
    ],
  },
  6: {
    title: "Patagonia Expedition",
    location: "Argentina & Chile",
    duration: "14 Days / 13 Nights",
    groupSize: "Up to 8",
    price: "2,899",
    rating: 5.0,
    reviews: 142,
    mainImage: "https://images.unsplash.com/photo-1553053473-2e0089556b33?w=1200&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400&h=300&fit=crop",
    ],
    description: "Embark on an epic adventure through the stunning landscapes of Patagonia. Hike glaciers, witness breathtaking fjords, and experience the raw beauty of one of the world's last frontiers.",
    hotel: {
      name: "Patagonia Mountain Lodge",
      rating: 4,
      type: "Adventure Lodge",
      amenities: ["Mountain Views", "Hiking Equipment", "Restaurant", "Spa", "Guided Tours", "Free WiFi"],
    },
    itinerary: [
      { day: 1, title: "Arrival in Buenos Aires", activities: "Airport pickup, city tour, tango show" },
      { day: 2, title: "Flight to El Calafate", activities: "Transfer to Patagonia, hotel check-in" },
      { day: 3, title: "Perito Moreno Glacier", activities: "Full day at glacier, boat tour, hiking" },
      { day: 4, title: "El Chaltén", activities: "Transfer to El Chaltén, Fitz Roy viewpoint hike" },
      { day: 5, title: "Mount Fitz Roy", activities: "Full day hike to Mount Fitz Roy base camp" },
      { day: 6, title: "Torres del Paine", activities: "Cross border to Chile, enter Torres del Paine National Park" },
      { day: 7, title: "Torres del Paine Circuit", activities: "Full day hiking, wildlife spotting" },
      { day: 8, title: "Grey Glacier", activities: "Boat tour to Grey Glacier, ice trekking" },
      { day: 9, title: "Punta Arenas", activities: "Transfer to Punta Arenas, penguin colony visit" },
      { day: 10, title: "Ushuaia", activities: "Flight to Ushuaia, Tierra del Fuego National Park" },
      { day: 11, title: "Beagle Channel", activities: "Boat tour through Beagle Channel, sea lion colonies" },
      { day: 12, title: "Free Day", activities: "Optional activities, shopping, relaxation" },
      { day: 13, title: "Return to Buenos Aires", activities: "Flight back, farewell dinner" },
      { day: 14, title: "Departure", activities: "Breakfast, airport transfer" },
    ],
    included: [
      "13 nights in adventure lodges",
      "All meals during expeditions",
      "All national park fees",
      "Professional mountain guide",
      "Airport transfers",
      "All transportation",
      "Hiking equipment rental",
      "Travel insurance",
    ],
    notIncluded: [
      "International flights",
      "Personal expenses",
      "Tips",
      "Optional activities",
      "Visa fees",
    ],
    highlights: [
      "Witness Perito Moreno Glacier calving",
      "Hike to Mount Fitz Roy base camp",
      "Explore Torres del Paine National Park",
      "Ice trekking on Grey Glacier",
      "Penguin colony visit",
      "Beagle Channel boat tour",
    ],
  },
  7: {
    title: "Maldives Paradise",
    location: "Maldives",
    duration: "6 Days / 5 Nights",
    groupSize: "Up to 10",
    price: "2,199",
    rating: 4.9,
    reviews: 278,
    mainImage: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=400&h=300&fit=crop",
    ],
    description: "Escape to the ultimate tropical paradise in the Maldives. Experience crystal-clear turquoise waters, pristine white sand beaches, world-class diving, and luxurious overwater villas in this idyllic island destination.",
    hotel: {
      name: "Paradise Island Resort & Spa",
      rating: 5,
      type: "5-Star Overwater Resort",
      amenities: ["Overwater Villas", "Private Beach", "Diving Center", "Spa & Wellness", "Fine Dining", "Water Sports"],
    },
    itinerary: [
      { day: 1, title: "Arrival in Male", activities: "Airport pickup, speedboat transfer to resort, welcome drink" },
      { day: 2, title: "Snorkeling & Beach Day", activities: "Coral reef snorkeling, beach relaxation, sunset cruise" },
      { day: 3, title: "Diving Adventure", activities: "Scuba diving with marine life, underwater photography" },
      { day: 4, title: "Island Hopping", activities: "Visit local islands, traditional fishing village, cultural experience" },
      { day: 5, title: "Spa & Relaxation", activities: "Luxury spa treatment, yoga session, romantic dinner" },
      { day: 6, title: "Departure", activities: "Breakfast, speedboat transfer, airport departure" },
    ],
    included: [
      "5 nights in overwater villa",
      "All meals (breakfast, lunch, dinner)",
      "Speedboat transfers",
      "Snorkeling equipment",
      "Spa treatment",
      "Sunset cruise",
      "Travel insurance",
    ],
    notIncluded: [
      "International flights",
      "Diving courses (optional)",
      "Personal expenses",
      "Tips",
      "Visa fees",
    ],
    highlights: [
      "Stay in luxurious overwater villa",
      "World-class diving and snorkeling",
      "Crystal-clear turquoise waters",
      "Pristine white sand beaches",
      "Romantic sunset cruises",
      "Luxury spa treatments",
    ],
  },
  8: {
    title: "Iceland Northern Lights",
    location: "Iceland",
    duration: "8 Days / 7 Nights",
    groupSize: "Up to 12",
    price: "2,599",
    rating: 5.0,
    reviews: 195,
    mainImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1509003476997-83e04d6bf6f7?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1527004013197-933c4bb611b3?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
    ],
    description: "Witness the magical Northern Lights and explore Iceland's dramatic landscapes. From geysers and glaciers to black sand beaches and waterfalls, experience the land of fire and ice.",
    hotel: {
      name: "Aurora Hotel & Spa",
      rating: 4,
      type: "Boutique Hotel",
      amenities: ["Northern Lights Viewing", "Geothermal Pool", "Restaurant", "Spa", "Tour Desk", "Free WiFi"],
    },
    itinerary: [
      { day: 1, title: "Arrival in Reykjavik", activities: "Airport pickup, hotel check-in, city tour" },
      { day: 2, title: "Golden Circle", activities: "Thingvellir National Park, Geysir, Gullfoss Waterfall" },
      { day: 3, title: "South Coast", activities: "Seljalandsfoss, Skógafoss waterfalls, black sand beach" },
      { day: 4, title: "Glacier Adventure", activities: "Glacier hiking, ice cave exploration" },
      { day: 5, title: "Blue Lagoon", activities: "Relaxation at Blue Lagoon, spa treatment" },
      { day: 6, title: "Northern Lights Hunt", activities: "Evening Northern Lights tour, photography" },
      { day: 7, title: "Reykjavik Exploration", activities: "Hallgrímskirkja, Harpa Concert Hall, local cuisine" },
      { day: 8, title: "Departure", activities: "Breakfast, airport transfer" },
    ],
    included: [
      "7 nights in boutique hotel",
      "Daily breakfast",
      "All entrance fees",
      "Professional guide",
      "Northern Lights tour",
      "Airport transfers",
      "Travel insurance",
    ],
    notIncluded: [
      "International flights",
      "Lunches and dinners",
      "Personal expenses",
      "Tips",
      "Optional activities",
    ],
    highlights: [
      "Witness the Northern Lights",
      "Visit the famous Blue Lagoon",
      "Explore Golden Circle route",
      "Glacier hiking adventure",
      "Black sand beaches",
      "Icelandic cuisine experience",
    ],
  },
  9: {
    title: "Santorini Sunset",
    location: "Santorini, Greece",
    duration: "5 Days / 4 Nights",
    groupSize: "Up to 15",
    price: "1,599",
    rating: 4.8,
    reviews: 324,
    mainImage: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1559628376-f3fe5f782a2e?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=400&h=300&fit=crop",
    ],
    description: "Experience the iconic beauty of Santorini with its white-washed buildings, blue domes, and breathtaking sunsets. Explore ancient ruins, taste local wines, and relax on volcanic beaches.",
    hotel: {
      name: "Caldera View Hotel",
      rating: 5,
      type: "Boutique Hotel",
      amenities: ["Caldera Views", "Infinity Pool", "Restaurant", "Spa", "Wine Cellar", "Free WiFi"],
    },
    itinerary: [
      { day: 1, title: "Arrival in Santorini", activities: "Airport pickup, hotel check-in, Oia sunset viewing" },
      { day: 2, title: "Fira & Oia Exploration", activities: "Walking tour of Fira, Oia village, sunset dinner" },
      { day: 3, title: "Wine Tasting & Ancient Akrotiri", activities: "Wine tour, ancient ruins, red beach" },
      { day: 4, title: "Volcano & Hot Springs", activities: "Boat tour to volcano, hot springs, traditional village" },
      { day: 5, title: "Departure", activities: "Breakfast, last-minute shopping, airport transfer" },
    ],
    included: [
      "4 nights in boutique hotel",
      "Daily breakfast",
      "Wine tasting tour",
      "Volcano boat tour",
      "All entrance fees",
      "Airport transfers",
      "Travel insurance",
    ],
    notIncluded: [
      "International flights",
      "Lunches and dinners",
      "Personal expenses",
      "Tips",
      "Optional activities",
    ],
    highlights: [
      "Iconic Oia sunset views",
      "Wine tasting at local vineyards",
      "Ancient Akrotiri ruins",
      "Volcano and hot springs tour",
      "Red and black sand beaches",
      "Traditional Greek cuisine",
    ],
  },
  10: {
    title: "Dubai Luxury Experience",
    location: "Dubai, UAE",
    duration: "7 Days / 6 Nights",
    groupSize: "Up to 12",
    price: "2,899",
    rating: 4.9,
    reviews: 267,
    mainImage: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1509003476997-83e04d6bf6f7?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1527004013197-933c4bb611b3?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
    ],
    description: "Indulge in the ultimate luxury experience in Dubai. From the world's tallest building to desert safaris, from gold souks to luxury shopping, experience the opulence and modernity of this Middle Eastern gem.",
    hotel: {
      name: "Burj Al Arab Hotel",
      rating: 5,
      type: "7-Star Luxury Hotel",
      amenities: ["Private Beach", "Helipad", "9 Restaurants", "Spa & Wellness", "Butler Service", "Luxury Suites"],
    },
    itinerary: [
      { day: 1, title: "Arrival in Dubai", activities: "Airport pickup, hotel check-in, Dubai Marina cruise" },
      { day: 2, title: "Burj Khalifa & Dubai Mall", activities: "Visit Burj Khalifa observation deck, shopping at Dubai Mall" },
      { day: 3, title: "Desert Safari", activities: "Dune bashing, camel ride, BBQ dinner, belly dancing show" },
      { day: 4, title: "Palm Jumeirah & Atlantis", activities: "Palm Jumeirah tour, Atlantis Aquaventure waterpark" },
      { day: 5, title: "Gold Souk & Spice Market", activities: "Traditional markets, Dubai Museum, Abra ride" },
      { day: 6, title: "Luxury Shopping & Dining", activities: "Dubai Mall, luxury shopping, fine dining experience" },
      { day: 7, title: "Departure", activities: "Breakfast, last-minute shopping, airport transfer" },
    ],
    included: [
      "6 nights in luxury hotel",
      "Daily breakfast",
      "Burj Khalifa tickets",
      "Desert safari with dinner",
      "All transportation",
      "Airport transfers",
      "Travel insurance",
    ],
    notIncluded: [
      "International flights",
      "Lunches and dinners (except specified)",
      "Personal expenses",
      "Tips",
      "Optional activities",
    ],
    highlights: [
      "Visit Burj Khalifa - world's tallest building",
      "Desert safari with BBQ dinner",
      "Luxury shopping at Dubai Mall",
      "Palm Jumeirah and Atlantis",
      "Traditional gold and spice souks",
      "7-star hotel experience",
    ],
  },
  11: {
    title: "New Zealand Adventure",
    location: "New Zealand",
    duration: "12 Days / 11 Nights",
    groupSize: "Up to 10",
    price: "3,499",
    rating: 5.0,
    reviews: 178,
    mainImage: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1200&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1509003476997-83e04d6bf6f7?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1527004013197-933c4bb611b3?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400&h=300&fit=crop",
    ],
    description: "Explore the stunning landscapes of New Zealand from the North to the South Island. Experience adventure activities, breathtaking fjords, pristine lakes, and the unique Maori culture.",
    hotel: {
      name: "Mountain View Lodge",
      rating: 4,
      type: "Adventure Lodge",
      amenities: ["Mountain Views", "Adventure Activities", "Restaurant", "Spa", "Tour Desk", "Free WiFi"],
    },
    itinerary: [
      { day: 1, title: "Arrival in Auckland", activities: "Airport pickup, city tour, Sky Tower visit" },
      { day: 2, title: "Rotorua & Geothermal", activities: "Geothermal parks, Maori cultural experience" },
      { day: 3, title: "Waitomo Caves", activities: "Glowworm caves tour, underground river cruise" },
      { day: 4, title: "Wellington", activities: "Capital city tour, Te Papa Museum" },
      { day: 5, title: "South Island - Queenstown", activities: "Flight to Queenstown, adventure activities" },
      { day: 6, title: "Milford Sound", activities: "Scenic drive, fjord cruise, wildlife spotting" },
      { day: 7, title: "Queenstown Adventure", activities: "Bungee jumping, jet boating, skydiving options" },
      { day: 8, title: "Wanaka & Lake Tekapo", activities: "Lake Wanaka, Mount Cook views, stargazing" },
      { day: 9, title: "Christchurch", activities: "City tour, Botanic Gardens, tram ride" },
      { day: 10, title: "Kaikoura", activities: "Whale watching, dolphin swimming, coastal views" },
      { day: 11, title: "Return to Auckland", activities: "Flight back, farewell dinner" },
      { day: 12, title: "Departure", activities: "Breakfast, airport transfer" },
    ],
    included: [
      "11 nights in quality hotels",
      "Daily breakfast",
      "All entrance fees",
      "Milford Sound cruise",
      "Professional guide",
      "All transportation",
      "Travel insurance",
    ],
    notIncluded: [
      "International flights",
      "Lunches and dinners",
      "Adventure activities (optional)",
      "Personal expenses",
      "Tips",
    ],
    highlights: [
      "Milford Sound fjord cruise",
      "Waitomo glowworm caves",
      "Maori cultural experience",
      "Queenstown adventure activities",
      "Stargazing at Lake Tekapo",
      "Whale watching in Kaikoura",
    ],
  },
  12: {
    title: "Thailand Tropical Escape",
    location: "Thailand",
    duration: "9 Days / 8 Nights",
    groupSize: "Up to 14",
    price: "1,499",
    rating: 4.8,
    reviews: 356,
    mainImage: "https://images.unsplash.com/photo-1509003476997-83e04d6bf6f7?w=1200&h=600&fit=crop",
    gallery: [
      "https://images.unsplash.com/photo-1527004013197-933c4bb611b3?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1509003476997-83e04d6bf6f7?w=400&h=300&fit=crop",
    ],
    description: "Discover the vibrant culture, stunning beaches, and delicious cuisine of Thailand. From bustling Bangkok to tropical islands, experience the perfect blend of adventure and relaxation.",
    hotel: {
      name: "Tropical Beach Resort",
      rating: 4,
      type: "Beach Resort",
      amenities: ["Beachfront", "Swimming Pool", "Spa", "Restaurant", "Water Sports", "Free WiFi"],
    },
    itinerary: [
      { day: 1, title: "Arrival in Bangkok", activities: "Airport pickup, hotel check-in, Grand Palace tour" },
      { day: 2, title: "Bangkok Exploration", activities: "Wat Pho, Wat Arun, floating market, street food tour" },
      { day: 3, title: "Flight to Phuket", activities: "Transfer to Phuket, beach time, sunset viewing" },
      { day: 4, title: "Phi Phi Islands", activities: "Boat tour to Phi Phi Islands, snorkeling, beach hopping" },
      { day: 5, title: "Phuket Activities", activities: "Elephant sanctuary visit, Big Buddha, local markets" },
      { day: 6, title: "Krabi & Railay Beach", activities: "Transfer to Krabi, Railay Beach, rock climbing" },
      { day: 7, title: "Island Hopping", activities: "Four Islands tour, snorkeling, kayaking" },
      { day: 8, title: "Relaxation Day", activities: "Beach time, spa treatment, Thai massage" },
      { day: 9, title: "Departure", activities: "Breakfast, airport transfer" },
    ],
    included: [
      "8 nights in beach resorts",
      "Daily breakfast",
      "All entrance fees",
      "Phi Phi Islands tour",
      "Four Islands tour",
      "All transportation",
      "Travel insurance",
    ],
    notIncluded: [
      "International flights",
      "Lunches and dinners",
      "Personal expenses",
      "Tips",
      "Optional activities",
    ],
    highlights: [
      "Visit Grand Palace and temples",
      "Phi Phi Islands boat tour",
      "Elephant sanctuary experience",
      "Railay Beach and rock climbing",
      "Thai street food tour",
      "Traditional Thai massage",
    ],
  },
};

export function TourDetails({ tourId, onBack, onBook }: TourDetailsProps) {
  const tour = tourData[tourId] || tourData[1];
  const [selectedImage, setSelectedImage] = useState(tour.mainImage);
  
  const [likedTours, setLikedTours] = useState<number[]>(() => {
    const saved = localStorage.getItem("likedTours");
    return saved ? JSON.parse(saved) : [];
  });
  
  const isLiked = likedTours.includes(tourId);
  
  useEffect(() => {
    localStorage.setItem("likedTours", JSON.stringify(likedTours));
  }, [likedTours]);
  
  const handleToggleLike = () => {
    setLikedTours((prev) => {
      const newLikedTours = prev.includes(tourId)
        ? prev.filter((id) => id !== tourId)
        : [...prev, tourId];
      
      const wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
      const tourWishlistItem = {
        id: tourId,
        title: tour.title,
        location: tour.location,
        price: `$${tour.price}`,
        image: tour.mainImage,
      };
      
      if (prev.includes(tourId)) {
        const updatedWishlist = wishlist.filter((item: any) => item.id !== tourId);
        localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
        window.dispatchEvent(new CustomEvent("wishlistUpdated"));
      } else {
        const exists = wishlist.some((item: any) => item.id === tourId);
        if (!exists) {
          localStorage.setItem("wishlist", JSON.stringify([...wishlist, tourWishlistItem]));
          window.dispatchEvent(new CustomEvent("wishlistUpdated"));
        }
      }
      
      return newLikedTours;
    });
  };
  
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: tour.title,
        text: `Check out this amazing tour: ${tour.title}`,
        url: window.location.href,
      }).catch(() => {
        navigator.clipboard.writeText(window.location.href);
        alert("Link copied to clipboard!");
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-[40vh] sm:h-[50vh] md:h-[60vh] overflow-hidden">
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
          className="absolute top-3 sm:top-4 md:top-6 left-3 sm:left-4 md:left-6 text-white bg-black/30 hover:bg-black/50 backdrop-blur-sm text-xs sm:text-sm"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 sm:mr-1" />
          <span className="hidden sm:inline">Back</span>
        </Button>

        {/* Action Buttons */}
        <div className="absolute top-3 sm:top-4 md:top-6 right-3 sm:right-4 md:right-6 flex gap-2 sm:gap-3">
          <Button
            size="icon"
            variant="ghost"
            onClick={handleToggleLike}
            className={`text-white bg-black/30 hover:bg-black/50 backdrop-blur-sm transition-all ${
              isLiked ? "bg-red-500/50 hover:bg-red-500/70" : ""
            }`}
          >
            <Heart className={`w-5 h-5 ${isLiked ? "fill-red-500 text-red-500" : ""}`} />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={handleShare}
            className="text-white bg-black/30 hover:bg-black/50 backdrop-blur-sm"
          >
            <Share2 className="w-5 h-5" />
          </Button>
        </div>

        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8 text-white">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="flex items-center gap-2 mb-2 sm:mb-4">
                <MapPin className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-sm sm:text-base md:text-lg">{tour.location}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-2 sm:mb-4">{tour.title}</h1>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 md:gap-6 text-sm sm:text-base">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-yellow-400 text-yellow-400" />
                  <span>{tour.rating} <span className="hidden sm:inline">({tour.reviews} reviews)</span></span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>{tour.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>{tour.groupSize}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Gallery Thumbnails */}
      <div className="bg-black/90 py-3 sm:py-4">
        <div className="max-w-7xl mx-auto px-3 sm:px-4">
          <div className="flex gap-2 sm:gap-3 md:gap-4 overflow-x-auto pb-2">
            <motion.img
              whileHover={{ scale: 1.05 }}
              src={tour.mainImage}
              alt="Main"
              className={`h-16 sm:h-20 w-24 sm:w-32 object-cover rounded-lg cursor-pointer flex-shrink-0 ${selectedImage === tour.mainImage ? 'ring-2 ring-cyan-400' : 'opacity-70 hover:opacity-100'}`}
              onClick={() => setSelectedImage(tour.mainImage)}
            />
            {tour.gallery.map((img: string, idx: number) => (
              <motion.img
                key={idx}
                whileHover={{ scale: 1.05 }}
                src={img}
                alt={`Gallery ${idx + 1}`}
                className={`h-16 sm:h-20 w-24 sm:w-32 object-cover rounded-lg cursor-pointer flex-shrink-0 ${selectedImage === img ? 'ring-2 ring-cyan-400' : 'opacity-70 hover:opacity-100'}`}
                onClick={() => setSelectedImage(img)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 py-6 sm:py-8 md:py-12">
        <div className="grid lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl sm:text-3xl mb-3 sm:mb-4">About the Tour</h2>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed">{tour.description}</p>
            </motion.div>

            {/* Hotel Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Card className="p-4 sm:p-6 bg-gradient-to-br from-blue-50 to-cyan-50">
                <div className="flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center flex-shrink-0">
                    <Hotel className="w-6 h-6 sm:w-8 sm:h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl mb-1">{tour.hotel.name}</h3>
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
                <TabsList className="grid w-full grid-cols-3 text-xs sm:text-sm">
                  <TabsTrigger value="itinerary" className="text-xs sm:text-sm">Itinerary</TabsTrigger>
                  <TabsTrigger value="included" className="text-xs sm:text-sm">Included</TabsTrigger>
                  <TabsTrigger value="highlights" className="text-xs sm:text-sm">Highlights</TabsTrigger>
                </TabsList>

                {/* Itinerary */}
                <TabsContent value="itinerary" className="space-y-4">
                  {tour.itinerary.map((item: any, idx: number) => (
                    <Card key={idx} className="p-4 sm:p-6 hover:shadow-lg transition-shadow">
                      <div className="flex gap-3 sm:gap-4">
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-sm sm:text-base">
                            {item.day}
                          </div>
                        </div>
                        <div className="flex-1">
                          <h4 className="text-lg sm:text-xl mb-1 sm:mb-2">{item.title}</h4>
                          <p className="text-gray-600 text-sm sm:text-base">{item.activities}</p>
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
                        Included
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
                        Not Included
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
                <div className="text-center mb-4 sm:mb-6">
                  <div className="text-gray-600 mb-2 text-sm sm:text-base">From</div>
                  <div className="text-3xl sm:text-4xl md:text-5xl bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-1">
                    ${tour.price}
                  </div>
                  <div className="text-gray-500 text-sm sm:text-base">per person</div>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <Clock className="w-5 h-5 text-cyan-600" />
                    <div>
                      <div className="text-sm text-gray-600">Duration</div>
                      <div className="font-medium">{tour.duration}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <Users className="w-5 h-5 text-cyan-600" />
                    <div>
                      <div className="text-sm text-gray-600">Group Size</div>
                      <div className="font-medium">{tour.groupSize}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                    <Shield className="w-5 h-5 text-cyan-600" />
                    <div>
                      <div className="text-sm text-gray-600">Insurance</div>
                      <div className="font-medium">Included</div>
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={onBook}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white h-12 sm:h-14 text-base sm:text-lg"
                >
                  Book Now
                </Button>

                <div className="mt-4 text-center text-sm text-gray-500">
                  <Shield className="w-4 h-4 inline mr-1" />
                  Free cancellation within 48 hours
                </div>
              </Card>

              {/* Features */}
              <Card className="p-4 sm:p-6 mt-4 sm:mt-6">
                <h3 className="text-base sm:text-lg mb-3 sm:mb-4">Why Choose Us?</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="text-sm">Best price guaranteed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="text-sm">24/7 customer support</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="text-sm">Experienced guides</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="text-sm">Flexible booking</span>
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
