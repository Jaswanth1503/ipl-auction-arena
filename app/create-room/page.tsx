"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const generateRoomCode = () => {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const numbers = "0123456789";
  let code = "";

  for (let i = 0; i < 3; i++) {
    code += letters.charAt(Math.floor(Math.random() * letters.length));
  }

  for (let i = 0; i < 3; i++) {
    code += numbers.charAt(Math.floor(Math.random() * numbers.length));
  }

  return code;
};

export default function CreateRoomPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [roomCode, setRoomCode] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");
  const [loading, setLoading] = useState(false);

  const inviteLink =
    roomCode && typeof window !== "undefined"
      ? `${window.location.origin}/join-room?room=${roomCode}`
      : "";

  const handleCreateRoom = () => {
    if (!username.trim()) {
      setMessageType("error");
      setMessage("Please enter your username to create a room.");
      return;
    }

    setLoading(true);
    setMessage("");

    setTimeout(() => {
      const generatedCode = generateRoomCode();
      setRoomCode(generatedCode);
      setMessageType("success");
      setMessage("Auction Room Created Successfully");
      setLoading(false);
      localStorage.setItem("username", username.trim());
    }, 800);
  };

  const handleCopyCode = async () => {
    if (!roomCode) return;
    await navigator.clipboard.writeText(roomCode);
    alert("Room code copied");
  };

  const handleCopyDiscord = async () => {
    if (!roomCode) return;
    const discordMessage = `🏏 Join My IPL Auction Room!\n\nRoom Code: ${roomCode}\n\nJoin Here:\n${inviteLink}`;
    await navigator.clipboard.writeText(discordMessage);
    alert("Discord invite copied");
  };

  const handleShareWhatsApp = () => {
    if (!roomCode) return;
    const messageText = encodeURIComponent(
      `🏏 Join My IPL Auction Room!\n\nRoom Code: ${roomCode}\n\nJoin Here:\n${inviteLink}`
    );
    window.open(`https://wa.me/?text=${messageText}`, "_blank");
  };

  return (
    <main className="min-h-[calc(100vh-90px)] bg-gradient-to-b from-[#020812] via-[#03061a] to-[#05070f] text-white py-10 px-4">
      <div className="mx-auto w-full max-w-3xl rounded-[32px] border border-yellow-500/20 bg-[#040b22]/90 p-8 shadow-[0_0_120px_rgba(255,189,46,0.12)] backdrop-blur-xl sm:p-10">
        <div className="mb-8 rounded-[28px] border border-yellow-500/30 bg-[#020818]/90 p-8 shadow-[inset_0_0_40px_rgba(255,189,46,0.08)] sm:p-10">
          <h1 className="text-4xl font-black tracking-[0.2em] text-white sm:text-5xl">
            Create Auction Room
          </h1>
          <p className="mt-4 max-w-2xl text-sm text-gray-300 sm:text-base">
            Launch a premium IPL Auction Room instantly. Enter your username and get a unique room code to share with friends.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[28px] border border-yellow-500/20 bg-[#031126]/95 p-6 shadow-[0_0_60px_rgba(255,189,46,0.08)] sm:p-8">
            <label className="text-sm font-semibold uppercase tracking-[0.3em] text-yellow-300">
              Username
            </label>
            <input
              type="text"
              placeholder="Enter Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="mt-3 w-full rounded-3xl border border-yellow-500/20 bg-[#020714] px-5 py-4 text-lg text-white outline-none transition focus:border-yellow-400 focus:ring-2 focus:ring-yellow-300/20"
            />

            <button
              onClick={handleCreateRoom}
              disabled={loading}
              className="mt-6 inline-flex w-full items-center justify-center rounded-3xl bg-yellow-400 px-6 py-4 text-lg font-bold uppercase tracking-[0.15em] text-black transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <span className="flex items-center gap-3">
                  <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-black border-t-transparent"></span>
                  Creating...
                </span>
              ) : (
                "Create Room"
              )}
            </button>

            {message && (
              <div
                className={`mt-5 rounded-3xl border px-5 py-4 text-center font-semibold ${
                  messageType === "success"
                    ? "border-emerald-400/40 bg-emerald-500/10 text-emerald-300"
                    : "border-red-400/40 bg-red-500/10 text-red-300"
                }`}
              >
                {message}
              </div>
            )}
          </div>

          <div className="space-y-6 rounded-[28px] border border-yellow-500/20 bg-[#031126]/95 p-6 shadow-[0_0_60px_rgba(255,189,46,0.08)] sm:p-8">
            <div className="rounded-3xl border border-yellow-400/20 bg-[#020714] p-6 text-center shadow-[inset_0_0_35px_rgba(255,189,46,0.08)]">
              <p className="text-sm uppercase tracking-[0.3em] text-yellow-300">
                Room Code
              </p>
              <p className="mt-4 text-5xl font-black tracking-[0.2em] text-white">
                {roomCode || "------"}
              </p>
              <p className="mt-4 text-sm text-gray-400">
                {roomCode
                  ? "Share this code with players to join your auction room."
                  : "Create a room to generate your unique room code."}
              </p>
            </div>

            <div className="grid gap-4">
              <button
                onClick={handleCopyCode}
                disabled={!roomCode}
                className="rounded-3xl bg-yellow-400 px-5 py-4 text-lg font-bold uppercase tracking-[0.15em] text-black transition hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                Copy Code
              </button>
              <button
                onClick={handleShareWhatsApp}
                disabled={!roomCode}
                className="rounded-3xl bg-[#25d366] px-5 py-4 text-lg font-bold uppercase tracking-[0.15em] text-black transition hover:bg-[#20b859] disabled:cursor-not-allowed disabled:opacity-60"
              >
                Share on WhatsApp
              </button>
              <button
                onClick={handleCopyDiscord}
                disabled={!roomCode}
                className="rounded-3xl bg-[#5865f2] px-5 py-4 text-lg font-bold uppercase tracking-[0.15em] text-white transition hover:bg-[#4752c4] disabled:cursor-not-allowed disabled:opacity-60"
              >
                Share on Discord
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
