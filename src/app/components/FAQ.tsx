import { motion } from "motion/react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { Card } from "./ui/card";
import { useState } from "react";

const faqs = [
  {
    question: "How do I book a tour?",
    answer: "Choose the tour you're interested in, click the 'Book Now' button, fill out the form with your details and select a convenient payment method. After confirmation, you'll receive an email with booking details.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards (Visa, MasterCard, American Express), PayPal, bank transfers and cryptocurrency. Payment is fully protected with SSL encryption.",
  },
  {
    question: "Can I cancel my booking?",
    answer: "Yes, you can cancel your booking free of charge 48 hours before the tour starts. Cancellations less than 48 hours in advance incur a 20% penalty of the tour cost.",
  },
  {
    question: "What's included in the tour price?",
    answer: "The price usually includes: accommodation, meals (according to the program), transfers, guided tours, entrance tickets to attractions and insurance. International flights are usually not included.",
  },
  {
    question: "Do I need a visa for the trip?",
    answer: "Visa requirements depend on the destination country and your citizenship. We provide visa consultations and can help with document preparation.",
  },
  {
    question: "What's the group size?",
    answer: "Group size varies from 6 to 15 people depending on the tour. We try to keep small groups for a more personal experience.",
  },
  {
    question: "Do you provide insurance?",
    answer: "Yes, basic travel insurance is included in the tour price. You can also purchase extended insurance covering additional risks.",
  },
  {
    question: "How can I contact you during the trip?",
    answer: "You'll have a direct phone number for your guide and a 24/7 support hotline. We're also available via WhatsApp and Telegram.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <HelpCircle className="w-10 h-10 text-cyan-600" />
            <h2 className="text-4xl md:text-5xl">
              Frequently{" "}
              <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                Asked Questions
              </span>
            </h2>
          </div>
          <p className="text-gray-600 text-lg">
            Answers to the most popular questions about our tours
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.05 }}
            >
              <Card
                className={`cursor-pointer transition-all ${
                  openIndex === index ? "shadow-lg" : "hover:shadow-md"
                }`}
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg pr-4">{faq.question}</h3>
                    <motion.div
                      animate={{ rotate: openIndex === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown className="w-5 h-5 text-cyan-600 flex-shrink-0" />
                    </motion.div>
                  </div>

                  <motion.div
                    initial={false}
                    animate={{
                      height: openIndex === index ? "auto" : 0,
                      opacity: openIndex === index ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="text-gray-600 mt-4 leading-relaxed">{faq.answer}</p>
                  </motion.div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <Card className="p-8 bg-gradient-to-br from-cyan-50 to-blue-50">
            <h3 className="text-2xl mb-3">Didn't find an answer?</h3>
            <p className="text-gray-600 mb-6">
              Our support team is ready to help you 24/7
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="mailto:support@travelland.com"
                className="text-cyan-600 hover:text-cyan-700"
              >
                support@travelland.com
              </a>
              <span className="text-gray-400">|</span>
              <a href="tel:87777777777" className="text-cyan-600 hover:text-cyan-700">
                8 777 777 7777
              </a>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
