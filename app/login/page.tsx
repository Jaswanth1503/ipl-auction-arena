"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {

    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    // USER DATA
    const userData = {
      username: email.split("@")[0],
      email,
    };

    // SAVE USER
    localStorage.setItem(
      "ipl-user",
      JSON.stringify(userData)
    );

    // UPDATE NAVBAR INSTANTLY
    window.dispatchEvent(new Event("userChanged"));

    alert("Login Successful");

    router.push("/");
  };

  return (

    <main className="min-h-[calc(100vh-90px)] bg-black flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-md bg-[#020b45] border border-yellow-500 rounded-3xl p-6 md:p-10 text-white shadow-2xl">

        {/* TITLE */}
        <h1 className="text-4xl md:text-5xl font-bold mb-8 text-center">
          Login
        </h1>

        {/* FORM */}
        <div className="flex flex-col gap-5">

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-black border border-yellow-500 rounded-xl px-4 py-4 text-lg outline-none"
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="bg-black border border-yellow-500 rounded-xl px-4 py-4 text-lg outline-none"
          />

          <button
            onClick={handleLogin}
            className="bg-yellow-400 text-black py-4 rounded-xl text-xl font-bold hover:scale-105 transition-all duration-300"
          >
            LOGIN
          </button>

        </div>

      </div>

    </main>
  );
}