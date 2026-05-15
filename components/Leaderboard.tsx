import Image from "next/image";

interface TeamProps {
  name: string;
  logo: string;
  purse: number;
  players: number;
}

interface Props {
  teams: TeamProps[];
}

export default function Leaderboard({ teams }: Props) {

  return (

    <div className="bg-[#020B2A] p-6 rounded-3xl">

      <h2 className="text-3xl font-bold mb-6">
        Leaderboard
      </h2>

      <div className="space-y-4">

        {teams.map((team, index) => (

          <div
            key={index}
            className="bg-black p-4 rounded-2xl flex justify-between items-center"
          >

            <div className="flex items-center gap-4">

              <div className="relative w-10 h-10">

                <Image
                  src={team.logo}
                  alt={team.name}
                  fill
                  className="object-contain"
                />

              </div>

              <div>

                <h3 className="font-bold">
                  {team.name}
                </h3>

                <p className="text-gray-400 text-sm">
                  Players: {team.players}
                </p>

              </div>

            </div>

            <h3 className="text-yellow-400 font-bold">
              ₹{team.purse} Cr
            </h3>

          </div>

        ))}

      </div>

    </div>

  );
}