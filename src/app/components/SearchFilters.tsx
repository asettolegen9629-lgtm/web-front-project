import { motion } from "motion/react";
import { Search, SlidersHorizontal, MapPin, Calendar, DollarSign, Users, X } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { useState, useEffect } from "react";

interface SearchFiltersProps {
  onFilterChange: (filters: any) => void;
}

export function SearchFilters({ onFilterChange }: SearchFiltersProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 5000]);
  const [duration, setDuration] = useState<string[]>([]);
  const [destination, setDestination] = useState<string[]>([]);

  const destinations = ["Asia", "Europe", "Africa", "America", "Oceania"];
  const durations = ["3-5 days", "5-7 days", "7-10 days", "10+ days"];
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

  // Apply filters automatically when they change (with debounce for search)
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onFilterChange({ search, priceRange, duration, destination });
    }, search ? 300 : 0); // Debounce search, apply other filters immediately
    
    return () => clearTimeout(timeoutId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, priceRange, duration, destination]);

  const applyFilters = () => {
    onFilterChange({ search, priceRange, duration, destination });
    setIsOpen(false);
  };

  const clearFilters = () => {
    setSearch("");
    setPriceRange([0, 5000]);
    setDuration([]);
    setDestination([]);
    onFilterChange({ search: "", priceRange: [0, 5000], duration: [], destination: [] });
  };

  const activeFiltersCount = 
    (search ? 1 : 0) + 
    duration.length + 
    destination.length + 
    (priceRange[0] !== 0 || priceRange[1] !== 5000 ? 1 : 0);

  return (
    <div className="w-full">
      {/* Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex-1 relative">
          <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
          <Input
            placeholder="Search tours, destinations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 sm:pl-12 h-12 sm:h-14 text-base sm:text-lg"
          />
        </div>
        <div className="flex gap-2 sm:gap-3">
          <Button
            onClick={() => setIsOpen(!isOpen)}
            className="h-12 sm:h-14 px-4 sm:px-6 bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm sm:text-base"
          >
            <SlidersHorizontal className="w-4 h-4 sm:w-5 sm:h-5 sm:mr-2" />
            <span className="hidden sm:inline">Filters</span>
            {activeFiltersCount > 0 && (
              <Badge className="ml-2 bg-white text-cyan-600 text-xs">{activeFiltersCount}</Badge>
            )}
          </Button>
          <Button
            onClick={applyFilters}
            className="h-12 sm:h-14 px-4 sm:px-8 bg-gradient-to-r from-purple-500 to-pink-600 text-white text-sm sm:text-base"
          >
            <span className="hidden sm:inline">Apply</span>
            <span className="sm:hidden">Go</span>
          </Button>
        </div>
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
              Search: {search}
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
            Clear all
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
          <Card className="p-4 sm:p-6 mb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
              {/* Price Range */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <DollarSign className="w-5 h-5 text-cyan-600" />
                  <h3 className="text-lg">Price</h3>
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
                  <h3 className="text-lg">Duration</h3>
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
                  <h3 className="text-lg">Destination</h3>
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
