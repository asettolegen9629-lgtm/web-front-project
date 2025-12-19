import { motion } from "motion/react";
import { MapPin, Navigation } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface InteractiveMapProps {
  onLocationClick: (tourId: number) => void;
}

const locations = [
  { id: 1, name: "Bali", x: 78, y: 65, tours: 3, popular: true, lat: -8.3405, lng: 115.0920 },
  { id: 2, name: "Switzerland", x: 49, y: 32, tours: 5, popular: true, lat: 46.8182, lng: 8.2275 },
  { id: 3, name: "Rome", x: 50, y: 38, tours: 4, popular: false, lat: 41.9028, lng: 12.4964 },
  { id: 4, name: "Kenya", x: 54, y: 55, tours: 2, popular: true, lat: -0.0236, lng: 37.9062 },
  { id: 5, name: "Japan", x: 82, y: 38, tours: 6, popular: true, lat: 36.2048, lng: 138.2529 },
  { id: 6, name: "Patagonia", x: 28, y: 82, tours: 2, popular: false, lat: -50.0, lng: -73.0 },
  { id: 7, name: "Maldives", x: 75, y: 58, tours: 1, popular: true, lat: 3.2028, lng: 73.2207 },
  { id: 8, name: "Iceland", x: 45, y: 20, tours: 1, popular: true, lat: 64.9631, lng: -19.0208 },
  { id: 9, name: "Santorini", x: 52, y: 40, tours: 1, popular: true, lat: 36.3932, lng: 25.4615 },
  { id: 10, name: "Dubai", x: 58, y: 50, tours: 1, popular: true, lat: 25.2048, lng: 55.2708 },
  { id: 11, name: "New Zealand", x: 88, y: 85, tours: 1, popular: true, lat: -40.9006, lng: 174.8860 },
  { id: 12, name: "Thailand", x: 76, y: 60, tours: 1, popular: true, lat: 15.8700, lng: 100.9925 },
];

