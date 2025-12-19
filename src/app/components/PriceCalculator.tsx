import { motion } from "motion/react";
import { Calculator, Users, Calendar, Plane, Hotel, Utensils } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { useState } from "react";

interface PriceCalculatorProps {
  onBook?: () => void;
}

export function PriceCalculator({ onBook }: PriceCalculatorProps) {
  const [travelers, setTravelers] = useState(2);
  const [duration, setDuration] = useState(7);
  const [hotelType, setHotelType] = useState<"budget" | "standard" | "luxury">("standard");
  const [includeFlights, setIncludeFlights] = useState(true);
  const [includeMeals, setIncludeMeals] = useState(true);

  const basePrice = 500;
  const flightPrice = 400;
  const hotelPrices = { budget: 50, standard: 100, luxury: 200 };
  const mealPrice = 30;

  const calculateTotal = () => {
    let total = basePrice * travelers;
    total += hotelPrices[hotelType] * duration * travelers;
    if (includeFlights) total += flightPrice * travelers;
    if (includeMeals) total += mealPrice * duration * travelers;
    return total;
  };

  const total = calculateTotal();

  return (
    <section className="py-12 sm:py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Calculator className="w-10 h-10 text-cyan-600" />
            <h2 className="text-4xl md:text-5xl">
              Price{" "}
              <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                Calculator
              </span>
            </h2>
          </div>
          <p className="text-gray-600 text-lg">
            Calculate the approximate cost of your trip
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left - Controls */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-4 sm:p-6 space-y-4 sm:space-y-6">
              {/* Number of Travelers */}
              <div>
                <label className="flex items-center gap-2 text-base sm:text-lg mb-2 sm:mb-3">
                  <Users className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-600" />
                  Number of Travelers
                </label>
                <div className="flex items-center gap-3 sm:gap-4">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-9 sm:h-10"
                    onClick={() => setTravelers(Math.max(1, travelers - 1))}
                  >
                    -
                  </Button>
                  <Input
                    type="number"
                    value={travelers}
                    onChange={(e) => setTravelers(Math.max(1, parseInt(e.target.value) || 1))}
                    className="text-center text-lg sm:text-xl w-20 sm:w-24"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-9 sm:h-10"
                    onClick={() => setTravelers(travelers + 1)}
                  >
                    +
                  </Button>
                </div>
              </div>

              {/* Duration */}
              <div>
                <label className="flex items-center gap-2 text-base sm:text-lg mb-2 sm:mb-3">
                  <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-600" />
                  Duration (days)
                </label>
                <div className="flex items-center gap-3 sm:gap-4">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-9 sm:h-10"
                    onClick={() => setDuration(Math.max(1, duration - 1))}
                  >
                    -
                  </Button>
                  <Input
                    type="number"
                    value={duration}
                    onChange={(e) => setDuration(Math.max(1, parseInt(e.target.value) || 1))}
                    className="text-center text-lg sm:text-xl w-20 sm:w-24"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-9 sm:h-10"
                    onClick={() => setDuration(duration + 1)}
                  >
                    +
                  </Button>
                </div>
              </div>

              {/* Hotel Type */}
              <div>
                <label className="flex items-center gap-2 text-base sm:text-lg mb-2 sm:mb-3">
                  <Hotel className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-600" />
                  Hotel Type
                </label>
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  <Button
                    variant={hotelType === "budget" ? "default" : "outline"}
                    className={
                      hotelType === "budget"
                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
                        : ""
                    }
                    onClick={() => setHotelType("budget")}
                  >
                    Budget
                    <div className="text-xs">$50/night</div>
                  </Button>
                  <Button
                    variant={hotelType === "standard" ? "default" : "outline"}
                    className={
                      hotelType === "standard"
                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
                        : ""
                    }
                    onClick={() => setHotelType("standard")}
                  >
                    Standard
                    <div className="text-xs">$100/night</div>
                  </Button>
                  <Button
                    variant={hotelType === "luxury" ? "default" : "outline"}
                    className={
                      hotelType === "luxury"
                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
                        : ""
                    }
                    onClick={() => setHotelType("luxury")}
                  >
                    Luxury
                    <div className="text-xs">$200/night</div>
                  </Button>
                </div>
              </div>

              {/* Add-ons */}
              <div>
                <label className="text-lg mb-3 block">Add-ons</label>
                <div className="space-y-3">
                  <Card
                    className={`p-4 cursor-pointer transition-all ${
                      includeFlights
                        ? "bg-gradient-to-r from-cyan-50 to-blue-50 border-cyan-500"
                        : "hover:bg-gray-50"
                    }`}
                    onClick={() => setIncludeFlights(!includeFlights)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Plane className="w-5 h-5 text-cyan-600" />
                        <div>
                          <div className="font-medium">Flights</div>
                          <div className="text-sm text-gray-600">
                            ${flightPrice} per person
                          </div>
                        </div>
                      </div>
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          includeFlights
                            ? "bg-cyan-600 border-cyan-600"
                            : "border-gray-300"
                        }`}
                      >
                        {includeFlights && (
                          <div className="w-3 h-3 bg-white rounded-full"></div>
                        )}
                      </div>
                    </div>
                  </Card>

                  <Card
                    className={`p-4 cursor-pointer transition-all ${
                      includeMeals
                        ? "bg-gradient-to-r from-cyan-50 to-blue-50 border-cyan-500"
                        : "hover:bg-gray-50"
                    }`}
                    onClick={() => setIncludeMeals(!includeMeals)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Utensils className="w-5 h-5 text-cyan-600" />
                        <div>
                          <div className="font-medium">Meals</div>
                          <div className="text-sm text-gray-600">
                            ${mealPrice} per day per person
                          </div>
                        </div>
                      </div>
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          includeMeals
                            ? "bg-cyan-600 border-cyan-600"
                            : "border-gray-300"
                        }`}
                      >
                        {includeMeals && (
                          <div className="w-3 h-3 bg-white rounded-full"></div>
                        )}
                      </div>
                    </div>
                  </Card>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Right - Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="p-6 sticky top-6">
              <h3 className="text-2xl mb-6">Cost Calculation</h3>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between py-3 border-b">
                  <span className="text-gray-600">Base Price</span>
                  <span className="font-medium">${basePrice * travelers}</span>
                </div>

                <div className="flex items-center justify-between py-3 border-b">
                  <span className="text-gray-600">
                    Accommodation ({duration} nights)
                  </span>
                  <span className="font-medium">
                    ${hotelPrices[hotelType] * duration * travelers}
                  </span>
                </div>

                {includeFlights && (
                  <div className="flex items-center justify-between py-3 border-b">
                    <span className="text-gray-600">Flights</span>
                    <span className="font-medium">${flightPrice * travelers}</span>
                  </div>
                )}

                {includeMeals && (
                  <div className="flex items-center justify-between py-3 border-b">
                    <span className="text-gray-600">Meals</span>
                    <span className="font-medium">
                      ${mealPrice * duration * travelers}
                    </span>
                  </div>
                )}
              </div>

              <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg p-6 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg">Total:</span>
                  <div className="text-4xl bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                    ${total}
                  </div>
                </div>
                <div className="text-sm text-gray-600 text-right">
                  ${(total / travelers).toFixed(0)} per person
                </div>
              </div>

              <Button 
                onClick={() => {
                  if (onBook) {
                    onBook();
                  } else {
                    alert(`Ready to book! Total cost: $${total}`);
                  }
                }}
                className="w-full h-14 text-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
              >
                Book for ${total}
              </Button>

              <div className="mt-6 space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Badge className="bg-green-100 text-green-700 border-0">✓</Badge>
                  Free cancellation within 48 hours
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Badge className="bg-green-100 text-green-700 border-0">✓</Badge>
                  Best price guaranteed
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Badge className="bg-green-100 text-green-700 border-0">✓</Badge>
                  Installment payment available
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
