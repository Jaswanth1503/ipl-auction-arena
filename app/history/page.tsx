export default function HistoryPage() {

  return (

    <main className="min-h-screen bg-black text-white p-10">

      <h1 className="text-6xl font-bold mb-10">
        Auction Game History
      </h1>

      <div className="space-y-6">

        <div className="bg-[#020B2A] rounded-3xl p-6 border border-yellow-500/20">

          <h2 className="text-3xl font-bold">
            Room TEJAJA4 — Auction Game 1
          </h2>

          <p className="text-gray-300 mt-2">
            Host: hewt4he4a | Players: 4 | Winner: Team RCB | Final bid: ₹22 Cr
          </p>

          <p className="text-yellow-400 mt-4 font-semibold">
            Auction game completed successfully
          </p>

          <p className="text-gray-400 mt-1">
            May 15, 2026
          </p>

        </div>

        <div className="bg-[#020B2A] rounded-3xl p-6 border border-yellow-500/20">

          <h2 className="text-3xl font-bold">
            Room ABX2345 — Auction Game 2
          </h2>

          <p className="text-gray-300 mt-2">
            Host: gamer77 | Players: 5 | Winner: Team CSK | Final bid: ₹19 Cr
          </p>

          <p className="text-yellow-400 mt-4 font-semibold">
            Auction game completed successfully
          </p>

          <p className="text-gray-400 mt-1">
            May 14, 2026
          </p>

        </div>

        <div className="bg-[#020B2A] rounded-3xl p-6 border border-yellow-500/20">

          <h2 className="text-3xl font-bold">
            Room LVN6789 — Auction Game 3
          </h2>

          <p className="text-gray-300 mt-2">
            Host: vipplayer | Players: 3 | Winner: Team MI | Final bid: ₹20 Cr
          </p>

          <p className="text-yellow-400 mt-4 font-semibold">
            Auction game completed successfully
          </p>

          <p className="text-gray-400 mt-1">
            May 13, 2026
          </p>

        </div>

      </div>

    </main>

  );
}