import Navbar from "@/components/Navbar";
import PlayerCard from "@/components/PlayerCard";
import { allPlayers } from "@/data/allPlayers";

export default function PlayersPage() {

  return (

    <main className="bg-black min-h-screen">

      {/* NAVBAR */}
      <Navbar />

      {/* PAGE SECTION */}
      <section className="pt-36 px-10 pb-20">

        {/* TITLE */}
        <div className="flex items-center justify-between mb-16">

          <h1 className="text-6xl font-bold text-white">
            All IPL Players
          </h1>

          <p className="text-yellow-400 text-2xl">
           {allPlayers.length} Players
          </p>

        </div>

        {/* PLAYER GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

         {allPlayers.map((player) => (

            <PlayerCard
              key={player.id}
              name={player.name}
              role={player.role}
              price={player.price}
              image={player.image}
            />

          ))}

        </div>

      </section>

    </main>
  );
}