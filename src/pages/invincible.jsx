import { Link } from "react-router-dom";

function Invincible() {
  const songs = [
    "Unbreakable",
    "Heartbreaker",
    "Invincible",
    "Break of Dawn",
    "Heaven Can Wait",
    "You Rock My World",
    "Butterflies",
    "Speechless",
    "2000 Watts",
    "You Are My Life",
    "Privacy",
    "Don't Walk Away",
    "Cry",
    "The Lost Children",
    "Whatever Happens",
    "Threatened",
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
        src="/images/invincible.jpg"
        alt="Invincible"
        className="w-72 rounded-lg mx-auto mt-8"
      />

      <h1 className="text-5xl font-bold text-yellow-400 text-center mt-8">
        Invincible
      </h1>

      <p className="text-center text-gray-400 mt-2">
        Released: 2001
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

export default Invincible;