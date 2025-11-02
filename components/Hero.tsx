export default function Hero() {
  return (
    <section
      className="relative h-screen flex items-center justify-center"
      style={{
        backgroundImage: 'url(/hero-bg.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0" style={{ backgroundColor: 'rgba(44, 40, 40, 0.4)' }} />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <h1 className="font-heading text-6xl md:text-7xl lg:text-8xl text-red mb-6 text-shadow-strong">
          PAUSE
        </h1>
        <p className="font-heading text-2xl md:text-3xl text-white mb-6 text-shadow-strong">
          Defeat capitalism one cancelled purchase at a time.
        </p>
        <p className="font-body text-lg md:text-xl text-white max-w-2xl mx-auto text-shadow-strong">
          Track your impulses, see through the manipulation. Every purchase is a vote.
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-white rounded-full animate-bounce" />
        </div>
      </div>
    </section>
  );
}
