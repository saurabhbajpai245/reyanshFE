
const services = [
  {
    number: '01',
    icon: '⌂',
    title: 'Construction',
    description:
      'End-to-end construction solutions with a focus on quality, planning, and reliable execution.',
  },
  {
    number: '02',
    icon: '⌂',
    title: 'Residential Projects',
    description:
      'Build your dream home with thoughtful planning, quality materials, and attention to every detail.',
  },
  {
    number: '03',
    icon: '▤',
    title: 'Commercial Projects',
    description:
      'Practical construction solutions for commercial spaces designed around functionality and business needs.',
  },
  {
    number: '04',
    icon: '◇',
    title: 'Hotel Renovation & Upgrades',
    description:
      'Transform and upgrade hotel spaces with modern designs, improved functionality, and quality finishes.',
  },
];
  
  export default function Services() {
    return (
      <section id="services" className="bg-ivory px-5 py-20 sm:py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
  
          {/* Section heading */}
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold sm:text-sm">
              What We Offer
            </p>
  
            <h2 className="mt-5 font-heading text-4xl font-semibold leading-tight sm:text-5xl">
              Guidance for Every Stage
            </h2>
  
            <p className="mt-5 leading-8 text-navy-light">
              Thoughtful construction consultancy to help you plan with clarity,
              make informed decisions, and move forward with confidence.
            </p>
  
            <div className="mx-auto mt-7 h-px w-16 bg-gold" />
          </div>
  
          {/* Services grid */}
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="group border border-navy/10 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-gold hover:shadow-xl hover:shadow-navy/5 sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <span className="font-heading text-4xl text-gold">
                    {service.icon}
                  </span>
  
                  <span className="text-xs tracking-[0.2em] text-navy/40">
                    {service.number}
                  </span>
                </div>
  
                <h3 className="mt-8 font-heading text-2xl font-semibold">
                  {service.title}
                </h3>
  
                <p className="mt-4 text-sm leading-7 text-navy-light">
                  {service.description}
                </p>
  
                <a
                  href="#contact"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold transition group-hover:text-gold"
                >
                  Enquire Now <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>
  
          {/* <p className="mt-8 text-center text-xs leading-6 text-navy/60">
            Specific services and deliverables can be tailored to your project
            requirements.
          </p> */}
        </div>
      </section>
    )
  }
  