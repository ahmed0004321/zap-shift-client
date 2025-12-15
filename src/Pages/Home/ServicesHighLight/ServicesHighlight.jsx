import React from "react";

// Import your illustrations
import trackingImg from '../../../assets/live-tracking.png';
import safeDeliveryImg from '../../../assets/safe-delivery.png';
import callCenterImg from "../../../assets/safe-delivery.png";

const highlights = [
  {
    title: "Live Parcel Tracking",
    description:
      "Stay updated in real-time with our live parcel tracking feature. From pick-up to delivery, monitor your shipment's journey and get instant status updates for complete peace of mind.",
    image: trackingImg,
  },
  {
    title: "100% Safe Delivery",
    description:
      "We ensure your parcels are handled with the utmost care and delivered securely to their destination. Our reliable process guarantees safe and damage-free delivery every time.",
    image: safeDeliveryImg,
  },
  {
    title: "24/7 Call Center Support",
    description:
      "Our dedicated support team is available around the clock to assist you with any questions, updates, or delivery concerns—anytime you need us.",
    image: callCenterImg,
  },
];

const ServicesHighlights = () => {
  return (
    <div className="w-full py-12 px-4">
      {/* Dotted Divider */}
      <div className="max-w-6xl mx-auto mb-10">
        <div className="border-t border-dotted border-gray-400"></div>
      </div>

      <div className="max-w-6xl mx-auto space-y-6">
        {highlights.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-8 flex gap-6 items-center shadow-sm"
          >
            {/* Illustration */}
            <img
              src={item.image}
              alt={item.title}
              className="w-40 h-auto object-contain"
            />

            {/* Text Content */}
            <div>
              <h3 className="text-xl font-semibold text-[#013C3E] mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed max-w-2xl">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom dotted divider */}
      <div className="max-w-6xl mx-auto mt-10">
        <div className="border-t border-dotted border-gray-400"></div>
      </div>
    </div>
  );
};

export default ServicesHighlights;
