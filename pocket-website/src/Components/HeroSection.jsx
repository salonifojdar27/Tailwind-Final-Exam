// import React from "react";
// import phone from "../assets/phone img.png";
// import PlayIcon from "../assets/play-button.png";
// import appleicon from "../assets/apple.png";

// export default function HeroSection() {
//     return (
//         <section className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center h-164">
//             <div className="flex flex-col justify-center">
//                 <h1 className="text-4xl md:text-5xl font-semibold leading-tight">
//                     Invest at the perfect time.
//                 </h1>

//                 <p className="mt-4 text-gray-600 text-lg max-w-xl">
//                     By leveraging insights from our network of industry insiders, you’ll
//                     know exactly when to buy to maximize profit, and exactly when to sell
//                     to avoid painful losses.
//                 </p>

//                 <div className="flex gap-4 mt-6">
//                     <button className="bg-black flex items-center gap-2 text-white px-6 py-3 rounded-lg">
//                         <img src={appleicon} alt="" className="w-5 h-5 invert" />
//                         App Store
//                     </button>
//                     <button className="px-6 py-3 rounded-lg flex items-center gap-2 border border-gray-300 text-gray-600">
//                         <img src={PlayIcon} alt="play" className="w-5 h-5" />
//                         Watch the video
//                     </button>
//                 </div>

//                 {/* ⭐ Brands directly below buttons */}
//                 <div className="mt-18">
//                     <p className="text-gray-700 font-bold tracking-wide">
//                         As featured in
//                     </p>

//                     <div className="flex flex-wrap items-center gap-8 md:gap-5 text-gray-700 text-lg font-bold opacity-60 mt-10">
//                         <span className="tracking-widest uppercase">Forbes</span>
//                         <span className="tracking-widest uppercase">TechCrunch</span>
//                         <span className="tracking-widest uppercase">Wired</span>
//                         <span className="tracking-widest uppercase">CNN</span>
//                         <span className="tracking-widest uppercase">BBC</span>
//                         <span className="tracking-widest uppercase">CBS</span>
//                         <span className="tracking-widest uppercase">FastCompany</span>
//                         <span className="tracking-widest uppercase">HuffPost</span>
//                     </div>
//                 </div>
//             </div>

//             {/* Right Image */}
//             <div className="flex justify-center md:justify-center">
//                 <img
//                     src={phone}
//                     alt="App Phone"
//                     className="h-125 w-110 drop-shadow-2xl mt-8"
//                 />
//             </div>
//         </section>
//     );
// }



import React from "react";
import phone from "../assets/phone img.png";
import PlayIcon from "../assets/play-button.png";
import appleicon from "../assets/apple.png";

export default function HeroSection() {
    return (
        <section className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* Left Content */}
            <div className="flex flex-col justify-center">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight">
                    Invest at the perfect time.
                </h1>

                <p className="mt-4 text-gray-600 text-base sm:text-lg max-w-xl">
                    By leveraging insights from our network of industry insiders, you’ll
                    know exactly when to buy to maximize profit, and exactly when to sell
                    to avoid painful losses.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mt-6">
                    <button className="bg-black flex items-center gap-2 text-white px-6 py-3 rounded-lg justify-center">
                        <img src={appleicon} alt="" className="w-5 h-5 invert" />
                        App Store
                    </button>
                    <button className="px-6 py-3 rounded-lg flex items-center gap-2 border border-gray-300 text-gray-600 justify-center">
                        <img src={PlayIcon} alt="play" className="w-5 h-5" />
                        Watch the video
                    </button>
                </div>

                {/* Brands below buttons */}
                <div className="mt-8 sm:mt-10">
                    <p className="text-gray-700 font-bold tracking-wide">As featured in</p>

                    <div className="flex flex-wrap items-center gap-4 sm:gap-6 md:gap-8 text-gray-700 text-sm sm:text-base md:text-lg font-bold opacity-60 mt-4 sm:mt-6">
                        <span className="tracking-widest uppercase">Forbes</span>
                        <span className="tracking-widest uppercase">TechCrunch</span>
                        <span className="tracking-widest uppercase">Wired</span>
                        <span className="tracking-widest uppercase">CNN</span>
                        <span className="tracking-widest uppercase">BBC</span>
                        <span className="tracking-widest uppercase">CBS</span>
                        <span className="tracking-widest uppercase">FastCompany</span>
                        <span className="tracking-widest uppercase">HuffPost</span>
                    </div>
                </div>
            </div>

            {/* Right Image */}
            <div className="flex justify-center md:justify-end mt-8 md:mt-0">
                <img
                    src={phone}
                    alt="App Phone"
                    className="w-64 sm:w-80 md:w-96 h-auto drop-shadow-2xl"
                />
            </div>
        </section>
    );
}
