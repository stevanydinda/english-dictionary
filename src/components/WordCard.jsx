import { HiSpeakerWave } from "react-icons/hi2";

export default function WordCard({ data }) {
  if (!data) return null;

  const audios = data.phonetics
    ?.map((p) => ({
      audio: p.audio,
      text: p.text,
    }))
    ?.filter((p) => p.audio && p.audio.trim() !== "")
    ?.map((p) => ({
      audio: p.audio.startsWith("http") ? p.audio : `https:${p.audio}`,
      text: p.text,
    }));

  const playAudio = (url) => {
    const audio = new Audio(url);
    audio.play();
  };

  const getPartOfSpeechColor = (type) => {
    switch (type) {
      case "noun":
        return "bg-blue-100 text-blue-700";
      case "verb":
        return "bg-green-100 text-green-700";
      case "adjective":
        return "bg-purple-100 text-purple-700";
      case "adverb":
        return "bg-yellow-100 text-yellow-700";
      case "interjection":
        return "bg-pink-100 text-pink-700";
      case "pronoun":
        return "bg-indigo-100 text-indigo-700";
      case "preposition":
        return "bg-orange-100 text-orange-700";
      case "conjunction":
        return "bg-teal-100 text-teal-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-2xl p-8 max-w-2xl mx-auto border">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h1 className="text-4xl font-bold text-gray-800">{data.word}</h1>

          {data.phonetic && <p className="text-gray-500">{data.phonetic}</p>}
        </div>
      </div>

      {audios?.length > 0 && (
        <div className="flex flex-wrap gap-3 mb-6">
          {audios.map((a, index) => (
            <button
              key={index}
              onClick={() => playAudio(a.audio)}
              className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-3 py-2 rounded-lg text-sm"
            >
              <HiSpeakerWave size={18} />
              {a.text || "Audio"}
            </button>
          ))}
        </div>
      )}

      {data.origin && (
        <p className="mb-6 text-gray-600 italic">Origin: {data.origin}</p>
      )}

      {data.meanings?.map((meaning, index) => (
        <div key={index} className="mb-6">
          <span
            className={`inline-block text-sm font-semibold px-3 py-1 rounded-full mb-3 ${getPartOfSpeechColor(
              meaning.partOfSpeech
            )}`}
          >
            {meaning.partOfSpeech}
          </span>

          {meaning.definitions?.map((def, i) => (
            <div key={i} className="mb-4">
              <p className="text-gray-800">{def.definition}</p>

              {def.example && (
                <p className="italic text-gray-500 mt-1">"{def.example}"</p>
              )}

              {def.synonyms?.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {def.synonyms.slice(0, 6).map((syn, idx) => (
                    <span
                      key={idx}
                      className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-md"
                    >
                      {syn}
                    </span>
                  ))}
                </div>
              )}

              {def.antonyms?.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {def.antonyms.slice(0, 6).map((ant, idx) => (
                    <span
                      key={idx}
                      className="bg-red-100 text-red-600 text-xs px-2 py-1 rounded-md"
                    >
                      {ant}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}