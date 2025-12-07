import React from "react";
import Logo1 from "../assets/logo1.jpg";

const Footer = () => {
  return (
    <footer className="mt-20 border-t border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* -------- TOP: LOGO + QR -------- */}
        <div className="flex flex-col md:flex-row justify-between">
          {/* LEFT SIDE */}
          <div>
            <div className="flex items-center gap-3">
              <img src={Logo1} alt="logo" className="w-10 h-10 rounded-full" />
              <div>
                <h3 className="font-semibold text-lg">Pocket</h3>
                <p className="text-sm text-gray-600">Invest at the perfect time.</p>
              </div>
            </div>

            <div className="flex gap-10 text-gray-700 text-sm mt-12">
              <a className="hover:text-black">Features</a>
              <a className="hover:text-black">Reviews</a>
              <a className="hover:text-black">Pricing</a>
              <a className="hover:text-black">FAQs</a>
            </div>
          </div>

          {/* RIGHT SIDE (QR + text) */}
          <div className="flex items-start gap-4 mt-10 md:mt-0">
            <img
              src="https://api.qrserver.com/v1/create-qr-code/?size=110x110&data=appdownload"
              alt="QR Code"
              className="w-24 h-24"
            />
            <div>
              <h4 className="font-semibold">Download the app</h4>
              <p className="text-sm text-gray-600 w-52">
                Scan the QR code to download the app from the App Store.
              </p>
            </div>
          </div>
        </div>

        {/* -------- LINE -------- */}
        <div className="mt-14 border-t border-gray-200"></div>

        {/* ===========================
            PERFECT RESPONSIVE (640 + 768)
           =========================== */}

        <div className="mt-8 flex flex-col md:flex-row md:items-center md:justify-between">

          {/* MOBILE FIRST → INPUT ALWAYS ABOVE COPYRIGHT */}
          <div className="order-1 md:order-2 flex justify-center md:justify-end">
            <div className="flex items-center gap-3">
              <input
                type="email"
                placeholder="Email address"
                className="border border-gray-300 rounded-lg px-4 py-3 w-48 md:w-56 h-10 text-sm bg-white"
              />
              <button className="bg-[#1ca8d3] hover:bg-[#31c6f3] text-white px-6 py-3 h-11 rounded-lg text-sm">
                Join newsletter
              </button>
            </div>
          </div>

          {/* COPYRIGHT */}
          <p className="order-2 md:order-1 text-gray-500 text-sm text-center md:text-left mt-6 md:mt-0">
            © Copyright 2025. All rights reserved.
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;

