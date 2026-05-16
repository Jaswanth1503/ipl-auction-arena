"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {

  const [user, setUser] = useState<any>(null);

  const [showProfile, setShowProfile] =
    useState(false);

  const loadUser = () => {

    const storedUser =
      localStorage.getItem("ipl-user");

    if (storedUser) {

      setUser(JSON.parse(storedUser));

    } else {

      setUser(null);

    }

  };

  useEffect(() => {

    // INITIAL LOAD
    loadUser();

    // CUSTOM LOGIN EVENT
    window.addEventListener(
      "userChanged",
      loadUser
    );

    return () => {

      window.removeEventListener(
        "userChanged",
        loadUser
      );

    };

  }, []);

  const handleLogout = () => {

    localStorage.removeItem("ipl-user");

    setUser(null);

    setShowProfile(false);

    window.dispatchEvent(
      new Event("userChanged")
    );

    window.location.href = "/";

  };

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

          <Link
            href="/"
            className="hover:text-yellow-400 transition"
          >
            Home
          </Link>

          <Link
            href="/players"
            className="hover:text-yellow-400 transition"
          >
            Players
          </Link>

          <Link
            href="/history"
            className="hover:text-yellow-400 transition"
          >
            History
          </Link>

        </div>

        {/* RIGHT SIDE */}

        <div className="relative flex gap-4 items-center">

          {!user ? (

            <>
              <Link href="/login">

                <button className="px-5 py-2 border border-yellow-400 text-yellow-400 rounded-lg hover:bg-yellow-400 hover:text-black transition">

                  Login

                </button>

              </Link>

              <Link href="/signup">

                <button className="px-5 py-2 bg-yellow-400 text-black rounded-lg hover:bg-yellow-300 transition font-semibold">

                  Sign Up

                </button>

              </Link>
            </>

          ) : (

            <>

              {/* PROFILE BUTTON */}

              <button
                onClick={() =>
                  setShowProfile(!showProfile)
                }
                className="flex items-center gap-3 bg-yellow-400 text-black px-4 py-2 rounded-xl font-bold"
              >

                <div className="w-10 h-10 rounded-full bg-black text-yellow-400 flex items-center justify-center font-bold">

                  {user.username
                    ?.charAt(0)
                    .toUpperCase()}

                </div>

                <span>
                  {user.username}
                </span>

              </button>

              {/* PROFILE POPUP */}

              {showProfile && (

                <div className="absolute top-16 right-0 w-80 bg-[#020b45] border border-yellow-500 rounded-2xl p-6 shadow-2xl">

                  <div className="flex flex-col items-center">

                    <div className="w-24 h-24 rounded-full bg-yellow-400 text-black flex items-center justify-center text-4xl font-bold mb-4">

                      {user.username
                        ?.charAt(0)
                        .toUpperCase()}

                    </div>

                    <h2 className="text-2xl font-bold text-white">

                      {user.username}

                    </h2>

                    <p className="text-gray-300 mt-2">

                      {user.email}

                    </p>

                    <div className="w-full mt-6">

                      <button
                        onClick={handleLogout}
                        className="w-full bg-red-500 hover:bg-red-600 transition text-white py-3 rounded-xl font-bold"
                      >
                        Logout
                      </button>

                    </div>

                  </div>

                </div>

              )}

            </>

          )}

        </div>

      </div>

    </nav>

  );
}