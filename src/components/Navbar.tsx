"use client";
import React from "react";

type NavbarProps = {
  active: string;
  onChange: (page: string) => void;
};

const Navbar: React.FC<NavbarProps> = ({ active, onChange }) => {
  const tabs = ["home", "messages", "help", "news"];

  return (
    <div className="flex justify-around border-t bg-gray-100">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={`flex-1 py-3 text-center ${
            active === tab ? "font-bold text-black" : "text-gray-600"
          }`}
        >
          {tab.charAt(0).toUpperCase() + tab.slice(1)}
        </button>
      ))}
    </div>
  );
};

export default Navbar;
