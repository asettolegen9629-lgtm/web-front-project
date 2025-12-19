import { motion } from "motion/react";
import { X, Check, Star, Calendar, Users, MapPin, DollarSign } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";

interface TourComparisonProps {
  tours: any[];
  onRemove: (id: number) => void;
  onClose: () => void;
  onBook: () => void;
}

export function TourComparison({ tours, onRemove, onClose, onBook }: TourComparisonProps) {
  if (tours.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 50 }}
      className="fixed bottom-0 left-0 right-0 bg-white shadow-2xl border-t-2 border-cyan-500 z-50 max-h-[85vh] sm:max-h-[80vh] overflow-y-auto"
    >
      <div className="max-w-7xl mx-auto p-4 sm:p-6">
        <div className="flex items-center justify-between mb-4 sm:mb-6">
          <h2 className="text-lg sm:text-xl md:text-2xl">Tour Comparison ({tours.length})</h2>
          <Button variant="ghost" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {tours.map((tour) => (
            <Card key={tour.id} className="p-4 sm:p-6 relative">
              <Button
                size="icon"
                variant="ghost"
                className="absolute top-2 right-2"
                onClick={() => onRemove(tour.id)}
              >
                <X className="w-4 h-4" />
              </Button>

              <img
                src={tour.image}
                alt={tour.title}
                className="w-full h-40 object-cover rounded-lg mb-4"
              />

              <h3 className="text-xl mb-2">{tour.title}</h3>
              
              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{tour.location}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span className="text-sm">{tour.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Users className="w-4 h-4" />
                    <span className="text-sm">{tour.groupSize}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm">{tour.rating}</span>
                  <span className="text-sm text-gray-500">({tour.reviews})</span>
                </div>

                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-cyan-600" />
                  <span className="text-2xl bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                    ${tour.price}
                  </span>
                </div>

                {tour.badge && (
                  <Badge className="bg-gradient-to-r from-orange-500 to-pink-500 border-0 text-white">
                    {tour.badge}
                  </Badge>
                )}
              </div>

              <Button 
                onClick={onBook}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
              >
                Book Now
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
