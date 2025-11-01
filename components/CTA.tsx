export default function CTA() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-tight mx-auto text-center">
        <h2 className="font-heading text-5xl md:text-6xl text-red mb-4">
          Coming Soon
        </h2>
        <p className="font-body text-xl text-black mb-10">
          iOS & Android
        </p>

        {/* App Store Badges - Grayed out */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <div className="grayscale opacity-50">
            <img
              src="/app-store-badge.svg"
              alt="Download on the App Store (Coming Soon)"
              className="h-14"
            />
          </div>
          <div className="grayscale opacity-50">
            <img
              src="/google-play-badge.png"
              alt="Get it on Google Play (Coming Soon)"
              className="h-14"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
