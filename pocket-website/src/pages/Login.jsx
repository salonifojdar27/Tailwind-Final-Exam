import React from "react";
import logo1 from "../assets/logo1.jpg";
import { Link } from "react-router-dom";

export default function Login() {
    return (
        <div className="min-h-screen flex flex-col items-center pt-14 bg-white px-4">

            {/* Logo */}
            <Link to="/" className="flex justify-center items-center gap-3">
                <img src={logo1} alt="logo" className="w-10 h-10 rounded-full" />
                <span className="text-xl font-semibold">Pocket</span>
            </Link>

            {/* Heading */}
            <h3 className="text-center mt-6 font-semibold text-2xl">
                Sign in to account
            </h3>

            {/* Sub text */}
            <p className="text-center mt-2 text-gray-500 text-lg">
                Don’t have an account?{" "}
                <Link to="/signup" className="text-cyan-500 cursor-pointer">
                    Sign up
                </Link>{" "}
                for a free trial.
            </p>

            {/* Login Card */}
            <div className="
                bg-white shadow-lg rounded-2xl p-8 mt-10 
                w-full max-w-md border border-gray-200
            ">

                {/* Email */}
                <label className="block font-medium text-gray-700 mb-1 mt-4">
                    Email address
                </label>
                <input
                    type="text"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:outline-blue-400"
                />

                {/* Password */}
                <label className="block font-medium text-gray-700 mb-1 mt-2">
                    Password
                </label>
                <input
                    type="password"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-6 focus:outline-blue-400"
                />

                {/* Button */}
                <button className="w-full bg-cyan-500 text-white py-2 rounded-lg font-medium hover:bg-cyan-600">
                    Sign in to account
                </button>
            </div>
        </div>
    );
}



