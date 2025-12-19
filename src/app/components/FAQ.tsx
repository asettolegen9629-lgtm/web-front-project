import { motion } from "motion/react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { Card } from "./ui/card";
import { useState } from "react";

const faqs = [
  {
    question: "Как забронировать тур?",
    answer: "Выберите интересующий вас тур, нажмите кнопку 'Забронировать', заполните форму с вашими данными и выберите удобный способ оплаты. После подтверждения вы получите письмо с деталями бронирования.",
  },
  {
    question: "Какие способы оплаты вы принимаете?",
    answer: "Мы принимаем все основные кредитные карты (Visa, MasterCard, American Express), PayPal, банковские переводы и криптовалюту. Оплата полностью защищена SSL-шифрованием.",
  },
  {
    question: "Могу ли я отменить бронирование?",
    answer: "Да, вы можете отменить бронирование бесплатно за 48 часов до начала тура. При отмене менее чем за 48 часов взимается штраф в размере 20% от стоимости тура.",
  },
  {
    question: "Что включено в стоимость тура?",
    answer: "В стоимость обычно включены: проживание, питание (согласно программе), трансферы, экскурсии с гидом, входные билеты в достопримечательности и страховка. Международные перелеты обычно не включены.",
  },
  {
    question: "Нужна ли виза для поездки?",
    answer: "Визовые требования зависят от страны назначения и вашего гражданства. Мы предоставляем консультации по визовым вопросам и можем помочь с подготовкой документов.",
  },
  {
    question: "Какой размер группы?",
    answer: "Размер группы варьируется от 6 до 15 человек в зависимости от тура. Мы стараемся сохранять небольшие группы для более персонального опыта.",
  },
  {
    question: "Предоставляете ли вы страховку?",
    answer: "Да, базовая туристическая страховка включена в стоимость тура. Вы также можете приобрести расширенную страховку, покрывающую дополнительные риски.",
  },
  {
    question: "Как связаться с вами во время поездки?",
    answer: "У вас будет прямой номер телефона гида и круглосуточная горячая линия поддержки. Мы также доступны через WhatsApp и Telegram.",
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
              Частые{" "}
              <span className="bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
                Вопросы
              </span>
            </h2>
          </div>
          <p className="text-gray-600 text-lg">
            Ответы на самые популярные вопросы о наших турах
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
            <h3 className="text-2xl mb-3">Не нашли ответ?</h3>
            <p className="text-gray-600 mb-6">
              Наша служба поддержки готова помочь вам 24/7
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="mailto:support@worldtours.com"
                className="text-cyan-600 hover:text-cyan-700"
              >
                support@worldtours.com
              </a>
              <span className="text-gray-400">|</span>
              <a href="tel:+1234567890" className="text-cyan-600 hover:text-cyan-700">
                +1 (234) 567-890
              </a>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
