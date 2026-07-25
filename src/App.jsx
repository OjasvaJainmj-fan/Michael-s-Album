import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";

// Album Pages
import OffTheWall from "./pages/offthewall";
import Thriller from "./pages/thriller";
import Bad from "./pages/bad";
import Dangerous from "./pages/dangerous";
import History from "./pages/history";
import Invincible from "./pages/invincible";

// Other Pages
import Gallery from "./pages/gallery";
import Timeline from "./pages/timeline";
import About from "./pages/about";
import MusicVideos from "./pages/musicvideos";
import Quiz from "./pages/Quiz";

// Search
import Search from "./pages/Search";
import SongDetail from "./pages/SongDetail";

import "./styles/index.css";

function App() {
  return (
    <Routes>
      {/* Home */}
      <Route path="/" element={<Home />} />

      {/* Album Pages */}
      <Route path="/albums/off-the-wall" element={<OffTheWall />} />
      <Route path="/albums/thriller" element={<Thriller />} />
      <Route path="/albums/bad" element={<Bad />} />
      <Route path="/albums/dangerous" element={<Dangerous />} />
      <Route path="/albums/history" element={<History />} />
      <Route path="/albums/invincible" element={<Invincible />} />

      {/* Other Pages */}
      <Route path="/gallery" element={<Gallery />} />
      <Route path="/timeline" element={<Timeline />} />
      <Route path="/about" element={<About />} />
      <Route path="/musicvideos" element={<MusicVideos />} />
      <Route path="/quiz" element={<Quiz />} />

      {/* Search */}
      <Route path="/search" element={<Search />} />

      {/* Song Details */}
      <Route path="/song/:id" element={<SongDetail />} />
    </Routes>
  );
}

export default App;