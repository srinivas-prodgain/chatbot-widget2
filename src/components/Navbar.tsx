"use client";
import React from "react";
import { Home, MessageSquare, HelpCircle, Newspaper } from "lucide-react";

type NavbarProps = {
  active: string;
  onChange: (page: string) => void;
  primaryColor?: string;
};

const Navbar: React.FC<NavbarProps> = ({ active, onChange, primaryColor = "#2563eb" }) => {
  const tabs = [
    { id: "home", label: "Home", icon: Home },
    { id: "messages", label: "Chat", icon: MessageSquare },
    { id: "help", label: "Help", icon: HelpCircle },
    { id: "news", label: "News", icon: Newspaper },
  ];

  return (
    <div className="flex justify-around border-t bg-white/90 backdrop-blur-sm shadow-sm">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = active === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`flex-1 py-3 px-2 flex flex-col items-center space-y-1 transition-all duration-200 relative group ${isActive ? "text-blue-600" : "text-gray-500 hover:text-gray-700"
              }`}
          >
            {/* Active indicator */}
            {isActive && (
              <div
                className="absolute top-0 left-1/2 transform -translate-x-1/2 w-8 h-0.5 rounded-full transition-all duration-300"
                style={{ backgroundColor: primaryColor }}
              />
            )}

            {/* Icon */}
            <div className={`p-1 rounded-lg transition-all duration-200 ${isActive
              ? "bg-blue-50 scale-110"
              : "group-hover:bg-gray-50 group-hover:scale-105"
              }`}>
              <Icon
                className={`w-5 h-5 transition-colors duration-200 ${isActive ? "text-blue-600" : "text-gray-500 group-hover:text-gray-700"
                  }`}
              />
            </div>

            {/* Label */}
            <span className={`text-xs font-medium transition-all duration-200 ${isActive ? "text-blue-600 font-semibold" : "text-gray-500 group-hover:text-gray-700"
              }`}>
              {tab.label}
            </span>

            {/* Ripple effect */}
            <div className="absolute inset-0 rounded-lg bg-gray-100 opacity-0 group-active:opacity-30 transition-opacity duration-150" />
          </button>
        );
      })}
    </div>
  );
};

export default Navbar;
