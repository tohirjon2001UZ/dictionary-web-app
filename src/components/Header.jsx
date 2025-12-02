import book from "/src/assets/book.svg";
import onLight from "/src/assets/onLight.svg";
import onDark from "/src/assets/onDark.svg";
import lightMoon from "/src/assets/lightMoon.svg";
import darkMoon from "/src/assets/darkMoon.svg";
import { useEffect, useState } from "react";
import CustomSelect from "./CustomSelect";

export default function Header({ isDark, setIsDark }) {
  const [font, setFont] = useState(() => {
    try {
      return localStorage.getItem("fontPreference") || "sansSerif";
    } catch (e) {
      return "sansSerif";
    }
  });

  useEffect(() => {
    if (isDark) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [isDark]);

  useEffect(() => {
    const fontMap = {
      sansSerif:
        'Inter, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, "Noto Sans", "Liberation Sans", sans-serif',
      Serif: 'Georgia, "Times New Roman", Times, serif',
      mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, "Roboto Mono", "Courier New", monospace',
    };

    const family = fontMap[font] || fontMap.sansSerif;
    document.body.style.fontFamily = family;

    localStorage.setItem("fontPreference", font);
  }, [font]);

  function handleClick() {
    setIsDark(!isDark);
  }

  function handleFontChange(e) {
    setFont(e.target.value);
  }
  return (
    <header className="container  max-w-[740px] mx-auto px-4">
      <div className="flex flex-col md:flex-row justify-between items-center mt-14 gap-4  ">
        <div className="flex items-center gap-3 w-full md:w-auto">
          <img src={book} alt="book" className="w-7 h-7" />
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto justify-end">
          <CustomSelect value={font} onChange={setFont} />

          <div className="flex items-center gap-3">
            <button
              onClick={handleClick}
              className="p-2 rounded  "
              aria-label="Toggle theme"
            >
              <img
                src={isDark ? onDark : onLight}
                alt="theme toggle"
                className="w-10 h-5 "
              />
            </button>
            <img
              src={isDark ? darkMoon : lightMoon}
              alt="Moon"
              className="w-5 h-5"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
