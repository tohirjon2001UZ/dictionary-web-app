export default function Meaning({ meaning }) {
  if (!meaning) return null;

  return (
    <div className="mt-6 pt-6  border-gray-200 ">
      <div className="flex items-center ">
        <p className="font-bold text-2xl  ">{meaning.partOfSpeech}</p>
        <span className="flex-grow border-b border-gray-300 ml-4"></span>
      </div>

      <div className="mt-4">
        <h4 className="mt-6 text-base md:text-[20px] text-[#757575]">
          Meaning
        </h4>

        <ul className="flex flex-col marker:text-[#8F19E8]">
          {meaning.definitions &&
            meaning.definitions.map((d, ind) => (
              <li
                key={ind}
                className="my-3 list-disc ml-10 text-[18px] text-[#2D2D2D] dark:text-white"
              >
                <div>{d.definition}</div>

                {d.example && (
                  <div className="mt-2 text-gray-500 italic">"{d.example}"</div>
                )}

                {d.synonyms && d.synonyms.length > 0 && (
                  <div className="mt-2">
                    <span className="text-sm text-violet-600">Synonyms: </span>
                    <span className="text-violet-600 font-medium ">
                      {d.synonyms.join(", ")}
                    </span>
                  </div>
                )}
              </li>
            ))}
        </ul>

        {meaning.synonyms && meaning.synonyms.length > 0 && (
          <div className="flex mt-8 md:mt-16 items-start flex-wrap gap-3">
            <span className="text-base md:text-[20px] text-[#757575] pr-2">
              Synonyms
            </span>
            <span className="text-[#A445ED] text-base md:text-[20px] font-bold">
              {meaning.synonyms.join(", ")}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
