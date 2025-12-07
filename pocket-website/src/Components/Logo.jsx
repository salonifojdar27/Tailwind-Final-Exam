import React from "react";
import logo1 from "../assets/logo1.jpg"; // or .svg

export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <img src={logo1} alt="logo" className="w-9 h-9 rounded-full" />
      <span className="text-xl font-semibold">Pocket</span>
    </div>
  );
}