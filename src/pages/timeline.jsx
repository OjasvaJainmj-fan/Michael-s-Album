import { Link } from "react-router-dom";

function Timeline() {
  const events = [
    {
      year: "1958",
      title: "Birth",
      description:
        "Michael Joseph Jackson was born on August 29, 1958, in Gary, Indiana, USA.",
    },
    {
      year: "1964",
      title: "The Jackson 5",
      description:
        "Began performing with his brothers in The Jackson 5, showing extraordinary talent from a young age.",
    },
    {
      year: "1979",
      title: "Off the Wall",
      description:
        "Released his first major solo album 'Off the Wall', featuring hits like 'Don't Stop 'Til You Get Enough' and 'Rock with You'.",
    },
    {
      year: "1982",
      title: "Thriller",
      description:
        "Released 'Thriller', which became the best-selling album of all time with over 70 million copies sold worldwide.",
    },
    {
      year: "1983",
      title: "Moonwalk",
      description:
        "Introduced the legendary Moonwalk during the Motown 25 television special while performing 'Billie Jean'.",
    },
    {
      year: "1984",
      title: "Grammy Awards",
      description:
        "Won a record eight Grammy Awards in one night for the success of Thriller.",
    },
    {
      year: "1987",
      title: "Bad",
      description:
        "Released the album 'Bad', producing five consecutive No. 1 singles on the Billboard Hot 100.",
    },
    {
      year: "1991",
      title: "Dangerous",
      description:
        "Released 'Dangerous', featuring classics like 'Black or White' and 'Remember the Time'.",
    },
    {
      year: "1995",
      title: "HIStory",
      description:
        "Released the double album 'HIStory: Past, Present and Future, Book I'.",
    },
    {
      year: "2001",
      title: "Invincible",
      description:
        "Released 'Invincible', his final studio album.",
    },
    {
      year: "2009",
      title: "Legacy",
      description:
        "Michael Jackson passed away on June 25, 2009. His music and influence continue to inspire millions around the world.",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white py-10 px-6">

      {/* Back Button */}
      <Link
        to="/"
        className="inline-block bg-yellow-400 text-black px-5 py-2 rounded-full font-semibold hover:bg-yellow-300 transition"
      >
        ← Back Home
      </Link>

      {/* Heading */}
      <h1 className="text-5xl font-bold text-yellow-400 text-center mt-8">
        Michael Jackson Timeline
      </h1>

      <p className="text-center text-gray-400 mt-4 mb-14">
        A journey through the life and career of the King of Pop.
      </p>

      {/* Timeline */}
      <div className="max-w-4xl mx-auto border-l-4 border-yellow-400 pl-8">

        {events.map((event, index) => (
          <div key={index} className="relative mb-12">

            {/* Circle */}
            <div className="absolute -left-11 top-2 w-6 h-6 bg-yellow-400 rounded-full border-4 border-black"></div>

            {/* Content */}
            <h2 className="text-2xl font-bold text-yellow-400">
              {event.year}
            </h2>

            <h3 className="text-xl font-semibold mt-2">
              {event.title}
            </h3>

            <p className="text-gray-400 mt-3 leading-7">
              {event.description}
            </p>

          </div>
        ))}

      </div>

      {/* Quote */}
      <div className="text-center mt-16 border-t border-yellow-500/20 pt-10">
        <p className="italic text-2xl text-gray-300">
          "If you enter this world knowing you are loved and you leave this world knowing the same, then everything that happens in between can be dealt with."
        </p>

        <p className="text-yellow-400 mt-4 font-semibold">
          — Michael Jackson
        </p>
      </div>

    </div>
  );
}

export default Timeline;