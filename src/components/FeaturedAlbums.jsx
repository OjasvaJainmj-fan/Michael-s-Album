import AlbumCard from "./AlbumCard";

const albums = [
  {
    title: "Off the Wall",
    year: 1979,
    image: "/images/offthewall.jpg",
  },
  {
    title: "Thriller",
    year: 1982,
    image: "/images/thriller.jpg",
  },
  {
    title: "Bad",
    year: 1987,
    image: "/images/bad.jpg",
  },
  {
    title: "Dangerous",
    year: 1991,
    image: "/images/dangerous.jpg",
  },
  {
    title: "HIStory",
    year: 1995,
    image: "/images/history.jpg",
  },
  {
    title: "Invincible",
    year: 2001,
    image: "/images/invincible.jpg",
  },
];

function FeaturedAlbums() {
  return (
    <section id="albums" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-5xl font-bold text-yellow-400 text-center mb-12">
          Studio Albums
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {albums.map((album) => (
            <AlbumCard
              key={album.title}
              title={album.title}
              year={album.year}
              image={album.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedAlbums;