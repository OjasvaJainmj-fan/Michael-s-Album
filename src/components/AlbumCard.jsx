import { Link } from "react-router-dom";

function AlbumCard({ title, year, image }) {
  let albumPath = "/";

  if (title === "Off the Wall") {
    albumPath = "/albums/off-the-wall";
  } else if (title === "Thriller") {
    albumPath = "/albums/thriller";
  } else if (title === "Bad") {
    albumPath = "/albums/bad";
  } else if (title === "Dangerous") {
    albumPath = "/albums/dangerous";
  } else if (title === "HIStory") {
    albumPath = "/albums/history";
  } else if (title === "Invincible") {
    albumPath = "/albums/invincible";
  }

  return (
    <div className="group bg-[#111] rounded-2xl overflow-hidden shadow-lg hover:shadow-yellow-500/40 transition-all duration-500 hover:-translate-y-2">

      <div className="overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold text-yellow-400">
          {title}
        </h3>

        <p className="text-gray-400 mt-2">
          Released: {year}
        </p>

        <Link
          to={albumPath}
          className="inline-block mt-6 bg-yellow-400 text-black font-semibold px-5 py-3 rounded-full hover:bg-yellow-300 transition"
        >
          View Album →
        </Link>
      </div>

    </div>
  );
}

export default AlbumCard;