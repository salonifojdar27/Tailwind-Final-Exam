import React from "react";

const TipsSection = () => {
  return (
    <section className="bg-black py-1 px-4">
      <div className="relative flex items-center justify-center">

        {/* Outer circle wrapper */}
        <div className="relative w-[480px] h-[480px] flex items-center justify-center">

          {/* Circle border */}
          <div className="
            absolute 
            w-full h-full 
            rounded-full 
            border border-gray-700
          "></div>

          {/* Content inside circle */}
          <div className="text-center max-w-md mx-auto">
            <h2 className="text-white text-3xl md:text-4xl font-semibold">
              Get your first tips today
            </h2>

            <p className="text-gray-300 mt-4">
              It takes 30 seconds to sign up. Download the app and create
              an account today and we’ll send you a tip guaranteed to
              double your first investment.
            </p>

            {/* App Store Button */}
            <button className="mt-8 bg-white text-black px-6 py-3 rounded-lg font-medium shadow hover:bg-gray-100 transition">
              Download on the App Store
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};

export default TipsSection;


