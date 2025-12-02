import Header from "./Header";
import DictionaryData from "./DictionaryData";
import { useState, useEffect } from "react";

export default function Home() {
  const [isDark, setIsDark] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("themeDark")) || false;
    } catch (e) {
      return false;
    }
  });

  useEffect(() => {
    localStorage.setItem("themeDark", JSON.stringify(isDark));
  }, [isDark]);

  return (
    <div>
      <Header isDark={isDark} setIsDark={setIsDark} />
      <DictionaryData />
    </div>
  );
}
