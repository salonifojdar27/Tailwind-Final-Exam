// export default function Pricing() {
//     return (
//         <section id="pricing" className="py-20 bg-gray-50">
//             <div className="max-w-6xl mx-auto px-6">

//                 {/* Heading */}
//                 <div className="text-center mb-12">
//                     <h2 className="text-3xl md:text-3xl font-semibold">
//                         Flat pricing, no management fees.
//                     </h2>
//                     <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
//                         Whether you’re one person trying to get ahead or a big firm trying to take<br />
//                         over the world, we’ve got a plan for you.
//                     </p>

//                     {/* Tabs */}
//                     <div className="flex justify-center mt-10 gap-3">
//                         <button className="px-4 py-2 rounded-lg bg-[#31c6f3] text-white">
//                             Monthly
//                         </button>
//                         <button className="px-4 py-2 rounded-lg bg-white border">
//                             Annually
//                         </button>
//                     </div>
//                 </div>

//                 {/* Cards */}
//                 <div className="grid md:grid-cols-3 gap-8 mt-10">

//                     {/* Starter Plan */}
//                     <div className="bg-white rounded-3xl shadow p-8">
//                         <h4 className="font-semibold text-gray-600 mb-2">Starter</h4>
//                         <p className="text-4xl font-bold">$0</p>
//                         <p className="text-gray-600 mt-1 mb-6">
//                             You're new to investing but want to do it right. Get started for free.
//                         </p>

//                         <button className="w-full py-3 bg-black text-white rounded-lg">
//                             Get started for free
//                         </button>

//                         {/* Features */}
//                         <ul className="mt-6 space-y-3 text-gray-700">
//                             <li className="flex items-center gap-2">
//                                 <span>✔</span> Commission-free trading
//                             </li>
//                             <li className="flex items-center gap-2">
//                                 <span>✔</span> Multi-layered encryption
//                             </li>
//                             <li className="flex items-center gap-2">
//                                 <span>✔</span> One tip every day
//                             </li>
//                             <li className="flex items-center gap-2">
//                                 <span>✔</span> Invest up to $1,500 each month
//                             </li>
//                         </ul>
//                     </div>

//                     {/* Investor Plan */}
//                     <div className="bg-white rounded-3xl shadow p-8">
//                         <h4 className="font-semibold text-gray-600 mb-2">Investor</h4>
//                         <p className="text-4xl font-bold">$7</p>
//                         <p className="text-gray-600 mt-1 mb-6">
//                             You've been investing for a while. Invest more and grow your wealth faster.
//                         </p>

//                         <button className="w-full py-3 bg-black text-white rounded-lg">
//                             Subscribe
//                         </button>

//                         <ul className="mt-6 space-y-3 text-gray-700">
//                             <li className="flex items-center gap-2">
//                                 <span>✔</span> Commission-free trading
//                             </li>
//                             <li className="flex items-center gap-2">
//                                 <span>✔</span> Multi-layered encryption
//                             </li>
//                             <li className="flex items-center gap-2">
//                                 <span>✔</span> One tip every hour
//                             </li>
//                             <li className="flex items-center gap-2">
//                                 <span>✔</span> Invest up to $15,000 each month
//                             </li>
//                             <li className="flex items-center gap-2">
//                                 <span>✔</span> Basic transaction anonymization
//                             </li>
//                         </ul>
//                     </div>

//                     {/* VIP Plan */}
//                     <div className="bg-black text-white rounded-3xl shadow p-8">
//                         <h4 className="font-semibold text-gray-300 mb-2">VIP</h4>
//                         <p className="text-4xl font-bold">$199</p>
//                         <p className="text-gray-300 mt-1 mb-6">
//                             You've got a huge amount of assets but it's not enough. To the moon.
//                         </p>

//                         <button className="w-full py-3 bg-[#31c6f3] text-black font-semibold rounded-lg">
//                             Subscribe
//                         </button>

