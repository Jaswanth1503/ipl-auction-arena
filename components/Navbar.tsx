"use client";

import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="w-full fixed top-0 z-50 bg-black/40 backdrop-blur-md border-b border-yellow-500/20">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LEFT SIDE */}
        <div className="flex items-center gap-3">

          <Image
            src="/logos/ipl-logo.png"
            alt="IPL Logo"
            width={45}
            height={45}
          />

          <h1 className="text-2xl font-bold text-yellow-400">
            IPL AUCTION ARENA
          </h1>

        </div>

        {/* CENTER LINKS */}
        <div className="hidden md:flex items-center gap-8 text-white">

          <a href="#" className="hover:text-yellow-400 transition">
            Home
          </a>

          <a href="#" className="hover:text-yellow-400 transition">
            Players
          </a>

          <a href="#" className="hover:text-yellow-400 transition">
            Leaderboard
          </a>

          <a href="#" className="hover:text-yellow-400 transition">
            Rules
          </a>

        </div>

        {/* RIGHT SIDE BUTTONS */}
        <div className="flex gap-4">

          <button className="px-5 py-2 border border-yellow-400 text-yellow-400 rounded-lg hover:bg-yellow-400 hover:text-black transition">
            Login
          </button>

          <button className="px-5 py-2 bg-yellow-400 text-black rounded-lg hover:bg-yellow-300 transition font-semibold">
            Sign Up
          </button>

        </div>

      </div>

    </nav>
  );
}