import { Search } from "lucide-react";

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchInput({
  value,
  onChange,
}: Props) {
  return (
    <div className="relative w-80">

      <Search
        className="absolute left-3 top-3 text-gray-400"
        size={18}
      />

      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search..."
        className="pl-10 pr-4 py-2 border rounded-lg w-full"
      />

    </div>
  );
}