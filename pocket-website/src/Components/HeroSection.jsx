import React from "react";
// import phone from "../assets/phone.png"; // your mockup

export default function HeroSection() {
    return (
        <section className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-10 items-center mt-20">
            <div>
                <h1 className="text-4xl md:text-5xl font-semibold leading-tight">Invest at the perfect time.</h1>
                <p className="mt-6 text-gray-600 text-lg max-w-xl">
                    By leveraging insights from our network of industry insiders, you’ll
                    know exactly when to buy to maximize profit, and exactly when to sell
                    to avoid painful losses.
                </p>
                <div className="flex gap-4 mt-8">
                    <button className="bg-black text-white px-6 py-3 rounded-lg"> App Store</button>
                    <button className="px-6 py-3 border rounded-lg">▶ Watch the video</button>
                </div>
            </div>
            {/* Right Image */}
            <div className="flex justify-center">
                <img
                    src="https://tailwindui.com/img/device-mockups/ios.png"
                    alt="App Phone"
                    className="w-[330px] md:w-[450px] drop-shadow-2xl"
                />
            </div>
        </section>
    );
}