"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function LobbyPage() {

  const router = useRouter();

  const [auctionStarted, setAuctionStarted] = useState(false);

  const searchParams = useSearchParams();

  const roomCode = searchParams.get("room");

  const username =
    typeof window !== "undefined"
      ? localStorage.getItem("username")
      : "";

  return (

    <main className="min-h-screen bg-black text-white px-8 py-20">

      {/* TOP SECTION */}
      <div className="max-w-6xl mx-auto">

        {/* ROOM INFO */}
        <div className="bg-[#020B2A] border border-yellow-500/20 rounded-3xl p-8 flex items-center justify-between">

          <div>

            <h1 className="text-5xl font-bold mb-4">
              Auction Lobby
            </h1>

            <p className="text-2xl text-gray-400">
              Room Code:
              <span className="text-yellow-400 ml-3 font-bold">
                {roomCode}
              </span>
            </p>

          </div>

          {!auctionStarted && (
            <button
              onClick={() => {
                setAuctionStarted(true);
                router.push("/auction");
              }}
              className="bg-yellow-400 text-black px-8 py-4 rounded-2xl font-bold text-xl hover:bg-yellow-300 transition"
            >

              Start Auction

            </button>
          )}

        </div>

        {/* PLAYERS SECTION */}
        <div className="mt-12">

          <h2 className="text-4xl font-bold mb-8">
            Connected Players
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {/* PLAYER CARD */}
            <div className="bg-[#020B2A] border border-yellow-500/10 rounded-3xl p-6">

              <div className="flex items-center justify-between">

                <h3 className="text-3xl font-bold">
                  {username}
                </h3>

                <span className="bg-yellow-400 text-black px-4 py-2 rounded-xl font-bold">
                  HOST
                </span>

              </div>

              <p className="text-gray-400 mt-4 text-xl">
                Ready for Auction
              </p>

            </div>

          </div>

        </div>

      </div>

    </main>
  );
}