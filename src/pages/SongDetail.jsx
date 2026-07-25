import { useParams, Link } from "react-router-dom";
import songs from "../data/song";

function SongDetail() {
  const { id } = useParams();

  const song = songs.find((item) => item.id === Number(id));

  if (!song) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">
        <h1 className="text-5xl font-bold text-red-500">
          Song Not Found
        </h1>

        <Link
          to="/search"
          className="mt-8 bg-yellow-400 text-black px-6 py-3 rounded-full hover:bg-yellow-300"
        >
          ← Back to Search
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">

      {/* Header */}
      <div className="bg-[#111] border-b border-yellow-500 py-8">
        <h1 className="text-5xl font-bold text-yellow-400 text-center">
          {song.title}
        </h1>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-12 grid lg:grid-cols-2 gap-12">

        {/* Album Cover */}
        <div>
          <img
            src={song.image}
            alt={song.title}
            className="w-full rounded-2xl shadow-2xl"
          />
        </div>

        {/* Song Details */}
        <div>

          <h2 className="text-4xl font-bold text-yellow-400 mb-8">
            Song Information
          </h2>

          <div className="space-y-4 text-lg">

            <p>
              <span className="font-bold text-yellow-400">
                Album:
              </span>{" "}
              {song.album}
            </p>

            <p>
              <span className="font-bold text-yellow-400">
                Released:
              </span>{" "}
              {song.year}
            </p>

            <p>
              <span className="font-bold text-yellow-400">
                Duration:
              </span>{" "}
              {song.duration}
            </p>

            <p>
              <span className="font-bold text-yellow-400">
                Writer(s):
              </span>{" "}
              {song.writers}
            </p>

          </div>

          <div className="mt-10">

            <h3 className="text-3xl font-bold text-yellow-400 mb-4">
              About This Song
            </h3>

            <p className="text-gray-300 leading-8">
              {song.description}
            </p>

          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-10 flex-wrap">

            <a
              href={song.video}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-red-600 hover:bg-red-700 px-6 py-3 rounded-full font-semibold transition"
            >
              ▶ Watch on YouTube
            </a>

            <Link
              to="/search"
              className="bg-yellow-400 text-black px-6 py-3 rounded-full font-semibold hover:bg-yellow-300 transition"
            >
              ← Back to Search
            </Link>

            <Link
              to="/"
              className="bg-gray-700 px-6 py-3 rounded-full hover:bg-gray-600 transition"
            >
              Home
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default SongDetail;