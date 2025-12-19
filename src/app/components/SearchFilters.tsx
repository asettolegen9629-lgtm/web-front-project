import { motion } from "motion/react";
import { Search, SlidersHorizontal, MapPin, Calendar, DollarSign, Users, X } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { useState } from "react";

interface SearchFiltersProps {
  onFilterChange: (filters: any) => void;
}

export function SearchFilters({ onFilterChange }: SearchFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
  const [duration, setDuration] = useState<string[]>([]);
  const [destination, setDestination] = useState<string[]>([]);

  const destinations = ["Азия", "Европа", "Африка", "Америка", "Океания"];
  const durations = ["3-5 дней", "5-7 дней", "7-10 дней", "10+ дней"];
  const priceRanges = [
    { label: "< $1000", value: [0, 1000] },
    { label: "$1000 - $2000", value: [1000, 2000] },
    { label: "$2000 - $3000", value: [2000, 3000] },
    { label: "$3000+", value: [3000, 5000] },
  ];

  const toggleDuration = (dur: string) => {
    setDuration(prev =>
      prev.includes(dur) ? prev.filter(d => d !== dur) : [...prev, dur]
    );
  };

  const toggleDestination = (dest: string) => {
    setDestination(prev =>
      prev.includes(dest) ? prev.filter(d => d !== dest) : [...prev, dest]
    );
  };

  const applyFilters = () => {
    onFilterChange({ search, priceRange, duration, destination });
    setIsOpen(false);
  };

  const clearFilters = () => {
    setSearch("");
    setPriceRange([0, 5000]);
    setDuration([]);
    setDestination([]);
    onFilterChange({});
  };

  const activeFiltersCount = 
    (search ? 1 : 0) + 
    duration.length + 
    destination.length + 
    (priceRange[0] !== 0 || priceRange[1] !== 5000 ? 1 : 0);

  return (
    <div className="w-full">
      {/* Search Bar */}
      <div className="flex gap-3 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            placeholder="Поиск туров, направлений..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-12 h-14 text-lg"
          />
        </div>
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="h-14 px-6 bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
        >
          <SlidersHorizontal className="w-5 h-5 mr-2" />
          Фильтры
          {activeFiltersCount > 0 && (
            <Badge className="ml-2 bg-white text-cyan-600">{activeFiltersCount}</Badge>
          )}
        </Button>
        <Button
          onClick={applyFilters}
          className="h-14 px-8 bg-gradient-to-r from-purple-500 to-pink-600 text-white"
        >
          Применить
        </Button>
      </div>

      {/* Active Filters */}
      {activeFiltersCount > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap gap-2 mb-6"
        >
          {search && (
            <Badge className="bg-cyan-100 text-cyan-700 px-3 py-1">
              Поиск: {search}
              <X className="w-3 h-3 ml-1 cursor-pointer" onClick={() => setSearch("")} />
            </Badge>
          )}
          {duration.map(dur => (
            <Badge key={dur} className="bg-blue-100 text-blue-700 px-3 py-1">
              {dur}
              <X className="w-3 h-3 ml-1 cursor-pointer" onClick={() => toggleDuration(dur)} />
            </Badge>
          ))}
          {destination.map(dest => (
            <Badge key={dest} className="bg-purple-100 text-purple-700 px-3 py-1">
              {dest}
              <X className="w-3 h-3 ml-1 cursor-pointer" onClick={() => toggleDestination(dest)} />
            </Badge>
          ))}
          <Button variant="ghost" size="sm" onClick={clearFilters} className="text-red-500">
            Очистить все
          </Button>
        </motion.div>
      )}

      {/* Filter Panel */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
        >
          <Card className="p-6 mb-6">
            <div className="grid md:grid-cols-3 gap-8">
              {/* Price Range */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <DollarSign className="w-5 h-5 text-cyan-600" />
                  <h3 className="text-lg">Цена</h3>
                </div>
                <div className="space-y-2">
                  {priceRanges.map((range) => (
                    <Button
                      key={range.label}
                      variant={
                        priceRange[0] === range.value[0] && priceRange[1] === range.value[1]
                          ? "default"
                          : "outline"
                      }
                      className={`w-full justify-start ${
                        priceRange[0] === range.value[0] && priceRange[1] === range.value[1]
                          ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
                          : ""
                      }`}
                      onClick={() => setPriceRange(range.value as [number, number])}
                    >
                      {range.label}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Duration */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Calendar className="w-5 h-5 text-cyan-600" />
                  <h3 className="text-lg">Продолжительность</h3>
                </div>
                <div className="space-y-2">
                  {durations.map((dur) => (
                    <Button
                      key={dur}
                      variant={duration.includes(dur) ? "default" : "outline"}
                      className={`w-full justify-start ${
                        duration.includes(dur)
                          ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
                          : ""
                      }`}
                      onClick={() => toggleDuration(dur)}
                    >
                      {dur}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Destination */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="w-5 h-5 text-cyan-600" />
                  <h3 className="text-lg">Направление</h3>
                </div>
                <div className="space-y-2">
                  {destinations.map((dest) => (
                    <Button
                      key={dest}
                      variant={destination.includes(dest) ? "default" : "outline"}
                      className={`w-full justify-start ${
                        destination.includes(dest)
                          ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
                          : ""
                      }`}
                      onClick={() => toggleDestination(dest)}
                    >
                      {dest}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
