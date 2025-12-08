// import React, { useState } from "react";
// import Logo from "./Logo";
// import { HiMenu, HiChevronUp } from "react-icons/hi";
// import { useNavigate } from "react-router-dom";

// export default function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);
//   const navigate = useNavigate();
//   return (
//     <header className="top-0 z-50 bg-white ">
//       <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between mt-5">
//         <div className="flex items-center gap-10">
//           <Logo />

//           {/* Desktop Menu */}
//           <ul className="hidden md:flex gap-4 text-gray-700 items-center">
//             <li>
//               <a href="#features" className="px-3 py-1.5 rounded-md hover:bg-gray-100 transition">
//                 Features
//               </a>
//             </li>
//             <li>
//               <a href="#reviews" className="px-3 py-1.5 rounded-md hover:bg-gray-100 transition">
//                 Reviews
//               </a>
//             </li>
//             <li>
//               <a href="#pricing" className="px-3 py-1.5 rounded-md hover:bg-gray-100 transition">
//                 Pricing
//               </a>
//             </li>
//             <li>
//               <a href="#faqs" className="px-3 py-1.5 rounded-md hover:bg-gray-100 transition">
//                 FAQs
//               </a>
//             </li>
//           </ul>
//         </div>

//         {/* Buttons + Hamburger */}
//         <div className="flex items-center gap-3">
//           {/* Desktop Buttons */}
//           <button onClick={() => navigate("/login")} className="hidden md:block px-4 py-2 border border-gray-300 rounded-lg cursor-pointer h-10 w-20 text-gray-500">
//             Log in
//           </button>
//           <button className="hidden md:block px-4 py-2 bg-black text-white rounded-lg cursor-pointer h-12 w-32">
//             Download
//           </button>

//           {/* Mobile Hamburger / Close Arrow */}
//           <button
//             className="md:hidden ml-2 text-2xl"
//             onClick={() => setIsOpen(!isOpen)}
//           >
//             {isOpen ? <HiChevronUp /> : <HiMenu />}
//           </button>
//         </div>
//       </nav>

//       {/* Mobile Menu */}
//       {isOpen && (
//         <div className="md:hidden bg-white px-6 py-4 space-y-4 text-gray-700">
//           <ul className="space-y-2">
//             <li>
//               <a
//                 href="#features"
//                 className="block px-3 py-2 rounded-md hover:bg-gray-100 transition"
//                 onClick={() => setIsOpen(false)}
//               >
//                 Features
//               </a>
//             </li>
//             <li>
//               <a
//                 href="#reviews"
//                 className="block px-3 py-2 rounded-md hover:bg-gray-100 transition"
//                 onClick={() => setIsOpen(false)}
//               >
//                 Reviews
//               </a>
//             </li>
//             <li>
//               <a
//                 href="#pricing"
//                 className="block px-3 py-2 rounded-md hover:bg-gray-100 transition"
//                 onClick={() => setIsOpen(false)}
//               >
//                 Pricing
//               </a>
//             </li>
//             <li>
//               <a
//                 href="#faqs"
//                 className="block px-3 py-2 rounded-md hover:bg-gray-100 transition"
//                 onClick={() => setIsOpen(false)}
//               >
//                 FAQs
//               </a>
//             </li>
//           </ul>

//           {/* Mobile Buttons */}
//           <div className="flex flex-col gap-2 mt-2">
//             <button className="px-4 py-2 border border-gray-300 rounded-lg w-full">Log in</button>
//             <button className="px-4 py-2 bg-black text-white rounded-lg w-full mt-2">
//               Download
//             </button>
//           </div>
//         </div>
//       )}
//     </header>
//   );
// }


import React, { useState } from "react";
import Logo from "./Logo";
import { HiMenu, HiChevronUp } from "react-icons/hi";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="top-0 z-50 bg-white">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-10">
          <Logo />

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-4 text-gray-700 items-center">
            <li>
              <a href="#features" className="px-3 py-1.5 rounded-md hover:bg-gray-100 transition">
                Features
              </a>
            </li>
            <li>
              <a href="#reviews" className="px-3 py-1.5 rounded-md hover:bg-gray-100 transition">
                Reviews
              </a>
            </li>
            <li>
              <a href="#pricing" className="px-3 py-1.5 rounded-md hover:bg-gray-100 transition">
                Pricing
              </a>
            </li>
            <li>
              <a href="#faqs" className="px-3 py-1.5 rounded-md hover:bg-gray-100 transition">
                FAQs
              </a>
            </li>
          </ul>
        </div>

        {/* Buttons + Hamburger */}
        <div className="flex items-center gap-3">
          {/* Desktop Buttons */}
          <button
            onClick={() => navigate("/login")}
            className="hidden md:block px-4 py-2 border border-gray-300 rounded-lg cursor-pointer h-10 w-20 text-gray-500"
          >
            Log in
          </button>
          <button className="hidden md:block px-4 py-2 bg-black text-white rounded-lg cursor-pointer h-12 w-32">
            Download
          </button>

          {/* Mobile Hamburger / Close Arrow */}
          <button
            className="md:hidden ml-2 text-2xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <HiChevronUp /> : <HiMenu />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white px-6 py-4 space-y-4 text-gray-700">
          <ul className="space-y-2">
            <li>
              <a
                href="#features"
                className="block px-3 py-2 rounded-md hover:bg-gray-100 transition"
                onClick={() => setIsOpen(false)}
              >
                Features
              </a>
            </li>
            <li>
              <a
                href="#reviews"
                className="block px-3 py-2 rounded-md hover:bg-gray-100 transition"
                onClick={() => setIsOpen(false)}
              >
                Reviews
              </a>
            </li>
            <li>
              <a
                href="#pricing"
                className="block px-3 py-2 rounded-md hover:bg-gray-100 transition"
                onClick={() => setIsOpen(false)}
              >
                Pricing
              </a>
            </li>
            <li>
              <a
                href="#faqs"
                className="block px-3 py-2 rounded-md hover:bg-gray-100 transition"
                onClick={() => setIsOpen(false)}
              >
                FAQs
              </a>
            </li>
          </ul>

          {/* Mobile Buttons */}
          <div className="flex flex-col gap-2 mt-2">
            <button
              onClick={() => { navigate("/login"); setIsOpen(false); }}
              className="px-4 py-2 border border-gray-300 rounded-lg w-full"
            >
              Log in
            </button>
            <button className="px-4 py-2 bg-black text-white rounded-lg w-full mt-2">
              Download
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
