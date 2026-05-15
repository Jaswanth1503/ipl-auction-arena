"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateRoomPage() {

  const router = useRouter();

  const [username, setUsername] = useState("");

  const [loading, setLoading] = useState(false);

  async function createRoom() {

    if (!username) return;

    try {

      setLoading(true);

      const res = await fetch(
        "http://localhost:5000/api/create-room"
      );

      const data = await res.json();

      const roomCode = data.roomCode;

      localStorage.setItem("username", username);

      router.push(`/lobby?room=${roomCode}`);

    } catch (err) {

      console.log(err);

    } finally {

      setLoading(false);

    }
  }

  return (

    <main className="min-h-screen bg-black flex items-center justify-center px-6">

      <div className="bg-[#020B2A] border border-yellow-500/20 rounded-3xl p-10 w-full max-w-xl">

        <h1 className="text-5xl font-bold text-white mb-8">
          Create Auction Room
        </h1>

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-5 rounded-2xl bg-black border border-yellow-500/20 text-white outline-none mb-8"
        />

        <button
          onClick={createRoom}
          disabled={loading}
          className="w-full py-5 rounded-2xl bg-yellow-400 text-black font-bold text-2xl hover:bg-yellow-300 transition"
        >

          {loading ? "Creating..." : "Create Room"}

        </button>

      </div>

    </main>
  );
}