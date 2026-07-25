import { useState } from "react";
import { Link } from "react-router-dom";
import songs from "../data/song";

function Search() {
  const [query, setQuery] = useState("");

  const filteredSongs = songs.filter((song) =>
    song.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-black text-white">

      {/* Header */}
      <div className="bg-[#111] border-b border-yellow-500 py-8">
        <h1 className="text-5xl font-bold text-yellow-400 text-center">
          Search Songs
        </h1>

        <p className="text-center text-gray-400 mt-3">
          Search any Michael Jackson song from the archive.
        </p>
      </div>

      {/* Search Box */}
      <div className="max-w-3xl mx-auto px-6 mt-10">
        <input
          type="text"
          placeholder="Search songs... (Example: Billie Jean)"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full p-4 rounded-xl bg-[#1a1a1a] border border-yellow-400 text-white text-lg outline-none focus:ring-2 focus:ring-yellow-400"
        />
      </div>

      {/* Results */}
      <div className="max-w-7xl mx-auto px-6 py-12">

        {query !== "" && filteredSongs.length === 0 && (
          <div className="text-center text-gray-400 text-2xl">
            No song found.
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {filteredSongs.map((song) => (
            <div
              key={song.id}
              className="bg-[#111] rounded-2xl overflow-hidden shadow-lg hover:shadow-yellow-400/30 transition"
            >
              <img
                src={song.image}
                alt={song.title}
                className="w-full h-80 object-cover"
              />

              <div className="p-6">

                <h2 className="text-2xl font-bold text-yellow-400">
                  {song.title}
                </h2>

                <p className="mt-2 text-gray-300">
                  <span className="font-semibold">Album:</span> {song.album}
                </p>

                <p className="text-gray-300">
                  <span className="font-semibold">Year:</span> {song.year}
                </p>

                <p className="text-gray-300">
                  <span className="font-semibold">Duration:</span> {song.duration}
                </p>

                <p className="text-gray-300">
                  <span className="font-semibold">Writer(s):</span> {song.writers}
                </p>

                <p className="text-gray-400 mt-4">
                  {song.description}
                </p>

                <a
                  href={song.video}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-6 bg-yellow-400 text-black px-5 py-3 rounded-full font-semibold hover:bg-yellow-300 transition"
                >
                  ▶ Watch on YouTube
                </a>

              </div>
            </div>
          ))}

        </div>
      </div>

      {/* Back Button */}
      <div className="text-center pb-12">
        <Link
          to="/"
          className="bg-yellow-400 text-black px-8 py-3 rounded-full font-semibold hover:bg-yellow-300 transition"
        >
          ← Back Home
        </Link>
      </div>

    </div>
  );
}

export default Search;