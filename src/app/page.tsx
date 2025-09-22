"use client";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Section from "../components/Section";
import { MessageCircle } from "lucide-react"; // nice icon library

export default function Page() {
  const [page, setPage] = useState("home");
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-gray-50">
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center shadow-lg hover:bg-blue-700 transition"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      )}

      {/* Chat Widget */}
      {isOpen && (
        <div className="fixed bottom-20 right-6 w-[350px] h-[500px] rounded-xl shadow-xl bg-white flex flex-col">
          <Section page={page} />
          <Navbar active={page} onChange={setPage} />

          {/* Close Button */}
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
