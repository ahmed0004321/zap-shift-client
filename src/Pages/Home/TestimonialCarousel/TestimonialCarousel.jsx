import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const TestimonialCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      text: "A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day.",
      name: "Rasel Ahammed",
      role: "CEO",
      avatar: "RA",
    },
    {
      id: 2,
      text: "A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day.",
      name: "Awlad Hossain",
      role: "Senior Product Designer",
      avatar: "AH",
    },
    {
      id: 3,
      text: "A posture corrector works by providing support and gentle alignment to your shoulders, back, and spine, encouraging you to maintain proper posture throughout the day.",
      name: "Nasir Uddin",
      role: "CSO",
      avatar: "NU",
    },
    {
      id: 4,
      text: "This product has completely transformed how I work. The support is incredible and I feel the difference every single day.",
      name: "Sarah Johnson",
      role: "Product Manager",
      avatar: "SJ",
    },
    {
      id: 5,
      text: "I was skeptical at first, but after using it for a week, my back pain has significantly reduced. Highly recommend!",
      name: "Michael Chen",
      role: "Software Engineer",
      avatar: "MC",
    },
  ];

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const getCardStyle = (index) => {
    const diff = index - currentIndex;
    const totalCards = testimonials.length;

    // Normalize difference to handle wrap-around
    let normalizedDiff = diff;
    if (Math.abs(diff) > totalCards / 2) {
      normalizedDiff = diff > 0 ? diff - totalCards : diff + totalCards;
    }

    // Center card
    if (normalizedDiff === 0) {
      return {
        opacity: 1,
        transform: "translateX(0%) scale(1)",
        zIndex: 30,
        filter: "blur(0px)",
      };
    }

    // Left card
    if (normalizedDiff === -1) {
      return {
        opacity: 0.4,
        transform: "translateX(-85%) scale(0.85)",
        zIndex: 20,
        filter: "blur(1px)",
      };
    }

    // Right card
    if (normalizedDiff === 1) {
      return {
        opacity: 0.4,
        transform: "translateX(85%) scale(0.85)",
        zIndex: 20,
        filter: "blur(1px)",
      };
    }

    // Far left
    if (normalizedDiff === -2) {
      return {
        opacity: 0.15,
        transform: "translateX(-100%) scale(0.7)",
        zIndex: 10,
        filter: "blur(2px)",
      };
    }

    // Far right
    if (normalizedDiff === 2) {
      return {
        opacity: 0.15,
        transform: "translateX(100%) scale(0.7)",
        zIndex: 10,
        filter: "blur(2px)",
      };
    }

    // Hidden cards
    return {
      opacity: 0,
      transform:
        normalizedDiff < 0
          ? "translateX(-100%) scale(0.6)"
          : "translateX(100%) scale(0.6)",
      zIndex: 0,
      filter: "blur(3px)",
    };
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center p-8">
      <div className="max-w-6xl w-full">
        {/* Carousel Container */}
        <div className="relative h-[500px] flex items-center justify-center">
          {/* Cards */}
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="absolute w-full max-w-2xl transition-all duration-700 ease-out px-4"
              style={getCardStyle(index)}
            >
              <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
                {/* Quote Icon */}
                <div className="text-teal-600 mb-6">
                  <svg
                    className="w-10 h-10"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
                  </svg>
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-700 text-lg leading-relaxed mb-8">
                  {testimonial.text}
                </p>

                {/* Divider */}
                <div className="border-t border-dashed border-gray-300 mb-6"></div>

                {/* Author Info */}
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-teal-700 flex items-center justify-center text-white font-semibold text-lg">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">
                      {testimonial.name}
                    </h3>
                    <p className="text-gray-500 text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-center gap-6 mt-8">
          {/* Previous Button */}
          <button
            onClick={prevSlide}
            className="w-12 h-12 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow flex items-center justify-center text-gray-700 hover:text-teal-600"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Dots Indicator */}
          <div className="flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-teal-600 w-8"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          {/* Next Button */}
          <button
            onClick={nextSlide}
            className="w-12 h-12 rounded-full bg-lime-400 shadow-md hover:shadow-lg transition-shadow flex items-center justify-center text-gray-700 hover:text-teal-700"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCarousel;
