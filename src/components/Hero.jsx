export default function Hero() {
  return (
    <section
      id="home"
      className="h-screen bg-cover bg-center relative"
      style={{ backgroundImage: "url('/hero.jpg')" }}
    >
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <div className="relative z-10 flex flex-col justify-center items-center h-full text-white text-center px-4">
        <h2 className="text-4xl md:text-6xl font-bold mb-4">
          Welcome to Sogo Hotel
        </h2>
        <p className="mb-8 max-w-xl">
          Experience luxury and comfort with top-class service.
        </p>
        <a
          href="#rooms"
          className="bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-400"
        >
          Book a Room
        </a>
      </div>
    </section>
  );
}
