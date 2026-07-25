import { Link } from "react-router-dom";

function History() {
  const songs = [
    "Scream",
    "They Don't Care About Us",
    "Stranger in Moscow",
    "This Time Around",
    "Earth Song",
    "D.S.",
    "Money",
    "Come Together",
    "You Are Not Alone",
    "Childhood",
    "Tabloid Junkie",
    "2 Bad",
    "History",
    "Little Susie",
    "Smile",
  ];

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <Link
        to="/"
        className="bg-yellow-400 text-black px-5 py-2 rounded-full"
      >
        ← Back Home
      </Link>

      <img
        src="/images/history.jpg"
        alt="HIStory"
        className="w-72 rounded-lg mx-auto mt-8"
      />

      <h1 className="text-5xl font-bold text-yellow-400 text-center mt-8">
        HIStory
      </h1>

      <p className="text-center text-gray-400 mt-2">
        Released: 1995
      </p>

      <h2 className="text-3xl font-bold mt-10 mb-5">
        Songs
      </h2>

      <ul className="list-disc pl-8 space-y-2">
        {songs.map((song, index) => (
          <li key={index}>{song}</li>
        ))}
      </ul>
    </div>
  );
}

export default History;