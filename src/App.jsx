import { Routes, Route, Link } from "react-router-dom";
import { Button, Card } from "flowbite-react";
import { HiMagnifyingGlass, HiSpeakerWave, HiBookOpen } from "react-icons/hi2";
import Dictionary from "./pages/Dictionary";
import Template from "./Template";

export default function App() {
  return (
    <Routes> 
      <Route
        path="/"
        element={
          <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-blue-200 flex flex-col items-center">
            {/* NAVBAR */}
            <nav className="bg-white/80 backdrop-blur-md shadow-sm border-b w-full sticky top-0 z-50">
              <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
                <h1 className="text-xl font-bold text-indigo-700 tracking-wide">
                  📖 My Dictionary
                </h1>

                <Link
                  to="/dictionary"
                  className="text-gray-600 hover:text-indigo-600 font-medium transition"
                >
                  Dictionary
                </Link>
              </div>
            </nav>

            {/* HERO */}
            <section className="flex flex-col items-center justify-center mt-24 max-w-3xl text-center px-4">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6 leading-tight">
                Learn English Words <br />
                <span className="text-indigo-600">Faster & Easier</span>
              </h1>

              <p className="text-gray-500 text-lg mb-10">
                Search English words instantly and discover meanings,
                pronunciation, examples, synonyms and antonyms.
              </p>

              <Link to="/dictionary">
                <Button
                  size="lg"
                  gradientDuoTone="purpleToBlue"
                  className="px-8 py-3 hover:scale-105 transition"
                >
                  Start Searching
                </Button>
              </Link>
            </section>

            {/* FEATURES */}
            <section className="grid md:grid-cols-3 gap-8 mt-24 w-full max-w-6xl px-4">
              <Card className="text-center hover:scale-105 transition shadow-md bg-white/80 backdrop-blur">
                <div className="flex justify-center mb-3">
                  <HiMagnifyingGlass size={40} className="text-blue-500" />
                </div>

                <h3 className="text-xl font-semibold mb-2">Search Words</h3>

                <p className="text-gray-500 text-sm">
                  Quickly search any English word and get detailed definitions
                  instantly.
                </p>
              </Card>

              <Card className="text-center hover:scale-105 transition shadow-md bg-white/80 backdrop-blur">
                <div className="flex justify-center mb-3">
                  <HiSpeakerWave size={40} className="text-green-500" />
                </div>

                <h3 className="text-xl font-semibold mb-2">Pronunciation</h3>

                <p className="text-gray-500 text-sm">
                  Listen to native pronunciation audio for every word.
                </p>
              </Card>

              <Card className="text-center hover:scale-105 transition shadow-md bg-white/80 backdrop-blur">
                <div className="flex justify-center mb-3">
                  <HiBookOpen size={40} className="text-purple-500" />
                </div>

                <h3 className="text-xl font-semibold mb-2">Word Details</h3>

                <p className="text-gray-500 text-sm">
                  View examples, synonyms, antonyms and word origins.
                </p>
              </Card>
            </section>

            {/* FOOTER */}
            <div className="mt-24 text-gray-400 text-sm pb-10">
              © {new Date().getFullYear()} My Dictionary App
            </div>
          </div>
        }
      />

      <Route path="/dictionary" element={<Dictionary />} />
      <Route path="/" element={<Template />} />
    </Routes>
  );
}
