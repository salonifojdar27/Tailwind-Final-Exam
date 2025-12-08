import React from "react";
export default function Pricing() {
    return (
        <section id="pricing" className="py-24 bg-gray-100">
            <div className="max-w-7xl mx-auto px-6">

                {/* Heading */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-semibold">
                        Flat pricing, no management fees.
                    </h2>

                    <p className="text-gray-600 mt-3 max-w-2xl mx-auto">
                        Whether you’re one person trying to get ahead or a big firm trying to take
                        <br /> over the world, we’ve got a plan for you.
                    </p>

                    {/* Tabs */}
                    <div className="flex justify-center mt-10 gap-3">
                        <button className="px-5 py-2 rounded-lg bg-[#31c6f3] text-white shadow-sm">
                            Monthly
                        </button>
                        <button className="px-5 py-2 rounded-lg text-gray-600 border border-gray-300 shadow-sm">
                            Annually
                        </button>
                    </div>
                </div>

                {/* GRID - PERFECT TOP ALIGN */}
                <div className="grid md:grid-cols-3 gap-10 items-start">

                    {/* 1 card */}
                    <div className="bg-white rounded-3xl shadow-lg p-8 pt-10">
                        <h4 className="font-semibold text-gray-500 mb-2">Starter</h4>
                        <p className="text-4xl font-bold">$0</p>

                        <p className="text-gray-600 mt-2 mb-6">
                            You're new to investing but want to do it right. Get started for free.
                        </p>

                        <button className="w-full py-2 bg-black text-white rounded-lg h-10">
                            Get started for free
                        </button>

                        <ul className="mt-6 space-y-3 text-gray-700">
                            {[
                                "Commission-free trading",
                                "Multi-layered encryption",
                                "One tip every day",
                                "Invest up to $1,500 each month",
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-2 border-b border-gray-200 pb-2">
                                    <i className="ri-checkbox-circle-line text-[#31c6f3] text-xl"></i>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* 2 card*/}
                    <div className="bg-white rounded-3xl shadow-lg p-10 pt-14">
                        <h4 className="font-semibold text-gray-500 mb-2">Investor</h4>
                        <p className="text-4xl font-bold">$7</p>

                        <p className="text-gray-600 mt-2 mb-6">
                            You've been investing for a while. Invest more and grow your wealth faster.
                        </p>

                        <button className="w-full py-2 bg-black text-white rounded-lg h-10">
                            Subscribe
                        </button>

                        <ul className="mt-6 space-y-3 text-gray-700">
                            {[
                                "Commission-free trading",
                                "Multi-layered encryption",
                                "One tip every hour",
                                "Invest up to $15,000 each month",
                                "Basic transaction anonymization",
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-2 border-b border-gray-200 pb-2">
                                    <i className="ri-checkbox-circle-line text-[#31c6f3] text-xl"></i>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* 3 card */}
                    <div className="bg-black text-white rounded-3xl shadow-xl p-12 pt-[4.5rem]">
                        <h4 className="font-semibold text-gray-300 mb-2">VIP</h4>
                        <p className="text-4xl font-bold">$199</p>

                        <p className="text-gray-300 mt-2 mb-6">
                            You've got a huge amount of assets but it's not enough. To the moon.
                        </p>

                        <button className="w-full py-1 bg-[#31c6f3] text-white font-semibold rounded-lg h-10">
                            Subscribe
                        </button>

                        <ul className="mt-6 space-y-3 text-gray-200">
                            {[
                                "Commission-free trading",
                                "Multi-layered encryption",
                                "Real-time tip notifications",
                                "No investment limits",
                                "Advanced transaction anonymization",
                                "Automated tax-loss harvesting",
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-2 border-b border-gray-700 pb-2">
                                    <i className="ri-checkbox-circle-line text-[#31c6f3] text-xl"></i>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>
            </div>
        </section>
    );
}

