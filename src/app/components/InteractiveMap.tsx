import { motion } from "motion/react";
import { MapPin, Navigation } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface InteractiveMapProps {
  onLocationClick: (tourId: number) => void;
}

const locations = [
  { id: 1, name: "Bali", x: 70, y: 60, tours: 3, popular: true },
  { id: 2, name: "Switzerland", x: 48, y: 35, tours: 5, popular: true },
  { id: 3, name: "Rome", x: 50, y: 38, tours: 4, popular: false },
  { id: 4, name: "Kenya", x: 54, y: 62, tours: 2, popular: true },
  { id: 5, name: "Japan", x: 80, y: 40, tours: 6, popular: true },
  { id: 6, name: "Patagonia", x: 25, y: 75, tours: 2, popular: false },
];

export function InteractiveMap({ onLocationClick }: InteractiveMapProps) {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl mb-4">
            Исследуйте{" "}
            <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
              Мир
            </span>
          </h2>
          <p className="text-gray-600 text-lg">
            Нажмите на локацию, чтобы увидеть доступные туры
          </p>
        </motion.div>

        <Card className="p-8 overflow-hidden">
          <div className="relative w-full aspect-[2/1] bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl overflow-hidden">
            {/* World Map SVG Background */}
            <svg
              viewBox="0 0 1000 500"
              className="w-full h-full opacity-20"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Simplified continents */}
              <path
                d="M100,100 L150,80 L200,90 L250,70 L300,85 L250,120 L200,130 L150,140 L100,120 Z"
                fill="#06b6d4"
                opacity="0.3"
              />
              <path
                d="M400,150 L500,140 L550,170 L600,160 L550,200 L500,210 L450,190 L400,180 Z"
                fill="#06b6d4"
                opacity="0.3"
              />
              <path
                d="M700,200 L750,190 L800,210 L820,250 L780,280 L730,270 L700,240 Z"
                fill="#06b6d4"
                opacity="0.3"
              />
              <path
                d="M150,300 L200,290 L250,310 L230,350 L180,360 L150,340 Z"
                fill="#06b6d4"
                opacity="0.3"
              />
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
                {/* Pulse Effect */}
                <motion.div
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.5, 0, 0.5],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className={`absolute inset-0 rounded-full ${
                    location.popular ? "bg-orange-500" : "bg-cyan-500"
                  }`}
                  style={{ width: "40px", height: "40px", marginLeft: "-20px", marginTop: "-20px" }}
                />

                {/* Pin */}
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className={`relative z-10 w-10 h-10 rounded-full ${
                    location.popular
                      ? "bg-gradient-to-br from-orange-500 to-pink-600"
                      : "bg-gradient-to-br from-cyan-500 to-blue-600"
                  } flex items-center justify-center text-white shadow-lg`}
                  style={{ marginLeft: "-20px", marginTop: "-20px" }}
                >
                  <MapPin className="w-5 h-5" />
                </motion.div>

                {/* Tooltip */}
                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                  <Card className="p-3 shadow-xl whitespace-nowrap">
                    <div className="font-semibold mb-1">{location.name}</div>
                    <div className="text-sm text-gray-600">{location.tours} туров</div>
                    {location.popular && (
                      <Badge className="mt-1 bg-orange-500 border-0 text-white text-xs">
                        Популярное
                      </Badge>
                    )}
                  </Card>
                </div>
              </motion.div>
            ))}

            {/* Legend */}
            <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm p-4 rounded-lg shadow-lg">
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-gradient-to-br from-orange-500 to-pink-600"></div>
                  <span>Популярные направления</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600"></div>
                  <span>Другие локации</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            <Card className="p-4 text-center">
              <div className="text-3xl bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-1">
                150+
              </div>
              <div className="text-sm text-gray-600">Направлений</div>
            </Card>
            <Card className="p-4 text-center">
              <div className="text-3xl bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-1">
                50+
              </div>
              <div className="text-sm text-gray-600">Стран</div>
            </Card>
            <Card className="p-4 text-center">
              <div className="text-3xl bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-1">
                500+
              </div>
              <div className="text-sm text-gray-600">Туров</div>
            </Card>
            <Card className="p-4 text-center">
              <div className="text-3xl bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent mb-1">
                98%
              </div>
              <div className="text-sm text-gray-600">Довольных клиентов</div>
            </Card>
          </div>
        </Card>
      </div>
    </section>
  );
}
