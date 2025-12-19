import { motion } from "motion/react";
import { ArrowRight, Search } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

interface HeroProps {
  onBookNow: () => void;
}

export function Hero({ onBookNow }: HeroProps) {
  return (
    <div className="relative h-screen overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1714412192114-61dca8f15f68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cm9waWNhbCUyMGJlYWNoJTIwcGFyYWRpc2V8ZW58MXx8fHwxNzY1OTc4Nzc2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Paradise Beach"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70"></div>
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col">
        {/* Navigation */}
        <motion.nav
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-between px-8 py-6 z-10"
        >
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center">
              <span className="text-white font-bold">W</span>
            </div>
            <span className="text-white text-xl font-semibold">Wanderlust</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-white">
            <a href="#tours" className="hover:text-cyan-400 transition-colors">Tours</a>
            <a href="#destinations" className="hover:text-cyan-400 transition-colors">Destinations</a>
            <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
          </div>
        </motion.nav>

        {/* Hero Content */}
        <div className="flex-1 flex flex-col items-center justify-center px-4 text-center">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="text-white text-5xl md:text-7xl mb-6 max-w-4xl">
              Discover Your Next
              <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Adventure
              </span>
            </h1>
            <p className="text-white/90 text-lg md:text-xl mb-12 max-w-2xl mx-auto">
              Explore breathtaking destinations and create unforgettable memories with our curated travel experiences
            </p>
          </motion.div>

          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="w-full max-w-2xl"
          >
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  placeholder="Where do you want to go?"
                  className="pl-12 h-14 bg-white/95 backdrop-blur-sm border-0 text-gray-900 placeholder:text-gray-500"
                />
              </div>
              <Button
                onClick={onBookNow}
                className="h-14 px-8 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white border-0"
              >
                Explore Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-3 gap-8 md:gap-16 mt-12"
          >
            <div className="text-white">
              <div className="text-3xl md:text-4xl mb-1">500+</div>
              <div className="text-white/70 text-sm">Destinations</div>
            </div>
            <div className="text-white">
              <div className="text-3xl md:text-4xl mb-1">12K+</div>
              <div className="text-white/70 text-sm">Happy Travelers</div>
            </div>
            <div className="text-white">
              <div className="text-3xl md:text-4xl mb-1">4.9</div>
              <div className="text-white/70 text-sm">Rating</div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
