import { useState } from "react";
import arrev from "/src/assets/arrev.svg";

export default function CustomSelect({ value, onChange, isDark }) {
  const [open, setOpen] = useState(false);

  const options = [
    { label: "Sans Serif", value: "sansSerif" },
    { label: "Serif", value: "Serif" },
    { label: "mono", value: "mono" },
  ];

  function handleSelect(v) {
    onChange(v);
    setOpen(false);
  }

  return (
    <div className="relative w-40 text-bold font-bold  ">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex gap-3 dark:text-black   rounded-md text-bold px-3 py-2 bg-white   text-left"
      >
        {options.find((o) => o.value === value)?.label}
        <img src={arrev} alt="arrev" />
      </button>

      {open && (
        <div className={`${
                isDark ?"bg-[#F4F4F4] text-black": "bg-[#1F1F1F] text-white" 
              } absolute mt-1 w-full dark:text-black bg-white  rounded-md shadow-md z-20 dark:bg-b`}>
          {options.map((o) => (
            <div
              key={o.value}
              onClick={() => handleSelect(o.value)}
              className={`px-3 py-2 cursor-pointer   hover:text-[#A445ED] rounded-md`}
            >
              {o.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
