import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-black border-t border-yellow-500 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-10 text-center">

        <h2 className="text-3xl font-bold text-yellow-400 mb-3">
          MJ Archive
        </h2>

        <p className="text-gray-400 mb-8">
          Celebrating the music, artistry, and legacy of Michael Jackson —
          The King of Pop.
        </p>

        <div className="flex justify-center gap-6 flex-wrap mb-8">

          <Link
            to="/"
            className="text-white hover:text-yellow-400 transition"
          >
            Home
          </Link>

          <a
            href="/#albums"
            className="text-white hover:text-yellow-400 transition"
          >
            Albums
          </a>

          <Link
            to="/gallery"
            className="text-white hover:text-yellow-400 transition"
          >
            Gallery
          </Link>

          <Link
            to="/musicvideos"
            className="text-white hover:text-yellow-400 transition"
          >
            Music Videos
          </Link>

          <Link
            to="/timeline"
            className="text-white hover:text-yellow-400 transition"
          >
            Timeline
          </Link>

          <Link
            to="/about"
            className="text-white hover:text-yellow-400 transition"
          >
            About
          </Link>

          <Link
            to="/search"
            className="text-white hover:text-yellow-400 transition"
          >
            Search
          </Link>

        </div>

        <div className="border-t border-gray-700 pt-6">
          <p className="text-gray-500 text-sm">
            © 2026 MJ Archive. This is a fan-made website created for
            educational and portfolio purposes.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;