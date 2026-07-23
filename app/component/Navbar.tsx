"use client";

import { useScrollDirection } from "@/hooks/useScrollDirection";

export default function Navbar() {
  const showNavbar = useScrollDirection();

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 shadow-md transition-transform duration-300 ${
        showNavbar ? "translate-y-0" : "-translate-y-full"
      }`}
      style={{ backgroundColor: "#3F3F3F" }} // abu-abu gelap sebagai base
    >
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <span
          className="font-bold text-lg"
          style={{ color: "#C6F10E" }} // logo pakai warna lime
        >
          Logo
        </span>
        <ul className="flex gap-6">
          <li className="text-gray-300 hover:text-[#C6F10E] transition-colors cursor-pointer">
            Home
          </li>
          <li className="text-gray-300 hover:text-[#C6F10E] transition-colors cursor-pointer">
            About
          </li>
          <li className="text-gray-300 hover:text-[#C6F10E] transition-colors cursor-pointer">
            Contact
          </li>
        </ul>
      </div>
    </nav>
  );
}