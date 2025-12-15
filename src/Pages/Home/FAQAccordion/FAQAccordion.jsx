import React, { useState } from "react";
import { ChevronDown, ChevronUp, ArrowRight } from "lucide-react";

const FAQAccordion = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "How does this posture corrector work?",
      answer:
        "A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day. Here's how it typically functions: A posture corrector works by providing support and gentle alignment to your shoulders.",
    },
    {
      question: "Is it suitable for all ages and body types?",
      answer:
        "Yes, our posture corrector is designed to be adjustable and comfortable for all ages and body types. It features adjustable straps and breathable materials that conform to your body shape, making it suitable for teenagers, adults, and seniors alike.",
    },
    {
      question: "Does it really help with back pain and posture improvement?",
      answer:
        "Yes, when used consistently, posture correctors can help reduce back pain and improve posture over time. They work by gently pulling your shoulders back and aligning your spine, which reduces strain on your back muscles and helps you develop better posture habits.",
    },
    {
      question: "Does it have smart features like vibration alerts?",
      answer:
        "Our premium models include smart vibration alerts that gently remind you when you're slouching. The device uses advanced sensors to detect your posture and sends subtle vibrations to help you correct your position throughout the day.",
    },
    {
      question: "How will I be notified when the product is back in stock?",
      answer:
        "You can sign up for email notifications on the product page. Simply enter your email address in the 'Notify Me' section, and we'll send you an alert as soon as the product is available again. We also send SMS notifications if you opt in.",
    },
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <div className="w-full min-h-screen py-16 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Question (FAQ)
          </h1>
          <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto">
            Enhance posture, mobility, and well-being effortlessly with Posture
            Pro. Achieve proper alignment, reduce pain, and strengthen your body
            with ease!
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-4 mb-8">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className={`bg-white rounded-xl border-2 transition-all duration-300 ${
                openIndex === index
                  ? "border-teal-500 shadow-lg"
                  : "border-gray-200 shadow-sm"
              }`}
            >
              <button
                onClick={() => toggleAccordion(index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 rounded-xl transition-colors"
              >
                <span
                  className={`font-semibold text-gray-900 pr-4 ${
                    openIndex === index ? "text-teal-700" : ""
                  }`}
                >
                  {faq.question}
                </span>
                <div
                  className={`flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "text-teal-600" : "text-gray-400"
                  }`}
                >
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5" />
                  ) : (
                    <ChevronDown className="w-5 h-5" />
                  )}
                </div>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === index
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-6 pb-5 pt-2">
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* See More Button */}
        <div className="flex justify-center">
          <button className="flex items-center gap-3 bg-lime-400 hover:bg-lime-500 text-gray-900 font-semibold px-8 py-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group">
            <span>See More FAQ's</span>
            <div className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
              <ArrowRight className="w-5 h-5 text-white" />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FAQAccordion;
