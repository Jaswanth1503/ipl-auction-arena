interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: Props) {

  return (

    <input
      type="text"
      placeholder="Search Players..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full p-5 rounded-2xl bg-[#020B2A] border border-yellow-500/20 text-white outline-none"
    />

  );
}