import React from "react";

export default function Reviews() {
    const reviews = [
        {
            stars: 5,
            title: "It really works.",
            text: "I downloaded Pocket today and turned $5000 into $25,000 in half an hour.",
            author: "CrazyInvestor",
        },
        {
            stars: 5,
            title: "I love it!",
            text: "I started providing insider information myself and now I get new insider tips every 5 minutes.",
            author: "MrBurns",
        },
        {
            stars: 5,
            title: "Too good to be true.",
            text: "I was making money so fast with Pocket that it felt like a scam. This app is crazy!",
            author: "LazyRich99",
        },
        {
            stars: 5,
            title: "Screw financial advisors.",
            text: "I barely made any money in mutual funds. With Pocket, I'm doubling my net-worth every month.",
            author: "JordanBelfort1962",
        },
        {
            stars: 5,
            title: "Bought an island.",
            text: "Yeah, you read that right. Want your own island too? Get Pocket.",
            author: "ScroogeMcduck",
        },
        {
            stars: 5,
            title: "It's like a superpower.",
            text: "Every tip Pocket has sent me has paid off. It's like knowing what card is coming next!",
            author: "ClarkKent",
        },
    ];

    return (
        <section id="reviews" className="bg-white py-24 px-6">
            <div className="max-w-7xl mx-auto text-center">

                {/* HEADING */}
                <h2 className="text-3xl md:text-4xl font-semibold mb-4">
                    Everyone is changing their life with Pocket.
                </h2>

                <p className="text-gray-500 mb-16 text-lg">
                    Thousands of people have doubled their net-worth in the last 30 days.
                </p>

                {/* REVIEWS GRID */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {reviews.map((review, index) => (
                        <div
                            key={index}
                            className="bg-white border border-gray-100 shadow-sm rounded-2xl p-6 text-left"
                        >
                            {/* STARS */}
                            <div className="flex gap-1 mb-3">
                                {Array(review.stars)
                                    .fill(0)
                                    .map((_, i) => (
                                        <span key={i} className="text-sky-400 text-lg">★</span>
                                    ))}
                            </div>

                            {/* TITLE */}
                            <h3 className="font-semibold text-lg mb-2">
                                “{review.title}”
                            </h3>

                            {/* TEXT */}
                            <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                                {review.text}
                            </p>

                            {/* AUTHOR */}
                            <p className="text-gray-500 text-sm">– {review.author}</p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
