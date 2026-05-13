"use client";

import { useState } from "react";
import LoginModal from "./LoginModal";

export default function Navbar() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#0b1220]/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">

          {/* 🔰 Logo LEFT */}
          <div className="flex items-center gap-2">
            <img
              src="/assets/images/3D Sahaay logo with shield emblem.png"
              className="w-8"
              alt="Sahaay Logo"
            />
            <span className="text-xl font-semibold text-blue-400">
              Sahaay
            </span>
          </div>

          {/* 🔗 Menu */}
          <div className="flex gap-6 items-center text-gray-300">
            <a href="/">Home</a>
            <a href="/about">About</a>

            <button 
              onClick={() => setIsLoginOpen(true)}
              className="px-4 py-2 border border-blue-400 rounded-full hover:bg-blue-500/20 transition"
            >
              User Login
            </button>

            <button className="px-4 py-2 border border-blue-400 rounded-full hover:bg-blue-500/20 transition">
              Admin Login
            </button>
          </div>
        </div>
      </nav>

      {/* Login Modal */}
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </>
  );
}