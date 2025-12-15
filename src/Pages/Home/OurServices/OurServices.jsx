import React from "react";
import { FiTruck } from "react-icons/fi"; // placeholder icon

const services = [
  {
    title: "Express & Standard Delivery",
    description:
      "We deliver parcels within 24–72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi. Express delivery available in Dhaka within 4–6 hours from pick-up to drop-off.",
  },
  {
    title: "Nationwide Delivery",
    description:
      "We deliver parcels nationwide with home delivery in every district, ensuring your products reach customers within 48–72 hours.",
    highlight: true, // highlighted card
  },
  {
    title: "Fulfillment Solution",
    description:
      "We also offer customized service with inventory management support, online order processing, packaging, and after sales support.",
  },
  {
    title: "Cash on Home Delivery",
    description:
      "100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product.",
  },
  {
    title: "Corporate Service / Contract In Logistics",
    description:
      "Customized corporate services which includes warehouse and inventory management support.",
  },
  {
    title: "Parcel Return",
    description:
      "Through our reverse logistics facility we allow end customers to return or exchange their products with online business merchants.",
  },
];

const OurServices = () => {
  return (
    <div className="py-12 px-4">
      <div className="max-w-7xl mx-auto bg-[#013C3E] rounded-3xl py-14 px-6 sm:px-10 text-center text-white">
        {/* Heading */}
        <h2 className="text-3xl font-semibold mb-3">Our Services</h2>
        <p className="max-w-2xl mx-auto text-gray-200 text-sm mb-10">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero
          hassle. From personal packages to business shipments — we deliver on
          time, every time.
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-6 text-center transition shadow-sm ${
                service.highlight ? "bg-[#D9F34F]" : "bg-white text-[#013C3E]"
              }`}
            >
              {/* ICON (placeholder — replace with your icon image) */}
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 rounded-full bg-[#F3F4F6] flex items-center justify-center shadow">
                  <FiTruck className="text-3xl text-[#013C3E]" />
                </div>
              </div>

              {/* Title */}
              <h3
                className={`text-lg font-semibold mb-2 ${
                  service.highlight ? "text-[#013C3E]" : "text-[#013C3E]"
                }`}
              >
                {service.title}
              </h3>

              {/* Description */}
              <p
                className={`text-sm leading-relaxed ${
                  service.highlight ? "text-[#013C3E]" : "text-[#374151]"
                }`}
              >
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurServices;
