import React from 'react'

const Portfolio = () => {
    const features = [
        {
            icon: "↗",
            title: "Invest any amount",
            text: "Whether it’s $1 or $1,000,000, we can put your money to work for you.",
        },
        {
            icon: "📊",
            title: "Build a balanced portfolio",
            text: "Invest in different industries to find the most opportunities to win huge.",
        },
        {
            icon: "⏱",
            title: "Trade in real-time",
            text: "Get insider tips on big stock moves and act on them within seconds.",
        },
        {
            icon: "📝",
            title: "Profit from your network",
            text: "Invite new insiders to get tips faster and beat even other Pocket users.",
        },
        {
            icon: "🔒",
            title: "Encrypted and anonymized",
            text: "Cutting-edge security technology that even the NSA doesn’t know about keeps you hidden.",
        },
        {
            icon: "📱",
            title: "Portfolio tracking",
            text: "Watch your investments grow exponentially, leaving other investors in the dust.",
        },
    ]
    return (
        <div>
            <section id="features" className="max-w-6xl mx-auto px-6 py-20">
                {/* Heading */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-semibold">
                        Now is the time to build your portfolio.
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto mt-4">
                        With typical market returns, you have to start young to secure your
                        future. With Pocket, it’s never too late to build your nest egg.
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-5">
                    {features.map((item, index) => (
                        <div
                            key={index}
                            className=" p-6 rounded-2xl bg-white border border-gray-200 transition cursor-pointer"
                        >
                            <div className="text-3xl mb-4">{item.icon}</div>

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
