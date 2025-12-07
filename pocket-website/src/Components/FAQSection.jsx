import React from "react";

const faqs = [
  {
    q: "How do I know the tips are good?",
    a: "Our whole business depends on our tips being good, so it's in our best interest that they are. The results of our customers speak for themselves, just trust us."
  },
  {
    q: "Do the people giving you tips realize what they are doing?",
    a: "Again I would argue this isn’t really our responsibility. People make their own choices. If they don't research the consequences that's on them, not on us."
  },
  {
    q: "How did you get this on the App Store?",
    a: "Honestly we were surprised too, but eventually we found out that the app reviewer found the app so compelling they approved it just so they could use it themselves."
  },
  {
    q: "Isn't this insider trading?",
    a: "Yes exactly. But at scale! Historically you could only make insider trades with knowledge from your direct network. Pocket brings you insider trading tips from people you don't even know."
  },
  {
    q: "Where is Pocket based?",
    a: "Let's just say it's not somewhere where the SEC is going to find us."
  },
  {
    q: "How do I explain the money I withdraw from Pocket to the IRS?",
    a: "This feels like one-hundred percent a you problem. Pocket is not responsible in any way for your tax returns."
  },
  {
    q: "But isn’t insider trading illegal?",
    a: "Here's the thing: you're the one doing the insider trading, not us. We're just giving you the tips and some tools to make trades. We're not doing anything wrong here."
  },
  {
    q: "Is there any age limit to trading on Pocket?",
    a: "For our free plan, the age limit is based on the minimum age to trade in your country of residence. Our VIP plan uses advanced anonymization though, so you can use that even if you're 9 years old. Or a dog."
  },
  {
    q: "How do I become an insider?",
    a: "Contact us with details about your industry and the type of access you have to apply for an insider account. Once approved, we'll send you a guide on collecting insider information without being detected at work."
  },
];

const FAQSection = () => {
  return (
    <section id="faqs" className="max-w-6xl mx-auto px-6 py-24">
      {/* Heading */}
      <h2 className="text-3xl font-semibold mb-3 mt-10">Frequently asked questions</h2>
      <p className="text-gray-600 mb-12">
        If you have anything else you want to ask,{" "}
        <span className="text-black underline cursor-pointer">
          reach out to us.
        </span>
      </p>

      {/* 3 Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 mt-15">
        {faqs.map((item, index) => (
          <div key={index}>
            <h3 className="font-semibold text-lg mb-1">{item.q}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{item.a}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQSection;
