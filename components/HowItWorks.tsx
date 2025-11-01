const steps = [
  {
    number: '01',
    title: 'Catch the Impulse',
    description: 'Something caught your eye? Log it in Pause before you click &ldquo;buy.&rdquo;',
  },
  {
    number: '02',
    title: 'Examine the Urge',
    description: 'Track when, where, and why you want it. Patterns reveal manipulation.',
  },
  {
    number: '03',
    title: 'Decide for Yourself',
    description: 'Get a score based on your data, not their agenda. Buy, wait, or walk away—on your terms.',
  },
];

export default function HowItWorks() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-narrow mx-auto">
        <h2 className="font-heading text-4xl md:text-5xl text-black text-center mb-16">
          How It Works
        </h2>

        <div className="space-y-16">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col md:flex-row md:items-start gap-6">
              <div className="font-heading text-5xl text-red flex-shrink-0">
                {step.number}
              </div>
              <div>
                <h3 className="font-heading text-2xl text-black mb-3">
                  {step.title}
                </h3>
                <p className="font-body text-lg text-black">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
