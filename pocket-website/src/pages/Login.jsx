// import React from 'react'
// import logo1 from "../assets/logo1.jpg"
// const Login = () => {
//     return (
//         <div>
//             <div className="flex items-center gap-3">
//                 <img src={logo1} alt="logo" className="w-9 h-9 rounded-full" />
//                 <span className="text-xl font-semibold">Pocket</span>
//             </div>
//             <h3>Sign in to account</h3>
//             <p>Don't have an account? Sign up for a free trial</p>
//         </div>
//     )
// }

// export default Login


// import React from "react";
// import logo1 from "../assets/logo1.jpg";
// import { Link } from "react-router-dom";

// export default function Logo() {
//     return (
//         <div className="min-h-screen flex flex-col items-center pt-14 bg-white relative">

//             {/* Logo */}
//             <Link to="/" className="flex justify-center items-center gap-3">
//                 <img src={logo1} alt="logo" className="w-10 h-10 rounded-full" />
//                 <span className="text-xl font-semibold">Pocket</span>
//             </Link>

//             {/* Heading */}
//             <h3 className="text-center mt-6 font-semibold text-2xl">
//                 Sign in to account
//             </h3>

//             {/* Sub text */}
//             <p className="text-center mt-2 text-gray-500 text-lg">
//                 Don’t have an account?{" "}
//                 <span className="text-blue-500 cursor-pointer">Sign up</span> for a free trial.
//             </p>

//             {/* CARD */}
//             <div className="bg-white shadow-lg rounded-2xl p-10 mt-18 w-140 h-100 relative z-10 border border-gray-200">

//                 {/* Email */}
//                 <label className="block text-left font-medium text-gray-700 mb-1 mt-9">
//                     Email address
//                 </label>
//                 <input
//                     type="text"
//                     className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:outline-blue-400"
//                 />

//                 {/* Password */}
//                 <label className="block text-left font-medium text-gray-700 mb-1 mt-2">
//                     Password
//                 </label>
//                 <input
//                     type="password"
//                     className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-6 focus:outline-blue-400"
//                 />

//                 {/* Button */}
//                 <button className="w-full bg-cyan-500 text-white py-2 rounded-lg font-medium hover:bg-cyan-600 mt-2">
//                     Sign in to account
//                 </button>
//             </div>
//         </div>
//     );
// }


import React from "react";
import logo1 from "../assets/logo1.jpg";
import { Link } from "react-router-dom";

export default function Login() {
    return (
        <div className="min-h-screen flex flex-col items-center pt-14 bg-white relative">

            <Link to="/" className="flex justify-center items-center gap-3">
                <img src={logo1} alt="logo" className="w-10 h-10 rounded-full" />
                <span className="text-xl font-semibold">Pocket</span>
            </Link>

            <h3 className="text-center mt-6 font-semibold text-2xl">
                Sign in to account
            </h3>

            <p className="text-center mt-2 text-gray-500 text-lg">
                Don’t have an account?{" "}
                <Link to="/signup" className="text-cyan-500 cursor-pointer">
                    Sign up
                </Link>{" "}
                for a free trial.
            </p>

            <div className="bg-white shadow-lg rounded-2xl p-10 mt-18 w-140 h-100 relative z-10 border border-gray-200">

                <label className="block text-left font-medium text-gray-700 mb-1 mt-9">
                    Email address
                </label>
                <input
                    type="text"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:outline-blue-400"
                />

                <label className="block text-left font-medium text-gray-700 mb-1 mt-2">
                    Password
                </label>
                <input
                    type="password"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-6 focus:outline-blue-400"
                />

                <button className="w-full bg-cyan-500 text-white py-2 rounded-lg font-medium hover:bg-cyan-600 mt-2">
                    Sign in to account
                </button>
            </div>
        </div>
    );
}


