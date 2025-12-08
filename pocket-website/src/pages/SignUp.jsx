import React from "react";
import logo1 from "../assets/logo1.jpg";
import { Link } from "react-router-dom";

export default function SignUp() {
    return (
        <div className="min-h-screen flex flex-col items-center pt-14 pb-20 bg-white px-4">

            {/* Logo */}
            <Link to="/" className="flex justify-center items-center gap-3">
                <img src={logo1} alt="logo" className="w-10 h-10 rounded-full" />
                <span className="text-xl font-semibold">Pocket</span>
            </Link>

            {/* Heading */}
            <h3 className="text-center mt-6 font-semibold text-2xl">
                Sign up for an account
            </h3>

            {/* Sub text */}
            <p className="text-center mt-2 text-gray-500 text-lg">
                Already registered?{" "}
                <Link to="/login" className="text-cyan-500 cursor-pointer">
                    Sign in
                </Link>{" "}
                to your account.
            </p>

            {/* Card */}
            <div className="
                bg-white shadow-lg rounded-2xl p-8 mt-12
                w-full max-w-md border border-gray-200
            ">

                {/* First + Last Name */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <div>
                        <label className="block font-medium text-gray-700 mb-1">First name</label>
                        <input
                            type="text"
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-blue-400"
                        />
                    </div>

                    <div>
                        <label className="block font-medium text-gray-700 mb-1">Last name</label>
                        <input
                            type="text"
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-blue-400"
                        />
                    </div>
                </div>

                {/* Email */}
                <label className="block font-medium text-gray-700 mb-1">
                    Email address
                </label>
                <input
                    type="text"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:outline-blue-400"
                />

                {/* Password */}
                <label className="block font-medium text-gray-700 mb-1">
                    Password
                </label>
                <input
                    type="password"
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 focus:outline-blue-400"
                />

                {/* Dropdown */}
                <label className="block font-medium text-gray-700 mb-1">
                    How did you hear about us?
                </label>
                <select className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-6 focus:outline-blue-400">
                    <option>AltaVista search</option>
                    <option>Google</option>
                    <option>YouTube</option>
                    <option>Instagram</option>
                </select>

                {/* Button */}
                <button className="w-full bg-cyan-500 text-white py-2 rounded-lg font-medium hover:bg-cyan-600">
                    Get started today
                </button>
            </div>
        </div>
    );
}