export function InteractiveMap({ onLocationClick }: InteractiveMapProps) {
  return (
    <section className="py-12 sm:py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4">
            Explore the{" "}
            <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
              World
            </span>
          </h2>
          <p className="text-gray-600 text-base sm:text-lg">
            Click on a location to see available tours
          </p>
        </motion.div>

        <Card className="p-4 sm:p-6 md:p-8 overflow-hidden">
          <div className="relative w-full aspect-[2/1] sm:aspect-[2/1] bg-gradient-to-br from-slate-50 via-blue-50 to-cyan-50 rounded-xl overflow-hidden border border-gray-200">
            {/* Realistic World Map SVG Background */}
            <svg
              viewBox="0 0 1000 500"
              className="w-full h-full"
              xmlns="http://www.w3.org/2000/svg"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <linearGradient id="oceanGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" style={{ stopColor: "#e0f2fe", stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: "#bae6fd", stopOpacity: 1 }} />
                </linearGradient>
                <linearGradient id="landGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" style={{ stopColor: "#dcfce7", stopOpacity: 0.8 }} />
                  <stop offset="100%" style={{ stopColor: "#bbf7d0", stopOpacity: 0.8 }} />
                </linearGradient>
              </defs>
              
              {/* Ocean background */}
              <rect width="1000" height="500" fill="url(#oceanGradient)" />
              
              {/* North America */}
              <path
                d="M 120 80 L 180 60 L 250 70 L 300 90 L 320 120 L 310 150 L 280 180 L 250 200 L 220 210 L 180 200 L 150 180 L 130 150 L 120 120 Z"
                fill="url(#landGradient)"
                stroke="#86efac"
                strokeWidth="1"
                opacity="0.9"
              />
              
              {/* South America */}
              <path
                d="M 200 220 L 250 210 L 280 230 L 290 270 L 285 320 L 270 360 L 250 380 L 220 390 L 200 380 L 190 350 L 185 320 L 190 280 L 195 250 Z"
                fill="url(#landGradient)"
                stroke="#86efac"
                strokeWidth="1"
                opacity="0.9"
              />
              
              {/* Europe */}
              <path
                d="M 450 80 L 520 70 L 580 90 L 600 120 L 590 150 L 560 170 L 520 180 L 480 170 L 450 150 L 440 120 L 445 100 Z"
                fill="url(#landGradient)"
                stroke="#86efac"
                strokeWidth="1"
                opacity="0.9"
              />
              
              {/* Africa */}
              <path
                d="M 500 150 L 560 140 L 600 160 L 610 200 L 605 250 L 590 300 L 570 340 L 540 360 L 510 370 L 490 360 L 480 330 L 485 280 L 495 230 L 500 190 Z"
                fill="url(#landGradient)"
                stroke="#86efac"
                strokeWidth="1"
                opacity="0.9"
              />
              
              {/* Asia */}
              <path
                d="M 600 60 L 750 50 L 850 70 L 880 100 L 870 140 L 840 170 L 800 180 L 750 170 L 700 160 L 650 150 L 620 130 L 610 100 L 605 80 Z"
                fill="url(#landGradient)"
                stroke="#86efac"
                strokeWidth="1"
                opacity="0.9"
              />
              
              {/* India subcontinent */}
              <path
                d="M 680 180 L 720 170 L 740 190 L 735 220 L 720 240 L 700 250 L 680 245 L 670 230 L 675 210 Z"
                fill="url(#landGradient)"
                stroke="#86efac"
                strokeWidth="1"
                opacity="0.9"
              />
              
              {/* Australia */}
              <path
                d="M 750 320 L 820 310 L 850 330 L 860 360 L 850 380 L 820 390 L 790 385 L 770 370 L 755 350 L 750 330 Z"
                fill="url(#landGradient)"
                stroke="#86efac"
                strokeWidth="1"
                opacity="0.9"
              />
              
              {/* Japan islands */}
              <path
                d="M 820 140 L 840 135 L 850 150 L 845 165 L 835 170 L 825 165 L 820 155 Z"
                fill="url(#landGradient)"
                stroke="#86efac"
                strokeWidth="1"
                opacity="0.9"
              />
              
              {/* Indonesia/Philippines */}
              <path
                d="M 760 200 L 800 195 L 820 210 L 815 230 L 800 240 L 780 235 L 765 220 Z"
                fill="url(#landGradient)"
                stroke="#86efac"
                strokeWidth="1"
                opacity="0.9"
              />
              
              {/* Grid lines for realism */}
              <g opacity="0.1" stroke="#64748b" strokeWidth="0.5">
                {Array.from({ length: 10 }).map((_, i) => (
                  <line key={`h-${i}`} x1="0" y1={i * 50} x2="1000" y2={i * 50} />
                ))}
                {Array.from({ length: 20 }).map((_, i) => (
                  <line key={`v-${i}`} x1={i * 50} y1="0" x2={i * 50} y2="500" />
                ))}
              </g>
            </svg>

            {/* Location Markers */}
            {locations.map((location, index) => (
              <motion.div
                key={location.id}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.1, type: "spring" }}
                className="absolute cursor-pointer group"
                style={{ left: `${location.x}%`, top: `${location.y}%` }}
                onClick={() => onLocationClick(location.id)}
              >
                {/* Pulse Effect - Multiple rings for more realistic effect */}
                {[1, 2, 3].map((ring) => (
                  <motion.div
                    key={ring}
                    animate={{
                      scale: [1, 1.8 + ring * 0.3, 1],
                      opacity: [0.6 / ring, 0, 0.6 / ring],
                    }}
                    transition={{
                      duration: 2 + ring * 0.5,
                      repeat: Infinity,
                      ease: "easeOut",
                      delay: ring * 0.2,
                    }}
                    className={`absolute inset-0 rounded-full ${
                      location.popular ? "bg-orange-500" : "bg-cyan-500"
                    }`}
                    style={{ 
                      width: `${30 + ring * 10}px`, 
                      height: `${30 + ring * 10}px`, 
                      marginLeft: `${-15 - ring * 5}px`, 
                      marginTop: `${-15 - ring * 5}px` 
                    }}
                  />
                ))}

                {/* Pin with shadow */}
                <motion.div
                  whileHover={{ scale: 1.3, y: -5 }}
                  className={`relative z-10 w-12 h-12 rounded-full ${
                    location.popular
                      ? "bg-gradient-to-br from-orange-500 to-pink-600"
                      : "bg-gradient-to-br from-cyan-500 to-blue-600"
                  } flex items-center justify-center text-white shadow-2xl border-2 border-white`}
                  style={{ marginLeft: "-24px", marginTop: "-24px" }}
                >
                  <MapPin className="w-6 h-6" fill="currentColor" />
                </motion.div>

                {/* Tooltip */}
                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                  <Card className="p-3 shadow-xl whitespace-nowrap">
                    <div className="font-semibold mb-1">{location.name}</div>
                    <div className="text-sm text-gray-600">{location.tours} tours</div>
                    {location.popular && (
                      <Badge className="mt-1 bg-orange-500 border-0 text-white text-xs">
                        Popular
                      </Badge>
                    )}
                  </Card>
                </div>
              </motion.div>
            ))}

            {/* Legend */}
            <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 bg-white/95 backdrop-blur-sm p-2 sm:p-4 rounded-lg shadow-xl border border-gray-200">
              <div className="flex flex-col gap-1 sm:gap-2 text-xs sm:text-sm">
                <div className="flex items-center gap-1 sm:gap-2">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-gradient-to-br from-orange-500 to-pink-600"></div>
                  <span className="font-medium">Popular destinations</span>
                </div>
                <div className="flex items-center gap-1 sm:gap-2">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600"></div>
                  <span className="font-medium">Other locations</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-4 sm:mt-6">
            <Card className="p-3 sm:p-4 text-center">
              <div className="text-2xl sm:text-3xl bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-1">
                150+
              </div>
              <div className="text-xs sm:text-sm text-gray-600">Destinations</div>
            </Card>
            <Card className="p-3 sm:p-4 text-center">
              <div className="text-2xl sm:text-3xl bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-1">
                50+
              </div>
              <div className="text-xs sm:text-sm text-gray-600">Countries</div>
            </Card>
            <Card className="p-3 sm:p-4 text-center">
              <div className="text-2xl sm:text-3xl bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-1">
                500+
              </div>
              <div className="text-xs sm:text-sm text-gray-600">Tours</div>
            </Card>
            <Card className="p-3 sm:p-4 text-center">
              <div className="text-2xl sm:text-3xl bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-1">
                98%
              </div>
              <div className="text-xs sm:text-sm text-gray-600">Happy Customers</div>
            </Card>
          </div>
        </Card>
      </div>
    </section>
  );
}
