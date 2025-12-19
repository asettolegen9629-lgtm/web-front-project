import { motion } from "motion/react";
import { Shield, Award, Headphones, Sparkles } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Safe & Secure",
    description: "Travel with confidence knowing you're protected with comprehensive insurance and 24/7 support",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    icon: Award,
    title: "Best Price Guarantee",
    description: "We ensure you get the best value for your money with our price match guarantee",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Our dedicated team is always available to assist you before, during, and after your trip",
    gradient: "from-orange-500 to-red-500",
  },
  {
    icon: Sparkles,
    title: "Handpicked Experiences",
    description: "Every tour is carefully curated to provide authentic and memorable experiences",
    gradient: "from-green-500 to-emerald-500",
  },
];

export function Features() {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4">
            Why Choose{" "}
            <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
              Wanderlust
            </span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We're committed to making your travel dreams come true with exceptional service and unforgettable experiences
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6`}
                >
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
