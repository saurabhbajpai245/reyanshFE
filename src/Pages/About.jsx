
export default function About() {
    return (
      <section id="about" className="bg-ivory px-5 py-20 sm:py-28 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
  
          {/* Image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"
              alt="Thoughtfully designed modern residential space"
              className="h-[350px] w-full object-cover sm:h-[480px]"
              loading="lazy"
            />
  
            <div className="absolute -bottom-5 right-0 bg-navy px-6 py-5 text-ivory sm:-right-5 sm:px-9 sm:py-7">
              <p className="font-heading text-2xl text-gold">Your Vision</p>
              <p className="mt-1 text-sm">Our guidance, every step.</p>
            </div>
  
            <div className="absolute -left-2 -top-2 -z-10 h-full w-full border border-gold sm:-left-4 sm:-top-4" />
          </div>
  
          {/* Content */}
          <div className="pt-5 lg:pt-0">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold sm:text-sm">
              About Reyansh Construction
            </p>
  
            <h2 className="mt-5 font-heading text-4xl font-semibold leading-tight sm:text-5xl">
              Better Decisions.
              <span className="mt-2 block text-navy-light">
                Stronger Foundations.
              </span>
            </h2>
  
            <p className="mt-6 text-base leading-8 text-navy-light">
              Every successful construction project begins with a clear plan.
              Reyansh Construction aims to help clients navigate the construction
              journey with informed decisions, practical guidance, and attention
              to quality.
            </p>
  
            <p className="mt-4 text-base leading-8 text-navy-light">
              From understanding your requirements to coordinating important
              project stages, our consultancy approach focuses on clarity,
              thoughtful planning, and your vision for the finished space.
            </p>
  
            <a
              href="#services"
              className="mt-8 inline-flex items-center gap-3 border-b border-gold pb-2 text-sm font-semibold transition hover:text-gold"
            >
              Discover Our Services <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>
    )
  }
  