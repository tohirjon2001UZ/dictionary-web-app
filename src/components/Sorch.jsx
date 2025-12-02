import { useRef, useState } from "react";
import sorch from "/src/assets/iconoir_search.svg";


export default function Sorch({ onSearch, isDark }) {
  const [value, setValue] = useState("");
  const inputRef = useRef(null);
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (value.trim() === "") {
      setError("Whoops, can’t be empty…");
      inputRef.current.focus();
      return;
    }
    setError("");
    onSearch && onSearch(value.trim().toLowerCase());
  }

  return (
    <div className="flex justify-center container mx-auto  px-5">
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          placeholder="Enter a word..."
          value={value}
          ref={inputRef}
          onChange={(e) => setValue(e.target.value)}
          className={`${ isDark ? "bg-[#1F1F1F] text-white"  :"bg-[#F4F4F4] !text-black" } text-[#2D2D2D] dark: dark:text-white placeholder-gray-400 dark:placeholder-gray-300 max-w-[736px] rounded-md py-2 px-4 mt-13 lg:w-220 md:w-150 hover:border-2 hover:border-[#A445ED] ${
            error ? "border border-red-500" : ""
          }`}

          
        />


         {error && (
          <p className="text-red-500 text-sm mt-1 absolute left-0">
            {error}
          </p>
        )}

        

        <button
          type="submit"
          aria-label="Search"
          className="absolute right-3 bottom-0  text-white w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center"
        >
          <img src={sorch} alt="lupa" />
        </button>
      </form>
    </div>
  );
}