//                         <ul className="mt-6 space-y-3 text-gray-300">
//                             <li className="flex items-center gap-2">
//                                 <i class="ri-checkbox-circle-line"></i> Commission-free trading
//                             </li>
//                             <li className="flex items-center gap-2">
//                                 <span>✔</span> Multi-layered encryption
//                             </li>
//                             <li className="flex items-center gap-2">
//                                 <span>✔</span> Real-time tip notifications
//                             </li>
//                             <li className="flex items-center gap-2">
//                                 <span>✔</span> No investment limits
//                             </li>
//                             <li className="flex items-center gap-2">
//                                 <span>✔</span> Advanced transaction anonymization
//                             </li>
//                             <li className="flex items-center gap-2">
//                                 <span>✔</span> Automated tax-loss harvesting
//                             </li>
//                         </ul>
//                     </div>

//                 </div>
//             </div>
//         </section>
//     );
// }


import React from "react";

export default function Pricing() {
    return (
        <section id="pricing" className="py-20 bg-gray-50">
            <div className="max-w-6xl mx-auto px-6">

                {/* Heading */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-3xl font-semibold">
                        Flat pricing, no management fees.
                    </h2>
                    <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
                        Whether you’re one person trying to get ahead or a big firm trying to take<br />
                        over the world, we’ve got a plan for you.
                    </p>

                    {/* Tabs */}
                    <div className="flex justify-center mt-10 gap-3">
                        <button className="px-4 py-2 rounded-lg bg-[#31c6f3] text-white">
                            Monthly
                        </button>
                        <button className="px-4 py-2 rounded-lg bg-white border">
                            Annually
                        </button>
                    </div>
                </div>

                {/* Cards */}
                <div className="grid md:grid-cols-3 gap-8 mt-10 items-start">

                    {/* Starter Plan - Small */}
                    <div className="bg-white rounded-3xl shadow p-6 transform scale-90">
                        <h4 className="font-semibold text-gray-600 mb-2">Starter</h4>
                        <p className="text-4xl font-bold">$0</p>
                        <p className="text-gray-600 mt-1 mb-6">
                            You're new to investing but want to do it right. Get started for free.
                        </p>

                        <button className="w-full py-3 bg-black text-white rounded-lg h-10">
                            Get started for free
                        </button>

                        {/* Features */}
                        <ul className="mt-6 space-y-3 text-gray-700">
                            {["Commission-free trading", "Multi-layered encryption", "One tip every day", "Invest up to $1,500 each month"].map((feature, index) => (
                                <li key={index} className="flex items-center gap-2 border-b border-gray-200 pb-2">
                                    <i className="ri-checkbox-circle-line text-[#31c6f3] text-xl"></i>
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Investor Plan - Medium */}
                    <div className="bg-white rounded-3xl shadow p-8 transform scale-100">
                        <h4 className="font-semibold text-gray-600 mb-2">Investor</h4>
                        <p className="text-4xl font-bold">$7</p>
                        <p className="text-gray-600 mt-1 mb-6">
                            You've been investing for a while. Invest more and grow your wealth faster.
                        </p>

                        <button className="w-full py-3 bg-black text-white rounded-lg h-10">
                            Subscribe
                        </button>

                        <ul className="mt-6 space-y-3 text-gray-700">
                            {["Commission-free trading", "Multi-layered encryption", "One tip every hour", "Invest up to $15,000 each month", "Basic transaction anonymization"].map((feature, index) => (
                                <li key={index} className="flex items-center gap-2 border-b border-gray-200 pb-2">
                                    <i className="ri-checkbox-circle-line text-[#31c6f3] text-xl"></i>
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* VIP Plan - Large */}
                    <div className="bg-black text-white rounded-3xl shadow p-10 transform scale-105">
                        <h4 className="font-semibold text-gray-300 mb-2">VIP</h4>
                        <p className="text-4xl font-bold">$199</p>
                        <p className="text-gray-300 mt-1 mb-6">
                            You've got a huge amount of assets but it's not enough. To the moon.
                        </p>

                        <button className="w-full py-3 bg-[#31c6f3] text-black font-semibold rounded-lg h-8 ">
                            Subscribe
                        </button>

                        <ul className="mt-6 space-y-3 text-gray-300">
                            {["Commission-free trading", "Multi-layered encryption", "Real-time tip notifications", "No investment limits", "Advanced transaction anonymization", "Automated tax-loss harvesting"].map((feature, index) => (
                                <li key={index} className="flex items-center gap-2 border-b border-gray-600 pb-2">
                                    <i className="ri-checkbox-circle-line text-[#31c6f3] text-xl"></i>
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>
            </div>
        </section>
    );
}
