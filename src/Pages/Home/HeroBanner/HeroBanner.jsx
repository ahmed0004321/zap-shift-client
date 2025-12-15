export default function HeroBanner() {
  return (
    <div className="w-full flex justify-center px-4 py-10">
      <div className="w-full max-w-6xl rounded-3xl bg-[#003C3C] relative overflow-hidden p-10 md:p-14">
        {/* Background gradient waves */}
        <div className="absolute inset-0 bg-gradient-to-br from-teal-400/10 to-cyan-500/5 pointer-events-none"></div>

        <div className="relative flex flex-col md:flex-row items-center md:items-start gap-10">
          {/* LEFT TEXT SECTION */}
          <div className="flex-1 text-white">
            <h1 className="text-3xl md:text-4xl font-bold leading-snug">
              Merchant and Customer Satisfaction <br />
              is Our First Priority
            </h1>

            <p className="mt-4 text-sm md:text-base text-gray-200 max-w-md leading-relaxed">
              We offer the lowest delivery charge with the highest value along
              with 100% safety of your product. Patrao courier delivers your
              parcels in every corner of Bangladesh right on time.
            </p>

            <div className="mt-6 flex flex-wrap gap-4">
              <button className="bg-[#caeb66] btn text-black font-semibold px-6 py-2 rounded-full hover:bg-[#caeb66] transition">
                Become a Merchant
              </button>

              <button className="bg-[#caeb66] btn text-black font-semibold px-6 py-2 rounded-full hover:bg-[#caeb66] transition">
                Earn with ZapShift Courier
              </button>
            </div>
          </div>

          {/* RIGHT SIDE ILLUSTRATION */}
          <div className="flex-1 flex justify-center md:justify-end">
            <svg
              width="280"
              height="200"
              viewBox="0 0 300 200"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-teal-200"
            >
              <path
                d="M40 150 L140 150 L140 90 L40 90 Z"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M140 150 L220 150 L220 110 L140 110 Z"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M90 90 L170 90 L170 50 L90 50 Z"
                stroke="currentColor"
                strokeWidth="2"
              />
              {/* Map Pin */}
              <circle
                cx="130"
                cy="40"
                r="14"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle cx="130" cy="40" r="4" fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
