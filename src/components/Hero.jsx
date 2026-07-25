function Hero() {
  return (
    <section
      className="relative h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: "url('/images/mj-bg.jpg')",
      }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <div className="relative z-10 text-center px-6">

        <h1 className="text-6xl md:text-8xl font-bold text-yellow-400 mb-6">
          Michael Jackson
        </h1>

        <p className="text-xl md:text-3xl text-white mb-8">
          The King of Pop
        </p>

        <p className="max-w-2xl mx-auto text-gray-300 mb-10 leading-8">
          Explore every studio album, iconic songs, awards,
          unforgettable performances, and the extraordinary
          legacy of one of the greatest entertainers in history.
        </p>

        <a
          href="#albums"
          className="bg-yellow-400 text-black px-8 py-4 rounded-full font-bold hover:bg-yellow-300 transition duration-300"
        >
          Explore Albums
        </a>

      </div>
    </section>
  );
}

export default Hero;