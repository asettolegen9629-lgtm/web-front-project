import { motion } from "motion/react";
import { MapPin, Calendar, Users, Star, ArrowRight, Scale } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface TourCardProps {
  id: number;
  image: string;
  title: string;
  location: string;
  duration: string;
  groupSize: string;
  price: string;
  rating: number;
  reviews: number;
  badge?: string;
  onBook: () => void;
  onViewDetails: (id: number) => void;
  onCompare: (tour: any) => void;
}

export function TourCard({
  id,
  image,
  title,
  location,
  duration,
  groupSize,
  price,
  rating,
  reviews,
  badge,
  onBook,
  onViewDetails,
  onCompare,
}: TourCardProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
        {badge && (
          <Badge className="absolute top-4 right-4 bg-gradient-to-r from-orange-500 to-pink-500 border-0 text-white">
            {badge}
          </Badge>
        )}
        <Button
          size="icon"
          variant="ghost"
          className="absolute top-4 left-4 bg-white/90 hover:bg-white text-gray-700"
          onClick={() => onCompare({ id, image, title, location, duration, groupSize, price, rating, reviews, badge })}
        >
          <Scale className="w-4 h-4" />
        </Button>
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <h3 className="text-xl mb-2">{title}</h3>
          <div className="flex items-center gap-1 text-sm">
            <MapPin className="w-4 h-4" />
            <span>{location}</span>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-center gap-1 mb-4">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="text-sm">{rating}</span>
          <span className="text-sm text-gray-500">({reviews} reviews)</span>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Calendar className="w-4 h-4" />
            <span>{duration}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Users className="w-4 h-4" />
            <span>{groupSize}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-sm text-gray-500">From</span>
            <div className="text-2xl bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
              ${price}
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={() => onViewDetails(id)}
              variant="outline"
              className="border-cyan-500 text-cyan-600 hover:bg-cyan-50"
            >
              Узнать больше
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
            <Button
              onClick={onBook}
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
            >
              Book Now
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}