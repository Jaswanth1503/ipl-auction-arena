import Image from "next/image";

interface PlayerCardProps {
  name: string;
  role: string;
  price: string;
  image: string;
}

export default function PlayerCard({
  name,
  role,
  price,
  image,
}: PlayerCardProps) {

  return (

    <div className="bg-[#0B1120] border border-yellow-500/10 rounded-3xl p-5 hover:border-yellow-400/40 transition duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/10">

      {/* PLAYER IMAGE */}
      <div className="relative w-full h-72 rounded-2xl overflow-hidden bg-black">

        <Image
          src={image}
          alt={name}
          fill
          className="object-cover"
        />

      </div>

      {/* PLAYER INFO */}
      <div className="mt-5">

        <h2 className="text-3xl font-bold text-white">
          {name}
        </h2>

        <p className="text-gray-400 mt-2 text-lg">
          {role}
        </p>

        {/* PRICE + BUTTON */}
        <div className="flex items-center justify-between mt-6">

          <h3 className="text-yellow-400 text-4xl font-bold">
            {price}
          </h3>

          <button className="px-5 py-3 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 hover:bg-yellow-400 hover:text-black transition font-bold">
            BID
          </button>

        </div>

      </div>

    </div>
  );
}