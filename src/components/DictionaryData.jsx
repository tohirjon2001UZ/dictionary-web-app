import { useState } from "react";
import Sorch from "./Sorch";
import WordResult from "./WordResult";
import smile from "/src/assets/😕.png";

export default function DictionaryData() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  function fetchWord(word) {
    if (!word) return;
    setLoading(true);
    setError(null);
    setData(null);

    fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error({ error });
        }
        return res.json();
      })
      .then((res) => {
        setData(res);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }

  return (
    <div className="container mx-auto px-4">
      <Sorch onSearch={fetchWord} />
      {loading && (
        <p className="text-center text-gray-500 dark:text-gray-300 mt-6">
          Loading...
        </p>
      )}

      {error && (
        <div className="flex flex-col items-center mt-6 text-center gap-3">
          <div>
            <img src={smile} alt="smile" />
          </div>

          <div>
            <h4>No Definitions Found</h4>
            <p className="max-w-[736px]">
              Sorry pal, we couldn't find definitions for the word you were
              looking for. You can try the search again at later time or head to
              the web instead.
            </p>
          </div>
        </div>
      )}

      {data && !loading && !error && <WordResult entries={data} />}
    </div>
  );
}
