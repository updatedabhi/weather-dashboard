import { useState } from "react";
import { FiSearch } from "react-icons/fi";

export default function SearchBar({ onSearch }) {
  const [city, setCity] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    if (!city.trim()) return;
    onSearch(city);
    setCity("");
  };

  return (
    <form
      onSubmit={submitHandler}
      className="flex flex-col sm:flex-row gap-3 
                 w-full max-w-xl"
    >
      <div className="relative flex-1">
        <FiSearch
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          size={18}
        />

        <input
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Search city..."
          className="w-full pl-10 pr-4 py-3 rounded-lg 
                     bg-slate-800 text-white 
                     placeholder-slate-400 outline-none
                     focus:ring-2 focus:ring-sky-500"
        />
      </div>

      <button
        type="submit"
        className="bg-sky-500 px-6 py-3 rounded-lg 
                   font-medium text-white
                   hover:bg-sky-600 transition"
      >
        Search
      </button>
    </form>
  );
}
