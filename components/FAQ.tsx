const faqs = [
  {
    question: 'Is this a budgeting app?',
    answer: 'No. Pause doesn&apos;t track your bank account or manage your money. It tracks your impulses. What you do with that information is up to you.',
  },
  {
    question: 'Do you sell my data?',
    answer: 'Absolutely not. I actually don&apos;t know how to do that. I mean, I can find out, but I&apos;m not interested in doing that. Leftist, remember?',
  },
  {
    question: 'Will this make me stop buying things?',
    answer: 'Pause won&apos;t stop you from buying anything. It gives you a breather to ask yourself: &ldquo;Is this actually me wanting this, or is it them?&rdquo; What you do with that pause is your choice.',
  },
  {
    question: 'Why &ldquo;Pause&rdquo;?',
    answer: 'Because the system wants you to buy now. The impulse, the urgency, the FOMO—designed to eliminate thinking time. Pause gives you that time back.',
  },
];

export default function FAQ() {
  return (
    <section className="section-padding bg-white">
      <div className="max-w-narrow mx-auto">
        <h2 className="font-heading text-4xl md:text-5xl text-black text-center mb-16">
          FAQ
        </h2>

        <div className="space-y-10">
          {faqs.map((faq, index) => (
            <div key={index}>
              <h3 className="font-body text-xl font-bold text-black mb-3">
                <span className="text-red">Q:</span> {faq.question}
              </h3>
              <p className="font-body text-lg text-black pl-6">
                <span className="text-black font-medium">A:</span> {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
