import { Search } from "lucide-react";

export default function SearchBar({ value, onChange }) {
  return (
    <label className="flex w-full max-w-sm items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
      <Search className="h-5 w-5 text-slate-400" />
      <input
        type="text"
        placeholder="Search products..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent text-base text-slate-700 outline-none placeholder:text-slate-400"
      />
    </label>
  );
}
