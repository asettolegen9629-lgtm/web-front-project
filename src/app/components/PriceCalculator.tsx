import { motion } from "motion/react";
import { Calculator, Users, Calendar, Plane, Hotel, Utensils } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { useState } from "react";

export function PriceCalculator() {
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
    <section className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto px-4">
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
              Калькулятор{" "}
              <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                Стоимости
              </span>
            </h2>
          </div>
          <p className="text-gray-600 text-lg">
            Рассчитайте примерную стоимость вашего путешествия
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
            <Card className="p-6 space-y-6">
              {/* Number of Travelers */}
              <div>
                <label className="flex items-center gap-2 text-lg mb-3">
                  <Users className="w-5 h-5 text-cyan-600" />
                  Количество путешественников
                </label>
                <div className="flex items-center gap-4">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setTravelers(Math.max(1, travelers - 1))}
                  >
                    -
                  </Button>
                  <Input
                    type="number"
                    value={travelers}
                    onChange={(e) => setTravelers(Math.max(1, parseInt(e.target.value) || 1))}
                    className="text-center text-xl w-24"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setTravelers(travelers + 1)}
                  >
                    +
                  </Button>
                </div>
              </div>

              {/* Duration */}
              <div>
                <label className="flex items-center gap-2 text-lg mb-3">
                  <Calendar className="w-5 h-5 text-cyan-600" />
                  Продолжительность (дней)
                </label>
                <div className="flex items-center gap-4">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setDuration(Math.max(1, duration - 1))}
                  >
                    -
                  </Button>
                  <Input
                    type="number"
                    value={duration}
                    onChange={(e) => setDuration(Math.max(1, parseInt(e.target.value) || 1))}
                    className="text-center text-xl w-24"
                  />
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setDuration(duration + 1)}
                  >
                    +
                  </Button>
                </div>
              </div>

              {/* Hotel Type */}
              <div>
                <label className="flex items-center gap-2 text-lg mb-3">
                  <Hotel className="w-5 h-5 text-cyan-600" />
                  Тип отеля
                </label>
                <div className="grid grid-cols-3 gap-3">
                  <Button
                    variant={hotelType === "budget" ? "default" : "outline"}
                    className={
                      hotelType === "budget"
                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
                        : ""
                    }
                    onClick={() => setHotelType("budget")}
                  >
                    Бюджет
                    <div className="text-xs">$50/ночь</div>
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
                    Стандарт
                    <div className="text-xs">$100/ночь</div>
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
                    Люкс
                    <div className="text-xs">$200/ночь</div>
                  </Button>
                </div>
              </div>

              {/* Add-ons */}
              <div>
                <label className="text-lg mb-3 block">Дополнительно</label>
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
                          <div className="font-medium">Авиаперелёты</div>
                          <div className="text-sm text-gray-600">
                            ${flightPrice} на человека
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
                          <div className="font-medium">Питание</div>
                          <div className="text-sm text-gray-600">
                            ${mealPrice} в день на человека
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
              <h3 className="text-2xl mb-6">Расчёт стоимости</h3>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between py-3 border-b">
                  <span className="text-gray-600">Базовая стоимость</span>
                  <span className="font-medium">${basePrice * travelers}</span>
                </div>

                <div className="flex items-center justify-between py-3 border-b">
                  <span className="text-gray-600">
                    Проживание ({duration} ночей)
                  </span>
                  <span className="font-medium">
                    ${hotelPrices[hotelType] * duration * travelers}
                  </span>
                </div>

                {includeFlights && (
                  <div className="flex items-center justify-between py-3 border-b">
                    <span className="text-gray-600">Авиабилеты</span>
                    <span className="font-medium">${flightPrice * travelers}</span>
                  </div>
                )}

                {includeMeals && (
                  <div className="flex items-center justify-between py-3 border-b">
                    <span className="text-gray-600">Питание</span>
                    <span className="font-medium">
                      ${mealPrice * duration * travelers}
                    </span>
                  </div>
                )}
              </div>

              <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg p-6 mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg">Итого:</span>
                  <div className="text-4xl bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                    ${total}
                  </div>
                </div>
                <div className="text-sm text-gray-600 text-right">
                  ${(total / travelers).toFixed(0)} на человека
                </div>
              </div>

              <Button className="w-full h-14 text-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
                Забронировать за ${total}
              </Button>

              <div className="mt-6 space-y-2">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Badge className="bg-green-100 text-green-700 border-0">✓</Badge>
                  Бесплатная отмена за 48 часов
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Badge className="bg-green-100 text-green-700 border-0">✓</Badge>
                  Лучшая цена гарантирована
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Badge className="bg-green-100 text-green-700 border-0">✓</Badge>
                  Оплата в рассрочку доступна
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
