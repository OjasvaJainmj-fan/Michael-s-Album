import { Link } from "react-router-dom";

function MusicVideos() {
  const videos = [
    {
      title: "Billie Jean (Motown 25 Performance)",
      album: "Thriller",
      year: 1983,
      description:
        "Michael Jackson performs Billie Jean at Motown 25, introducing the Moonwalk to television audiences.",
      url: "https://www.youtube.com/watch?v=CauNjt2j-BM",
    },
    {
      title: "Thriller",
      album: "Thriller",
      year: 1983,
      description:
        "The groundbreaking short film that transformed the music video industry.",
      url: "https://www.youtube.com/results?search_query=Michael+Jackson+Thriller+Official+Video",
    },
    {
      title: "Beat It",
      album: "Thriller",
      year: 1983,
      description:
        "A legendary rock-inspired music video featuring unforgettable choreography.",
      url: "https://www.youtube.com/results?search_query=Michael+Jackson+Beat+It+Official+Video",
    },
    {
      title: "Bad",
      album: "Bad",
      year: 1987,
      description:
        "Directed by Martin Scorsese, one of Michael's most iconic short films.",
      url: "https://www.youtube.com/results?search_query=Michael+Jackson+Bad+Official+Video",
    },
    {
      title: "Smooth Criminal",
      album: "Bad",
      year: 1988,
      description:
        "Featuring the famous anti-gravity lean and cinematic storytelling.",
      url: "https://www.youtube.com/results?search_query=Michael+Jackson+Smooth+Criminal+Official+Video",
    },
    {
      title: "Black or White",
      album: "Dangerous",
      year: 1991,
      description:
        "A worldwide hit celebrating unity and equality.",
      url: "https://www.youtube.com/results?search_query=Michael+Jackson+Black+or+White+Official+Video",
    },
    {
      title: "Remember the Time",
      album: "Dangerous",
      year: 1992,
      description:
        "An epic short film set in Ancient Egypt.",
      url: "https://www.youtube.com/results?search_query=Michael+Jackson+Remember+the+Time+Official+Video",
    },
    {
      title: "Jam",
      album: "Dangerous",
      year: 1992,
      description:
        "Features basketball legend Michael Jordan.",
      url: "https://www.youtube.com/results?search_query=Michael+Jackson+Jam+Official+Video",
    },
    {
      title: "Earth Song",
      album: "HIStory",
      year: 1995,
      description:
        "A powerful environmental anthem.",
      url: "https://www.youtube.com/results?search_query=Michael+Jackson+Earth+Song+Official+Video",
    },
    {
      title: "You Rock My World",
      album: "Invincible",
      year: 2001,
      description:
        "A short film starring Michael Jackson and Chris Tucker.",
      url: "https://www.youtube.com/results?search_query=Michael+Jackson+You+Rock+My+World+Official+Video",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white py-10 px-6">

      <Link
        to="/"
        className="inline-block bg-yellow-400 text-black px-5 py-2 rounded-full font-semibold hover:bg-yellow-300 transition"
      >
        ← Back Home
      </Link>

      <h1 className="text-5xl font-bold text-yellow-400 text-center mt-8">
        Michael Jackson Music Videos
      </h1>

      <p className="text-center text-gray-400 mt-4 mb-12">
        Watch some of Michael Jackson's most legendary music videos and performances.
      </p>

      <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-7xl mx-auto">

        {videos.map((video, index) => (
          <div
            key={index}
            className="bg-[#111] rounded-2xl overflow-hidden border border-gray-700 hover:border-yellow-400 transition duration-300 shadow-lg"
          >
            <div className="p-6">

              <h2 className="text-3xl font-bold text-yellow-400">
                {video.title}
              </h2>

              <p className="text-gray-400 mt-2">
                {video.album} • {video.year}
              </p>

              <p className="text-gray-300 mt-5 leading-7">
                {video.description}
              </p>

              <a
                href={video.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block mt-6 bg-yellow-400 text-black px-6 py-3 rounded-full font-semibold hover:bg-yellow-300 transition"
              >
                ▶ Watch on YouTube
              </a>

            </div>
          </div>
        ))}

      </div>

    </div>
  );
}

export default MusicVideos;