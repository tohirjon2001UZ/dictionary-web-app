import play from "/src/assets/play.png";

export default function Phonetics({ list }) {
  if (!list || list.length === 0) return null;

  const audioEntry = list.find((p) => p && p.audio);

  const playAudio = () => {
    const url = audioEntry.audio;

    new Audio(url).play();
  };

  return (
    <div className="flex items-center gap-3">
      {audioEntry && audioEntry.audio && (
        <button
          onClick={playAudio}
        >
          <img src={play} alt="play" className="hover:opacity-70" />
        </button>
      )}
    </div>
  );
}
