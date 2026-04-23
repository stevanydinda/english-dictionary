import { useState } from "react";
import SearchComponent from "../components/SearchComponent";
import DropDownFilter from "../components/DropDownFilter";
import WordCard from "../components/WordCard";
import { Spinner } from "flowbite-react";
import NavbarComponent from "../components/NavbarComponent";

export default function Dictionary() {
  const [word, setWord] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState("all");

  const searchWord = async () => {
    if (!word) return;

    setLoading(true);

    try {
      const res = await fetch(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
      );

      const result = await res.json();

      setData(result[0]);
    } catch (err) {
      console.log(err);
    }

    setLoading(false);
  };

  const handleFilter = (type) => {
    setFilter(type);
  };

  let filteredData = data;

  if (data && filter !== "all") {
    filteredData = {
      ...data,
      meanings: data.meanings.filter(
        (meaning) => meaning.partOfSpeech === filter
      ),
    };
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-blue-200 flex flex-col">
      <NavbarComponent/>

      <div className="max-w-4xl mx-auto py-10 px-4">  
        <h1 className="text-4xl font-bold text-center mb-10">
          English Dictionary
        </h1>

        <SearchComponent
          word={word}
          setWord={setWord}
          searchWord={searchWord}
        />

        {/* FILTER DI KANAN */}
        <div className="flex justify-end mb-6">
          <DropDownFilter onClickAction={handleFilter} />
        </div>

        {loading && (
          <div className="flex justify-center mt-10">
            <Spinner size="xl" />
          </div>
        )}

        {!loading && filteredData && (
          <WordCard data={filteredData} />
        )}

        {!loading && !data && (
          <p className="text-center text-gray-500">
            Search a word to see the meaning.
          </p>
        )}
      </div>
    </div>
  );
}