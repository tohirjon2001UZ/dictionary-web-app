import Meaning from "./Meaning";
import Phonetics from "./Phonetics";
import extraLink from "/src/assets/tabler_external-link.svg";

export default function WordResult({ entries, isDark }) {
  if (!entries || entries.length === 0) return null;

  return (
    <div className="w-full max-w-[737px] mx-auto px-4">
      {entries.map((entry, idx) => (
        <div key={idx} className="mb-10">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center mt-8 gap-4">
            <div>
              <h2 className="font-bold text-4xl md:text-5xl lg:text-6xl leading-tight">
                {entry.word}
              </h2>

              {entry.phonetic && (
                <p className="mt-3 text-[#A445ED] text-sm md:text-base">{entry.phonetic}</p>
              )}
            </div>

            <div className="md:ml-6">
              <Phonetics list={entry.phonetics} />
            </div>
          </div>

          <div className="mt-8">
            {entry.meanings.map((meaning, i) => (
              <Meaning key={i} meaning={meaning} />
            ))}
          </div>

          {entry.sourceUrls && entry.sourceUrls.length > 0 ? (
            <div className="mt-6 text-sm text-gray-500 flex gap-3 border-t ">
              <span className="mr-2 pt-[10px]">Source</span>
              <a
                href={entry.sourceUrls[0]}
                target="_blank"
                rel="noopener noreferrer"
                className={`${isDark?"!text-white":"text-[#2D2D2D]"  }  hover:underline pt-[10px] `}
              >
                {entry.sourceUrls[0]}
              </a>
              <img className="pt-[10px]" src={extraLink} alt="" />
            </div>
          ) : entry.origin ? (
            <p className="text-sm text-gray-500 mt-6   ">Source: {entry.origin}</p>
          ) : null}
        </div>
      ))}
    </div>
  );
}
