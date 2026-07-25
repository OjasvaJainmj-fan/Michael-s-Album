import { Link } from "react-router-dom";

function Dangerous() {
  const songs = [
    "Jam",
    "Why You Wanna Trip on Me",
    "In the Closet",
    "She Drives Me Wild",
    "Remember the Time",
    "Can't Let Her Get Away",
    "Heal the World",
    "Black or White",
    "Who Is It",
    "Give In to Me",
    "Will You Be There",
    "Keep the Faith",
    "Gone Too Soon",
    "Dangerous",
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
        src="/images/dangerous.jpg"
        alt="Dangerous"
        className="w-72 rounded-lg mx-auto mt-8"
      />

      <h1 className="text-5xl font-bold text-yellow-400 text-center mt-8">
        Dangerous
      </h1>

      <p className="text-center text-gray-400 mt-2">
        Released: 1991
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

export default Dangerous;