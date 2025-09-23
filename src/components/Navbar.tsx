"use client";
import React from "react";
import { Home, MessageSquare, HelpCircle, Newspaper } from "lucide-react";

type NavbarProps = {
  active: string;
  onChange: (page: string) => void;
  primaryColor?: string;
};

const Navbar: React.FC<NavbarProps> = ({ active, onChange, primaryColor = "#f59e0b" }) => {
  const tabs = [
    { id: "home", label: "Home", icon: Home },
    { id: "messages", label: "Chat", icon: MessageSquare },
    { id: "help", label: "Help", icon: HelpCircle },
    { id: "news", label: "News", icon: Newspaper },
  ];

  return (
    <div className="flex justify-around border-t border-dark-600 bg-dark-700/90 backdrop-blur-sm shadow-sm">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = active === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            className={`flex-1 py-3 px-2 flex flex-col items-center space-y-1 transition-all duration-200 relative group ${isActive ? "text-primary-500" : "text-gray-400 hover:text-gray-300"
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
              ? "bg-primary-500/20 scale-110"
              : "group-hover:bg-dark-600/50 group-hover:scale-105"
              }`}>
              <Icon
                className={`w-5 h-5 transition-colors duration-200 ${isActive ? "text-primary-500" : "text-gray-400 group-hover:text-gray-300"
                  }`}
                style={isActive ? { color: primaryColor } : {}}
              />
            </div>

            {/* Label */}
            <span className={`text-xs font-medium transition-all duration-200 ${isActive ? "font-semibold" : "text-gray-400 group-hover:text-gray-300"
              }`}
              style={isActive ? { color: primaryColor } : {}}
            >
              {tab.label}
            </span>

            {/* Ripple effect */}
            <div className="absolute inset-0 rounded-lg bg-dark-600/50 opacity-0 group-active:opacity-30 transition-opacity duration-150" />
          </button>
        );
      })}
    </div>
  );
};

export default Navbar;
