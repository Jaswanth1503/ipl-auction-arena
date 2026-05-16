"use client";

import Link from "next/link";

export default function HeroSection() {

  return (

    <section
      className="relative h-screen bg-cover bg-center flex items-center justify-center"
      style={{
        backgroundImage: "url('/images/stadium.jpg')",
      }}
    >

      {/* DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* CONTENT */}
      <div className="relative z-10 text-center px-4">

        <h1 className="text-6xl md:text-8xl font-extrabold text-white">
          IPL <span className="text-yellow-400">AUCTION</span> ARENA
        </h1>

        <p className="text-gray-300 mt-6 text-xl max-w-2xl mx-auto">
          Build your dream IPL squad and battle with friends
          in real-time live auctions.
        </p>

        {/* BUTTONS */}
        <div className="mt-10 flex flex-col md:flex-row gap-6 justify-center">

          {/* CREATE ROOM */}
          <Link href="/create-room">

            <button className="px-8 py-4 bg-yellow-400 text-black text-lg rounded-xl font-bold hover:scale-105 transition">

              CREATE ROOM

            </button>

          </Link>

          {/* JOIN ROOM */}
          <Link href="/join-room">

            <button className="px-8 py-4 border border-yellow-400 text-yellow-400 text-lg rounded-xl font-bold hover:bg-yellow-400 hover:text-black transition">

              JOIN ROOM

            </button>

          </Link>

        </div>

      </div>

    </section>
  );
}