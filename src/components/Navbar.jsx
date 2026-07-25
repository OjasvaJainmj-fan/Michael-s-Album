import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-black border-b border-yellow-500 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-bold text-yellow-400 hover:text-yellow-300 transition"
        >
          MJ Archive
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-6 text-white font-medium">

          <Link
            to="/"
            className="hover:text-yellow-400 transition"
          >
            Home
          </Link>

          <a
            href="/#albums"
            className="hover:text-yellow-400 transition"
          >
            Albums
          </a>

          <Link
            to="/gallery"
            className="hover:text-yellow-400 transition"
          >
            Gallery
          </Link>

          <Link
            to="/musicvideos"
            className="hover:text-yellow-400 transition"
          >
            Music Videos
          </Link>

          <Link
            to="/timeline"
            className="hover:text-yellow-400 transition"
          >
            Timeline
          </Link>

          <Link
            to="/about"
            className="hover:text-yellow-400 transition"
          >
            About
          </Link>

          <Link
            to="/quiz"
            className="hover:text-yellow-400 transition"
          >
            Quiz
          </Link>

          <Link
            to="/search"
            className="bg-yellow-400 text-black px-4 py-2 rounded-full font-semibold hover:bg-yellow-300 transition"
          >
            🔍 Search
          </Link>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;