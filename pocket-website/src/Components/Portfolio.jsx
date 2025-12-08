import React from 'react'
import investIcon from "../assets/investment.png";
import PortfolioIcon from "../assets/portfolio.png";
import timeIcon from "../assets/clock.png";
import NetworkIcon from "../assets/network.png";
import EncryptedIcon from "../assets/mobile.png";
import trakingIcon from "../assets/application.png";

const Portfolio = () => {
    const features = [
        {
            icon: investIcon,
            title: "Invest any amount",
            text: "Whether it’s $1 or $1,000,000, we can put your money to work for you.",
        },
        {
            icon: PortfolioIcon,
            title: "Build a balanced portfolio",
            text: "Invest in different industries to find the most opportunities to win huge.",
        },
        {
            icon: timeIcon,
            title: "Trade in real-time",
            text: "Get insider tips on big stock moves and act on them within seconds.",
        },
        {
            icon: NetworkIcon,
            title: "Profit from your network",
            text: "Invite new insiders to get tips faster and beat even other Pocket users.",
        },
        {
            icon: EncryptedIcon,
            title: "Encrypted and anonymized",
            text: "Cutting-edge security technology that even the NSA doesn’t know about keeps you hidden.",
        },
        {
            icon: trakingIcon,
            title: "Portfolio tracking",
            text: "Watch your investments grow exponentially, leaving other investors in the dust.",
        },
    ]
    return (
        <div>
            <section id="features" className="max-w-6xl mx-auto px-6 py-20">
                {/* Heading */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-3xl font-semibold">
                        Now is the time to build your portfolio.
                    </h2>
                    <p className="text-gray-600 md:text-lg mx-auto mt-4 leading-relaxed">
                        With typical market returns, you have to start young to secure your
                        future.<br /> With Pocket, it’s never too late to build your nest egg.
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-5">
                    {features.map((item, index) => (
                        <div
                            key={index}
                            className=" p-6 rounded-2xl bg-white border border-gray-200 transition"
                        >
                            <div className="mb-4">
                                <img src={item.icon} alt={item.title} className="w-10 h-10" />
                            </div>


                            <h3 className="font-semibold text-sm">{item.title}</h3>
                            <p className="text-gray-600 mt-2 text-sm leading-relaxed">
                                {item.text}
                            </p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    )
}

export default Portfolio
