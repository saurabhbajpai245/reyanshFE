
const benefits = [
    {
      number: '01',
      title: 'Practical Guidance',
      description:
        'Understand your options and make informed decisions at important stages of your project.',
    },
    {
      number: '02',
      title: 'Quality-Focused Approach',
      description:
        'Keep workmanship, material considerations, and quality checkpoints in focus.',
    },
    {
      number: '03',
      title: 'Clear Communication',
      description:
        'Get clarity on project requirements, priorities, and the next steps.',
    },
    {
      number: '04',
      title: 'Client-Centred Planning',
      description:
        'Keep your requirements, preferences, and project objectives at the centre of the discussion.',
    },
  ]
  
  export default function WhyChooseUs() {
    return (
      <section id="why-us" className="bg-navy px-5 py-20 text-ivory sm:py-28 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
  
          {/* Introduction */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold sm:text-sm">
              The Reyansh Approach
            </p>
  
            <h2 className="mt-5 font-heading text-4xl font-semibold leading-tight sm:text-5xl">
              Construction Decisions,
              <span className="block text-gold-light">
                Made with Clarity.
              </span>
            </h2>
  
            <p className="mt-6 max-w-lg leading-8 text-ivory/75">
              Construction involves many decisions, from initial planning to
              material selection and execution. The right guidance can help you
              approach those decisions with greater clarity and confidence.
            </p>
  
            <a
              href="#contact"
              className="mt-9 inline-flex items-center gap-3 bg-gold px-6 py-4 text-sm font-semibold text-navy transition hover:bg-gold-light"
            >
              Let's Discuss Your Project
              <span aria-hidden="true">→</span>
            </a>
          </div>
  
          {/* Benefits */}
          <div className="grid gap-0 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <article
                key={benefit.number}
                className="border-t border-ivory/20 py-7 sm:px-5 sm:py-8 first:sm:pl-0 sm:[&:nth-child(2)]:border-l sm:[&:nth-child(2)]:pl-7"
              >
                <span className="font-heading text-3xl text-gold">
                  {benefit.number}
                </span>
  
                <h3 className="mt-5 font-heading text-xl font-semibold">
                  {benefit.title}
                </h3>
  
                <p className="mt-3 text-sm leading-7 text-ivory/70">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>
  
        </div>
      </section>
    )
  }
  