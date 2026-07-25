import { Link } from "react-router-dom";

function Thriller() {
  const songs = [
    "Wanna Be Startin' Somethin'",
    "Baby Be Mine",
    "The Girl Is Mine",
    "Thriller",
    "Beat It",
    "Billie Jean",
    "Human Nature",
    "P.Y.T. (Pretty Young Thing)",
    "The Lady in My Life",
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
        src="/images/thriller.jpg"
        alt="Thriller"
        className="w-72 rounded-lg mx-auto mt-8"
      />

      <h1 className="text-5xl font-bold text-yellow-400 text-center mt-8">
        Thriller
      </h1>

      <p className="text-center text-gray-400 mt-2">
        Released: 1982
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

export default Thriller;