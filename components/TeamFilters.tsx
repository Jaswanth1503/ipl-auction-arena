const filters = [
  "ALL",
  "MI",
  "CSK",
  "RCB",
  "KKR",
  "SRH",
  "RR",
];

export default function TeamFilters() {

  return (

    <div className="flex flex-wrap gap-4">

      {filters.map((team) => (

        <button
          key={team}
          className="px-6 py-3 rounded-2xl bg-[#020B2A] border border-yellow-500/20 text-white hover:bg-yellow-400 hover:text-black transition"
        >

          {team}

        </button>

      ))}

    </div>

  );
}