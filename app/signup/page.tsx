"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignupPage() {

  const router = useRouter();

  const [username, setUsername] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");

  const [messageType, setMessageType] = useState<"success" | "error">("success");

  const handleSignup = () => {
    if (!username || !email || !password) {
      setMessageType("error");
      setMessage("Please fill all fields.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setMessageType("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    const userData = {
      username,
      email,
      password,
    };

    localStorage.setItem("ipl-user", JSON.stringify(userData));

    window.dispatchEvent(new Event("userChanged"));

    setMessageType("success");
    setMessage("Signup successful. Redirecting...");

    setTimeout(() => {
      router.push("/");
    }, 1000);
  };

  return (

    <main className="min-h-[calc(100vh-90px)] bg-black flex items-center justify-center px-4 py-10 text-white overflow-x-hidden">

      <div className="w-full max-w-md bg-[#020b45] border border-yellow-500 rounded-3xl p-6 md:p-10 shadow-2xl">

        {/* TITLE */}

        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center">

          Sign Up

        </h1>

        {message && (
          <div
            className={`mb-6 rounded-2xl px-4 py-4 text-center font-semibold ${
              messageType === "success"
                ? "bg-green-500 text-black"
                : "bg-red-500 text-white"
            }`}
          >
            {message}
          </div>
        )}

        {/* FORM */}

        <div className="flex flex-col gap-5">

          <input
            type="text"
            placeholder="Enter Username"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
            className="bg-black border border-yellow-500 rounded-xl px-4 py-4 text-lg outline-none"
          />

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            className="bg-black border border-yellow-500 rounded-xl px-4 py-4 text-lg outline-none"
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className="bg-black border border-yellow-500 rounded-xl px-4 py-4 text-lg outline-none"
          />

          <button
            onClick={handleSignup}
            className="bg-yellow-400 text-black py-4 rounded-xl text-xl font-bold hover:scale-105 transition-all duration-300"
          >
            SIGN UP
          </button>

        </div>

      </div>

    </main>

  );

}