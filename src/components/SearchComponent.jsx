import { Button, TextInput } from "flowbite-react";

export default function SearchComponent({ word, setWord, searchWord }) {
  return (
    <div className="flex justify-center mb-10">
      <div className="flex gap-3 w-full max-w-xl">
        <TextInput
          placeholder="Search english word..."
          value={word}
          onChange={(e) => setWord(e.target.value)}
          className="flex-1"
        />

        <Button gradientDuoTone="purpleToBlue" onClick={searchWord}>
          Search
        </Button>
      </div>
    </div>
  );
}
