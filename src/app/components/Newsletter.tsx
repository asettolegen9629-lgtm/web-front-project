import { motion } from "motion/react";
import { Send } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

export function Newsletter() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thanks for subscribing! Check your email for exclusive deals.");
  };

  return (
    <section className="py-24 bg-gradient-to-br from-cyan-600 via-blue-600 to-purple-600 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl text-white mb-6">
            Get Exclusive Travel Deals
          </h2>
          <p className="text-white/90 text-lg mb-12 max-w-2xl mx-auto">
            Subscribe to our newsletter and receive special offers, travel tips, and inspiration delivered to your inbox
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              required
              className="h-14 bg-white/95 backdrop-blur-sm border-0 flex-1"
            />
            <Button
              type="submit"
              className="h-14 px-8 bg-white text-blue-600 hover:bg-white/90"
            >
              Subscribe
              <Send className="ml-2 w-5 h-5" />
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
