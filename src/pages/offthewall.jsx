function OffTheWall() {
  const offTheWallSongs = [
    "Don't Stop 'Til You Get Enough",
    "Rock with You",
    "Working Day and Night",
    "Get on the Floor",
    "Off the Wall",
    "Girlfriend",
    "She's Out of My Life",
    "I Can't Help It",
    "It's the Falling in Love",
    "Burn This Disco Out",
  ];

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <img
        src="/images/offthewall.jpg"
        alt="Off the Wall"
        className="w-72 rounded-lg mx-auto"
      />

      <h1 className="text-5xl font-bold text-yellow-400 text-center mt-8">
        Off the Wall
      </h1>

      <p className="text-center text-gray-400 mt-2">
        Released: 1979
      </p>

      <h2 className="text-3xl font-bold mt-10 mb-5">
        Songs
      </h2>

      <ul className="list-disc pl-8 space-y-2">
        {offTheWallSongs.map((song, index) => (
          <li key={index}>{song}</li>
        ))}
      </ul>
    </div>
  );
}

export default OffTheWall;