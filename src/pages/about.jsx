import { Link } from "react-router-dom";

function About() {
  return (
    <div className="min-h-screen bg-black text-white">

      {/* Header */}
      <div className="bg-gradient-to-r from-black via-gray-900 to-black py-12">

        <Link
          to="/"
          className="ml-8 inline-block bg-yellow-400 text-black px-5 py-2 rounded-full font-semibold hover:bg-yellow-300 transition"
        >
          ← Back Home
        </Link>

        <h1 className="text-5xl font-bold text-yellow-400 text-center mt-8">
          About Michael Jackson
        </h1>

        <p className="text-center text-gray-400 mt-4 text-lg">
          The King of Pop
        </p>

      </div>

      <div className="max-w-6xl mx-auto px-8 py-16">

        <div className="grid md:grid-cols-2 gap-10 items-center">

          <img
            src="/images/mj1.jpg"
            alt="Michael Jackson"
            className="rounded-2xl shadow-lg"
          />

          <div>

            <h2 className="text-4xl font-bold text-yellow-400 mb-6">
              Biography
            </h2>

            <p className="text-gray-300 leading-8">
              Michael Joseph Jackson was born on August 29, 1958, in Gary,
              Indiana, USA. He was an American singer, songwriter, dancer,
              actor, producer, and humanitarian. His remarkable talent,
              innovative performances, and unforgettable music earned him
              the title <span className="text-yellow-400 font-semibold">"King of Pop"</span>.
            </p>

            <p className="text-gray-300 leading-8 mt-6">
              Throughout a career spanning over four decades, Michael
              transformed modern pop music with his incredible vocals,
              energetic dance moves, and groundbreaking music videos.
              His influence continues to shape artists across every
              generation.
            </p>

          </div>

        </div>

        {/* Early Life */}

        <div className="mt-16">

          <h2 className="text-3xl font-bold text-yellow-400 mb-6">
            Early Life
          </h2>

          <p className="text-gray-300 leading-8">
            Michael was the eighth of ten children in the Jackson family.
            He began performing at a very young age with his brothers in
            The Jackson 5. Their success introduced Michael's extraordinary
            voice and stage presence to audiences around the world.
          </p>

        </div>

        {/* Career */}

        <div className="mt-16">

          <h2 className="text-3xl font-bold text-yellow-400 mb-6">
            Musical Career
          </h2>

          <p className="text-gray-300 leading-8">
            Michael's solo career reached worldwide success with albums
            including Off the Wall, Thriller, Bad, Dangerous, HIStory,
            and Invincible. Thriller remains the best-selling album in
            music history.
          </p>

          <p className="text-gray-300 leading-8 mt-5">
            He became famous for songs such as Billie Jean, Beat It,
            Smooth Criminal, Black or White, Earth Song,
            Remember the Time, and You Rock My World.
          </p>

        </div>

        {/* Dance */}

        <div className="mt-16">

          <h2 className="text-3xl font-bold text-yellow-400 mb-6">
            Dance & Innovation
          </h2>

          <p className="text-gray-300 leading-8">
            Michael Jackson revolutionized dance with performances that
            blended precision, creativity, and storytelling. His Moonwalk,
            first performed on television in 1983, became one of the most
            recognized dance moves in entertainment history.
          </p>

        </div>

        {/* Philanthropy */}

        <div className="mt-16">

          <h2 className="text-3xl font-bold text-yellow-400 mb-6">
            Humanitarian Work
          </h2>

          <p className="text-gray-300 leading-8">
            Michael supported numerous charitable causes throughout his
            life. He contributed to organizations focused on children's
            welfare, education, disaster relief, and healthcare. His songs
            such as "Heal the World" and "We Are the World" inspired people
            around the globe to care for others.
          </p>

        </div>

        {/* Legacy */}

        <div className="mt-16">

          <h2 className="text-3xl font-bold text-yellow-400 mb-6">
            Legacy
          </h2>

          <p className="text-gray-300 leading-8">
            Michael Jackson's influence extends far beyond music. His
            artistry transformed music videos into cinematic experiences
            and inspired countless singers, dancers, and performers. Today,
            he remains one of the world's most celebrated entertainers.
          </p>

        </div>

        {/* Statistics */}

        <div className="grid md:grid-cols-4 gap-8 mt-16">

          <div className="bg-[#111] p-6 rounded-xl text-center">
            <h3 className="text-4xl font-bold text-yellow-400">13</h3>
            <p className="mt-2">Grammy Awards</p>
          </div>

          <div className="bg-[#111] p-6 rounded-xl text-center">
            <h3 className="text-4xl font-bold text-yellow-400">400M+</h3>
            <p className="mt-2">Records Sold</p>
          </div>

          <div className="bg-[#111] p-6 rounded-xl text-center">
            <h3 className="text-4xl font-bold text-yellow-400">39</h3>
            <p className="mt-2">Guinness World Records</p>
          </div>

          <div className="bg-[#111] p-6 rounded-xl text-center">
            <h3 className="text-4xl font-bold text-yellow-400">50+</h3>
            <p className="mt-2">Years of Global Influence</p>
          </div>

        </div>

        {/* Quote */}

        <div className="mt-20 text-center border-t border-yellow-500/30 pt-10">

          <p className="text-2xl italic text-gray-300">
            "Let us dream of tomorrow where we can truly love from the soul."
          </p>

          <p className="text-yellow-400 mt-4 text-lg">
            — Michael Jackson
          </p>

        </div>

      </div>

    </div>
  );
}

export default About;