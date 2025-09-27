
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

import { Menu, X } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Utility: check active route
  const isActive = (path) =>
    location.pathname === path
      ? "text-black font-semibold after:w-full"
      : "text-gray-600 hover:text-black after:w-0 hover:after:w-full";

  return (
    <header className="w-full bg-white shadow-sm fixed top-0 left-0 z-50">
      <div className="container mx-auto flex items-center justify-between py-4 px-6">
        
        {/* Left Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <div className="bg-[#e49a2b] text-white font-bold rounded-full h-10 w-10 flex items-center justify-center">
            Jio
          </div>
          <span className="text-xl font-bold">Finance</span>
        </Link>

        {/* Center Nav (Desktop) */}
        <nav className="hidden md:flex space-x-8 font-medium relative">
          {[
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: "About", path: "/about" },
            { name: "Help", path: "/help" },
          ].map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`relative transition-all after:content-[''] after:absolute after:left-0 after:bottom-[-4px] after:h-[2px] after:bg-[#e49a2b] after:rounded after:transition-all ${isActive(
                item.path
              )}`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Right Button (Desktop) */}
        <button className="hidden md:block bg-[#e49a2b] text-black font-semibold px-6 py-2 rounded-full hover:bg-[#d1871f] transition">
          Get the app
        </button>

        {/* Mobile Hamburger */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg border-t animate-slideDown">
          <nav className="flex flex-col space-y-4 px-6 py-4 font-medium">
            {[
              { name: "Home", path: "/" },
              { name: "Products", path: "/products" },
              { name: "About", path: "/about" },
              { name: "Help", path: "/help" },
            ].map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-gray-700 hover:text-black ${
                  location.pathname === item.path ? "font-semibold" : ""
                }`}
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <button className="bg-[#e49a2b] text-black font-semibold px-6 py-2 rounded-full hover:bg-[#d1871f] transition">
              Get the app
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

