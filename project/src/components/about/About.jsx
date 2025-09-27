import React from 'react';
import about from "/about.png";
export default function AboutUsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-30">
      {/* About Us section */}
      <div className="flex flex-col md:flex-row items-start md:space-x-8 mb-10">
        <div className="w-full md:w-1/2">
          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Jio Finance Platform and Service Limited</h1>
        </div>
        <div className="w-full md:w-1/2 mt-4 md:mt-0">
          {/* Description */}
          <p className="text-lg text-gray-700">
            Jio Finance Platform and Service Limited (JFPSL) is the digital arm of the JioFinance ecosystem. We’re a dedicated entity created to empower every Indian with seamless access to trusted, secure, and simplified financial services.
          </p>
        </div>
      </div>
      
      {/* Image section */}
      <div className="w-full">
        <img
          src={about}
          alt="Jio Finance About Us"
          className="rounded-3xl shadow-lg w-full object-cover h-auto"
        />
      </div>
    </div>
  );
}