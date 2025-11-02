const features = [
  {
    number: '01',
    title: 'Track Every Urge',
    description: 'Log what you want to buy the moment the impulse hits. See when and where they&apos;re targeting you most.',
    imageUrl: '/feature-1.jpg',
  },
  {
    number: '02',
    title: 'Expose Your Triggers',
    description: 'Discover which tactics work on you—ads, emotions, FOMO. Knowledge is your first defense.',
    imageUrl: '/feature-2.jpg',
  },
  {
    number: '03',
    title: 'Data Over Marketing',
    description: 'Get an objective score based on YOUR needs and patterns, not their sales funnel.',
    imageUrl: '/feature-3.jpg',
  },
];

export default function Features() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-content mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <div
              key={index}
              className="brutalist-border relative overflow-hidden"
              style={{
                backgroundImage: `url(${feature.imageUrl})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                minHeight: '400px',
              }}
            >
              {/* Dark overlay for text readability */}
              <div className="absolute inset-0" style={{ backgroundColor: 'rgba(44, 40, 40, 0.6)' }} />

              {/* Content */}
              <div className="relative z-10 p-10 h-full flex flex-col justify-end">
                <div className="font-heading text-5xl text-red mb-4">
                  {feature.number}
                </div>
                <h3 className="font-heading text-2xl text-white mb-4">
                  {feature.title}
                </h3>
                <p className="font-body text-base text-white">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
