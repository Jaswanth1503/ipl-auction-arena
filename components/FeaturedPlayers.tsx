import PlayerCard from "./PlayerCard";
import { players } from "@/data/players";

export default function FeaturedPlayers() {

  return (

    <section className="bg-black px-10 py-20">

      {/* TITLE */}
      <div className="mb-14">

        <h1 className="text-6xl font-bold text-white">
          🔥 Featured Players
        </h1>

      </div>

      {/* PLAYER GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        {players.slice(0, 4).map((player) => (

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
  );
}