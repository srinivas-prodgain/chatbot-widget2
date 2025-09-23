"use client";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Section from "../components/Section";
import { MessageCircle } from "lucide-react";

export default function Page() {
  const [page, setPage] = useState("home");
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative w-full h-full">
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="absolute bottom-4 right-4 w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-md hover:bg-blue-700"
        >
          <MessageCircle className="w-5 h-5" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-full h-full rounded-xl bg-slate-50 shadow-lg flex flex-col">
          <Section page={page} />
          <Navbar active={page} onChange={setPage} />
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-2 right-2 text-gray-500 hover:text-black"
          >
            ✖
          </button>
        </div>
      )}
    </div>
  );
}
