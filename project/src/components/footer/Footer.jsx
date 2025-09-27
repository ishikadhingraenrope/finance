
import React from "react";
import { Link } from "react-router-dom";
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t py-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* JioFinance Info */}
        <div>
          <h3 className="font-bold text-lg mb-3">JioFinance</h3>
          <p className="text-sm text-gray-600">
            CIN: U64990MH2024PLC430743 <br />
            SEBI Registered as Investment Adviser <br />
            Registration Number: INA000019938
          </p>
        </div>

        {/* General Links */}
        <div>
          <h3 className="font-bold text-lg mb-3">General</h3>
          <ul className="space-y-2 text-gray-600 text-sm">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About us</Link></li>
            <li><Link to="/help">Help and support</Link></li>
            <li><Link to="/contact">Contact us</Link></li>
          </ul>
        </div>

        {/* Corporate Address */}
        <div>
          <h3 className="font-bold text-lg mb-3">Corporate Address</h3>
          <p className="text-sm text-gray-600">
            Registered office: 1st floor, Building 4NA, Maker Maxity,
            Bandra Kurla Complex, Bandra East, Mumbai 400 051, <br />
            Tel: 022 3555 4094
          </p>
        </div>

        {/* Connect & App */}
        <div>
          <h3 className="font-bold text-lg mb-3">Connect with us</h3>
          <div className="flex space-x-3 mb-4">
            <a href="#"><Facebook className="text-[#e49a2b] w-6 h-6" /></a>
            <a href="#"><Instagram className="text-[#e49a2b] w-6 h-6" /></a>
            <a href="#"><Youtube className="text-[#e49a2b] w-6 h-6" /></a>
            <a href="#"><Twitter className="text-[#e49a2b] w-6 h-6" /></a>
            <a href="#"><Linkedin className="text-[#e49a2b] w-6 h-6" /></a>
          </div>
          <h3 className="font-bold text-lg mb-3">Get the app</h3>
          <div className="flex space-x-3">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Google Play"
              className="h-10"
            />
            <img
              src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
              alt="App Store"
              className="h-10"
            />
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="max-w-7xl mx-auto px-6 mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-600">
        {/* Left Section */}
        {/* <div>
          <h3 className="font-bold mb-2">Disclosures</h3>
          <ul className="space-y-1">
            <li><Link to="/partners">Our partners</Link></li>
            <li><Link to="/grievance">Grievance redressal</Link></li>
          </ul>
        </div> */}

        {/* Right Section */}
        {/* <div>
          <h3 className="font-bold mb-2">Legal</h3>
          <ul className="space-y-1">
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms & Conditions</Link></li>
            <li><Link to="/investors">Investor Relations</Link></li>
            <li><Link to="/directors">Board of Directors</Link></li>
          </ul>
        </div> */}
      </div>

      {/* Copyright */}
      <div className="text-center text-xs text-gray-500 mt-6">
        © {new Date().getFullYear()} Jio Finance Platform and Service Ltd. All Rights Reserved.
      </div>
    </footer>
  );
}

