import React from "react";
import phone from "../assets/phone img1.png";

export default function Features() {
    return (
        <section className="bg-black text-white py-24 px-6">
            <div className="max-w-7xl mx-auto">
                <div className="max-w-3xl text-left mb-20 mt-5">
                    <h2 className="text-3xl md:text-xxl font-semibold leading-snug mb-4">
                        Every feature you need to win. Try it for yourself.
                    </h2>

                    <p className="text-gray-300 leading-relaxed text-lg">
                        Pocket was built for investors like you who play by their own rules
                        and aren’t going to let<br /> SEC regulations get in the way of their
                        dreams. If other investing tools are afraid to build it,<br /> Pocket has it.
                    </p>
                </div>

                {/* MAIN GRID */}
                <div className="grid lg:grid-cols-2 gap-16 items-start">

                    {/* LEFT MOBILE MOCKUP */}
                    <div className="flex justify-center lg:justify-start">
                        <img
                            src={phone}
                            alt="Mobile Mockup"
                            className="w-110 h-180 mt-5 ml-15"
                        />
                    </div>


                    {/* RIGHT FEATURE CARDS */}
                    <div className="space-y-8">

                        {/* CARD 1 */}
                        <div className="bg-[#1a1a1a] max-w-135 min-h-[220px] p-10 rounded-2xl shadow-lg">
                            <div className="text-2xl text-gray-400 mb-5">
                              <i className="ri-smartphone-line"></i>
                            </div>
                            <h3 className="text-lg font-semibold mb-2">
                                Invite friends for better returns
                            </h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                For every friend you invite to Pocket, you get insider notifications 5 <br /> seconds sooner. And it's 10 seconds if you invite an insider.
                            </p>
                        </div>

                        {/* CARD 2 */}
                        <div className="max-w-135 min-h-[220px] p-10 rounded-2xl shadow-lg hover:bg-[#1a1a1a] transition">
                            <div className="text-2xl text-gray-400 mb-5">
                            <i className="ri-notification-badge-line"></i>
                            </div>
                            <h3 className="text-lg font-semibold mb-2">
                                Notifications on stock dips
                            </h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                Get a push notification every time we find out something that's going
                                to lower the share price on your holdings so you can sell before the
                                information hits the public markets.
                            </p>
                        </div>

                        {/* CARD 3 */}
                        <div className="max-w-135 min-h-[220px] p-10 rounded-2xl shadow-lg hover:bg-[#1a1a1a] transition">
                            <div className="text-2xl text-gray-400 mb-5">
                            <i className="ri-funds-box-line"></i>
                            </div>
                            <h3 className="text-lg font-semibold mb-2">
                                Invest what you want
                            </h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                We hide your stock purchases behind thousands of anonymous trading
                                accounts, so suspicious activity can never be traced back to you.
                            </p>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
}
