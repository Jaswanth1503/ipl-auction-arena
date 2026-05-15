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

  const [playerIndex, setPlayerIndex] = useState(0);

  const [currentBid, setCurrentBid] = useState(
    players[0].price
  );

  const [highestBidder, setHighestBidder] =
    useState("MI");

  const [timeLeft, setTimeLeft] = useState(12);

  const [purse] = useState(80);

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
    "Bumrah sold to MI for ₹15 Cr",
  ]);

  const [mySquad] = useState([
    {
      name: "Rohit Sharma",
      price: "2",
    },

    {
      name: "Bumrah",
      price: "2",
    },
  ]);

  const currentPlayer = players[playerIndex];

  useEffect(() => {

    if (timeLeft <= 0) return;

    const timer = setInterval(() => {

      setTimeLeft((prev) => prev - 1);

    }, 1000);

    return () => clearInterval(timer);

  }, [timeLeft]);

  const handleBid = (amount: number) => {

    const newBid = currentBid + amount;

    setCurrentBid(newBid);

    const teams = [
      "MI",
      "CSK",
      "RCB",
      "KKR",
      "SRH",
      "RR",
    ];

    const randomTeam =
      teams[Math.floor(Math.random() * teams.length)];

    setHighestBidder(randomTeam);

  };

  const nextPlayer = () => {

    setSoldPlayers((prev) => [
      `${currentPlayer.name} sold to ${highestBidder} for ₹${currentBid.toFixed(
        2
      )} Cr`,
      ...prev,
    ]);

    const next =
      playerIndex === players.length - 1
        ? 0
        : playerIndex + 1;

    setPlayerIndex(next);

    setCurrentBid(players[next].price);

    setTimeLeft(12);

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

          {/* MAIN PLAYER PANEL */}

          <div className="bg-[#020b45] border border-yellow-500 rounded-3xl p-4 md:p-6">

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* IMAGE */}

              <div className="bg-black rounded-3xl flex items-center justify-center p-4">

                <img
                  src={currentPlayer.image}
                  alt={currentPlayer.name}
                  className="w-full max-h-[550px] object-contain"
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

                {/* CURRENT BID */}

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

                  <h3 className="text-4xl font-bold text-green-400">
                    {highestBidder}
                  </h3>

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

                {/* BUTTONS */}

                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">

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
                    className={`font-bold py-4 rounded-2xl text-xl

                    ${
                      currentBid >= 5
                        ? "bg-yellow-400 text-black"
                        : "bg-gray-700 text-gray-400"
                    }

                    `}
                  >
                    +75L
                  </button>

                  <button
                    onClick={() => handleBid(1)}
                    disabled={currentBid < 5}
                    className={`font-bold py-4 rounded-2xl text-xl

                    ${
                      currentBid >= 5
                        ? "bg-green-500 text-black"
                        : "bg-gray-700 text-gray-400"
                    }

                    `}
                  >
                    +1Cr
                  </button>

                  <button
                    onClick={nextPlayer}
                    className="bg-white text-black font-bold py-4 rounded-2xl text-xl"
                  >
                    NEXT
                  </button>

                </div>

              </div>

            </div>

          </div>

          {/* LIVE CHAT BELOW MAIN PANEL */}

          <div className="bg-[#020b45] border border-yellow-500 rounded-3xl p-6">

            <h2 className="text-4xl font-bold mb-6">
              Live Chat
            </h2>

            <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto">

              {chatMessages.map((msg, index) => (

                <div
                  key={index}
                  className="bg-black rounded-2xl p-4"
                >

                  <p className="text-yellow-400 font-bold">
                    {msg.user}
                  </p>

                  <p className="text-lg">
                    {msg.message}
                  </p>

                </div>

              ))}

            </div>

            {/* INPUT */}

            <div className="flex gap-3">

              <input
                type="text"
                value={chatInput}
                onChange={(e) =>
                  setChatInput(e.target.value)
                }
                placeholder="Type message..."
                className="flex-1 bg-black border border-yellow-500 rounded-2xl px-4 py-3 outline-none"
              />

              <button
                onClick={sendMessage}
                className="bg-yellow-400 text-black font-bold px-6 rounded-2xl"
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

          <div className="bg-[#020b45] border border-yellow-500 rounded-3xl p-6 max-h-[350px] overflow-y-auto">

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

          <div className="bg-[#020b45] border border-yellow-500 rounded-3xl p-6">

            <h2 className="text-4xl font-bold mb-6">
              My Squad
            </h2>

            <div className="space-y-4">

              {mySquad.map((player, index) => (

                <div
                  key={index}
                  className="bg-black rounded-2xl p-4"
                >

                  <p className="font-bold text-2xl">
                    {player.name}
                  </p>

                  <p className="text-gray-400">
                    ₹{player.price} Cr
                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}