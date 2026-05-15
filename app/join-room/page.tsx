"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function JoinRoomPage() {

  const router = useRouter();

  const [username, setUsername] = useState("");

  const [roomCode, setRoomCode] = useState("");

  function joinRoom() {

    if (!username || !roomCode) return;

    localStorage.setItem("username", username);

    router.push(`/lobby?room=${roomCode}`);
  }

  return (

    <main className="min-h-screen bg-black flex items-center justify-center px-6">

      <div className="bg-[#020B2A] border border-yellow-500/20 rounded-3xl p-10 w-full max-w-xl">

        <h1 className="text-5xl font-bold text-white mb-8">
          Join Auction Room
        </h1>

        {/* USERNAME */}
        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-5 rounded-2xl bg-black border border-yellow-500/20 text-white outline-none mb-6"
        />

        {/* ROOM CODE */}
        <input
          type="text"
          placeholder="Enter Room Code"
          value={roomCode}
          onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
          className="w-full p-5 rounded-2xl bg-black border border-yellow-500/20 text-white outline-none mb-8"
        />

        {/* BUTTON */}
        <button
          onClick={joinRoom}
          className="w-full py-5 rounded-2xl bg-yellow-400 text-black font-bold text-2xl hover:bg-yellow-300 transition"
        >

          Join Room

        </button>

      </div>

    </main>
  );
}