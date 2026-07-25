import { Link } from "react-router-dom";

function Gallery() {
  const images = [
    {
      src: "/images/mj1.jpg",
      title: "Michael Jackson Bad Live Performance",
    },
    {
      src: "/images/mj2.jpg",
      title: "Billie Jean Performance",
    },
    {
      src: "/images/mj3.jpg",
      title: "Dangerous Era",
    },
    {
      src: "/images/mj4.jpg",
      title: "Off the Wall",
    },
    {
      src: "/images/mj5.jpg",
      title: "thriller",
    },
    {
      src: "/images/mj6.jpg",
      title: "Invincible World Tour",
    },
    {
      src: "/images/mj7.jpg",
      title: "Jackson 5",
    },
    {
      src: "/images/mj8.jpg",
      title: "Beat It",
    },
    {
      src: "/images/mj9.jpg",
      title: "Smooth Criminal",
    },
    {
      src: "/images/mj10.jpg",
      title: "King of Pop",
    },
    {
      src: "/images/mj11.jpg",
      title: "Human Nature",
    },
    {
      src: "/images/mj12.jpg",
      title: "The Way You Make Me Feel",
    },
    {
      src: "/images/mj13.jpg",
      title: "Black or White",
    },
    {
      src: "/images/mj14.jpg",
      title: "Dirty Diana",
    },
    {
      src: "/images/mj15.jpg",
      title: "Motown 25th Anniversary",
    },
    {
      src: "/images/mj16.jpg",
      title: "Wanted to Be Startin' Somethin'",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white">

      {/* Header */}
      <div className="bg-gradient-to-r from-black via-gray-900 to-black py-10 shadow-lg">

        <Link
          to="/"
          className="ml-8 inline-block bg-yellow-400 text-black font-semibold px-5 py-2 rounded-full hover:bg-yellow-300 transition"
        >
          ← Back Home
        </Link>

        <h1 className="text-5xl font-bold text-yellow-400 text-center mt-8">
          Michael Jackson Gallery
        </h1>

        <p className="text-center text-gray-400 mt-4 text-lg">
          Explore memorable moments from the life of the King of Pop.
        </p>

      </div>

      {/* Gallery */}
      <div className="max-w-7xl mx-auto px-8 py-16">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {images.map((image, index) => (
            <div
              key={index}
              className="bg-[#111] rounded-2xl overflow-hidden border border-gray-700 hover:border-yellow-400 shadow-lg hover:shadow-yellow-500/40 transition-all duration-500 hover:-translate-y-2"
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-80 object-cover hover:scale-110 transition-transform duration-500"
              />

              <div className="p-5">

                <h2 className="text-lg font-bold text-yellow-400 text-center">
                  {image.title}
                </h2>

              </div>

            </div>
          ))}

        </div>

      </div>

      {/* Quote */}
      <div className="text-center py-12 border-t border-yellow-500/20">

        <p className="text-2xl italic text-gray-300">
          "Music is intended and designed for the upliftment of the soul."
        </p>

        <p className="text-yellow-400 mt-4 text-lg font-semibold">
          — Michael Jackson
        </p>

      </div>

    </div>
  );
}

export default Gallery;