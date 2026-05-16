"use client";

import { useEffect, useState } from "react";

export default function AuctionPage() {

  const players = [

    {
      name: "Virat Kohli",
      role: "Batsman",
      team: "RCB",
      image:
        "https://documents.iplt20.com/ipl/IPLHeadshot2024/2.png",
      price: 2.0,
    },

    {
      name: "MS Dhoni",
      role: "Wicket Keeper",
      team: "CSK",
      image:
        "https://documents.iplt20.com/ipl/IPLHeadshot2024/57.png",
      price: 1.5,
    },

    {
      name: "Rohit Sharma",
      role: "Batsman",
      team: "MI",
      image:
        "https://documents.iplt20.com/ipl/IPLHeadshot2024/6.png",
      price: 2.0,
    },

    {
      name: "Jasprit Bumrah",
      role: "Bowler",
      team: "MI",
      image:
        "https://documents.iplt20.com/ipl/IPLHeadshot2024/9.png",
      price: 2.0,
    },

  ];

  const teams = [

    {
      name: "MI",
      logo: "/logos/mi.png",
    },

    {
      name: "CSK",
      logo: "/logos/csk.png",
    },

    {
      name: "RCB",
      logo: "/logos/rcb.png",
    },

    {
      name: "KKR",
      logo: "/logos/kkr.png",
    },

    {
      name: "SRH",
      logo: "/logos/srh.png",
    },

    {
      name: "RR",
      logo: "/logos/rr.png",
    },

  ];

  const [playerIndex, setPlayerIndex] = useState(0);

  const [currentBid, setCurrentBid] = useState(
    players[0].price
  );

  const [highestBidder, setHighestBidder] =
    useState("");

  const [highestBidderLogo, setHighestBidderLogo] =
    useState("");

  const [timeLeft, setTimeLeft] = useState(12);

  const [purse] = useState(80);

  const [showSoldAnimation, setShowSoldAnimation] =
    useState(false);

  const [soldText, setSoldText] = useState("");

  const [chatInput, setChatInput] = useState("");

  const [chatMessages, setChatMessages] = useState([
    {
      user: "RohitFan99",
      message: "Big bid incoming 🔥",
    },

    {
      user: "CSKMaster",
      message: "Dhoni for 10Cr 😍",
    },
  ]);

  const [soldPlayers, setSoldPlayers] = useState([
    "Virat Kohli sold to RCB for ₹21 Cr",
    "Pant sold to LSG for ₹18 Cr",
    "Gill sold to GT for ₹16 Cr",
  ]);

  const [mySquad, setMySquad] = useState<string[]>([]);

  const currentPlayer = players[playerIndex];

  useEffect(() => {

    if (timeLeft <= 0) return;

    const timer = setInterval(() => {

      setTimeLeft((prev) => prev - 1);

    }, 1000);

    return () => clearInterval(timer);

  }, [timeLeft]);

  useEffect(() => {

    if (timeLeft === 0) {

      if (highestBidder) {

        const soldMessage =
          `${currentPlayer.name} SOLD TO ${highestBidder} FOR ₹${currentBid.toFixed(2)} Cr`;

        setSoldText(soldMessage);

        setSoldPlayers((prev) => [
          soldMessage,
          ...prev,
        ]);

        if (highestBidder === "You") {
          setMySquad((prev) => [
            `${currentPlayer.name} - ₹${currentBid.toFixed(2)} Cr`,
            ...prev,
          ]);
        }

        setShowSoldAnimation(true);

        setTimeout(() => {

          setShowSoldAnimation(false);

          nextPlayer();

        }, 2500);

      } else {

        nextPlayer();

      }

    }

  }, [timeLeft]);

  const handleBid = (amount: number) => {

    setCurrentBid((prev) => prev + amount);

    setHighestBidder("You");

    setHighestBidderLogo("");

    setTimeLeft(12);

  };

  const nextPlayer = () => {

    const next =
      playerIndex === players.length - 1
        ? 0
        : playerIndex + 1;

    setPlayerIndex(next);

    setCurrentBid(players[next].price);

    setTimeLeft(12);

    setHighestBidder("");

    setHighestBidderLogo("");

  };

  const sendMessage = () => {

    if (!chatInput.trim()) return;

    setChatMessages((prev) => [
      ...prev,
      {
        user: "You",
        message: chatInput,
      },
    ]);

    setChatInput("");

  };

  return (

    <div className="min-h-screen bg-black text-white p-4 overflow-x-hidden">

      {/* SOLD ANIMATION */}

      {showSoldAnimation && (

        <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center">

          <div className="text-center animate-pulse">

            <h1 className="text-yellow-400 text-8xl font-black mb-6">
              SOLD
            </h1>

            <p className="text-white text-4xl font-bold">
              {soldText}
            </p>

          </div>

        </div>

      )}

      {/* TOP */}

      <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4 mb-6">

        <div>

          <h1 className="text-4xl md:text-6xl font-bold">
            IPL Auction Room
          </h1>

          <p className="text-gray-400 mt-2 text-lg">
            Room Code: ABCD12
          </p>

        </div>

        <div className="bg-yellow-400 text-black px-6 py-4 rounded-2xl font-bold text-2xl">
          Purse: ₹{purse.toFixed(2)} Cr
        </div>

      </div>

      {/* MAIN GRID */}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

        {/* LEFT SIDE */}

        <div className="xl:col-span-2 flex flex-col gap-6">

          {/* PLAYER PANEL */}

          <div className="bg-[#020b45] border border-yellow-500 rounded-3xl p-4 md:p-6">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* IMAGE */}

              <div className="bg-black rounded-3xl flex items-center justify-center p-4">

                <img
                  src={currentPlayer.image}
                  alt={currentPlayer.name}
                  className="max-w-[320px] w-full max-h-[320px] object-contain"
                />

              </div>

              {/* DETAILS */}

              <div className="flex flex-col justify-center">

                <h2 className="text-4xl md:text-6xl font-bold mb-4">
                  {currentPlayer.name}
                </h2>

                <p className="text-gray-400 text-2xl mb-6">
                  {currentPlayer.role} • {currentPlayer.team}
                </p>

                <div className="mb-6">

                  <p className="text-gray-400 text-2xl">
                    Current Bid
                  </p>

                  <h3 className="text-5xl md:text-7xl font-bold text-yellow-400">
                    ₹{currentBid.toFixed(2)} Cr
                  </h3>

                </div>

                {/* HIGHEST BIDDER */}

                <div className="mb-6">

                  <p className="text-gray-400 text-2xl">
                    Highest Bidder
                  </p>

                  {highestBidder ? (

                    <div className="flex items-center gap-4 mt-3">

                      {highestBidderLogo ? (
                        <img
                          src={highestBidderLogo}
                          alt="team-logo"
                          className="w-16 h-16 object-contain"
                        />
                      ) : (
                        <div className="w-16 h-16 rounded-full bg-yellow-400 text-black flex items-center justify-center text-xl font-bold">
                          Y
                        </div>
                      )}

                      <h3 className="text-4xl font-bold text-green-400">
                        {highestBidder}
                      </h3>

                    </div>

                  ) : (

                    <p className="text-3xl text-gray-500 mt-3">
                      No Bids Yet
                    </p>

                  )}

                </div>

                {/* TIMER */}

                <div className="mb-6">

                  <p className="text-gray-400 text-2xl">
                    Time Left
                  </p>

                  <h3 className="text-5xl font-bold text-red-500">
                    {timeLeft}s
                  </h3>

                </div>

              </div>

            </div>

            {/* BID BUTTONS */}
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mt-6">

              <button
                onClick={() => handleBid(0.25)}
                className="bg-yellow-400 text-black font-bold py-4 rounded-2xl text-xl"
              >
                +25L
              </button>

              <button
                onClick={() => handleBid(0.5)}
                className="bg-yellow-400 text-black font-bold py-4 rounded-2xl text-xl"
              >
                +50L
              </button>

              <button
                onClick={() => handleBid(0.75)}
                disabled={currentBid < 5}
                className={`font-bold py-4 rounded-2xl text-xl ${
                  currentBid >= 5
                    ? "bg-yellow-400 text-black"
                    : "bg-gray-700 text-gray-400"
                }`}
              >
                +75L
              </button>

              <button
                onClick={() => handleBid(1)}
                disabled={currentBid < 5}
                className={`font-bold py-4 rounded-2xl text-xl ${
                  currentBid >= 5
                    ? "bg-green-500 text-black"
                    : "bg-gray-700 text-gray-400"
                }`}
              >
                +1Cr
              </button>

              <button
                onClick={nextPlayer}
                className="bg-red-500 text-white font-bold py-4 rounded-2xl text-xl"
              >
                SKIP
              </button>

              <button
                onClick={nextPlayer}
                className="bg-white text-black font-bold py-4 rounded-2xl text-xl"
              >
                NEXT
              </button>

            </div>

          </div>

          {/* LIVE CHAT BELOW BID PANEL */}

          <div className="bg-[#020b45] border border-yellow-500 rounded-3xl p-6">

            <h2 className="text-4xl font-bold mb-6">
              Live Chat
            </h2>

            <div className="space-y-4 h-[300px] overflow-y-auto pr-2">

              {chatMessages.map((msg, index) => (

                <div
                  key={index}
                  className="bg-black rounded-2xl p-4"
                >

                  <p className="text-yellow-400 font-bold">
                    {msg.user}
                  </p>

                  <p className="text-white text-xl">
                    {msg.message}
                  </p>

                </div>

              ))}

            </div>

            {/* CHAT INPUT */}

            <div className="flex gap-4 mt-6">

              <input
                type="text"
                placeholder="Type message..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-1 bg-black border border-yellow-500 rounded-2xl px-5 py-4 text-white outline-none"
              />

              <button
                onClick={sendMessage}
                className="bg-yellow-400 text-black px-8 rounded-2xl font-bold"
              >
                Send
              </button>

            </div>

          </div>

        </div>

        {/* RIGHT SIDE */}

        <div className="flex flex-col gap-6">

          {/* IPL LIVE */}

          <div className="bg-[#020b45] border border-yellow-500 rounded-3xl p-6">

            <h2 className="text-4xl font-bold mb-6">
              IPL 2026 Live
            </h2>

            <div className="space-y-4">

              <div className="bg-black p-4 rounded-2xl">

                <p className="text-yellow-400 font-bold">
                  CSK vs MI
                </p>

                <p className="text-xl">
                  CSK - 187/4 (18.2)
                </p>

              </div>

              <div className="bg-black p-4 rounded-2xl">

                <p className="text-yellow-400 font-bold">
                  RCB vs KKR
                </p>

                <p className="text-xl">
                  RCB - 165/6 (17.0)
                </p>

              </div>

            </div>

          </div>

          {/* SOLD PLAYERS */}

          <div className="bg-[#020b45] border border-yellow-500 rounded-3xl p-6 max-h-[500px] overflow-y-auto">

            <h2 className="text-4xl font-bold mb-6">
              Final Sold Players
            </h2>

            <div className="space-y-4">

              {soldPlayers.map((player, index) => (

                <div
                  key={index}
                  className="bg-black rounded-2xl p-4 text-yellow-400 font-bold"
                >
                  {player}
                </div>

              ))}

            </div>

          </div>

          {/* MY SQUAD */}
          <div className="bg-[#020b45] border border-yellow-500 rounded-3xl p-6 max-h-[400px] overflow-y-auto">

            <h2 className="text-4xl font-bold mb-6">
              My Squad
            </h2>

            <div className="space-y-4">
              {mySquad.length === 0 ? (
                <p className="text-gray-400">
                  No players purchased yet.
                </p>
              ) : (
                mySquad.map((player, index) => (
                  <div
                    key={index}
                    className="bg-black rounded-2xl p-4 text-white"
                  >
                    {player}
                  </div>
                ))
              )}
            </div>

          </div>

        </div>

      </div>

    </div>

  );

}