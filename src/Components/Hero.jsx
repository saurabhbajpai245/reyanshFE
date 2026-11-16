
export default function Hero() {
    return (
      <section
        id="home"
        className="relative isolate flex min-h-[680px] items-center overflow-hidden bg-navy sm:min-h-[740px]"
      >
        {/* Background image */}
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2200&q=85')",
          }}
        />
  
        {/* Image overlay */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ivory via-ivory/90 to-ivory/20 sm:via-ivory/80" />
  
        <div className="mx-auto w-full max-w-7xl px-5 py-20 lg:px-8 lg:py-28">
          <div className="max-w-3xl">
  
            <div className="mb-7 flex items-center gap-4">
              <span className="h-px w-10 bg-gold sm:w-14" />
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-navy-light sm:text-sm">
                Construction Consultancy
              </p>
            </div>
  
            <h1 className="font-heading text-5xl font-semibold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
              Building Your Vision.
              <span className="mt-2 block text-navy-light">
                Guiding Every Step.
              </span>
            </h1>
  
            <p className="mt-7 max-w-xl text-base leading-8 text-navy-light sm:text-lg">
              Reyansh Construction provides expert construction consultancy
              services to help turn your ideas into thoughtfully planned,
              quality-built spaces.
            </p>
  
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              
<a
  href="#services"
  className="inline-flex min-h-14 items-center justify-center gap-3 whitespace-nowrap rounded-sm bg-navy px-6 py-4 text-sm font-semibold !text-white transition duration-300 hover:bg-navy-light sm:px-7"
>
  <span>Explore Our Services</span>
  <span aria-hidden="true" className="text-lg leading-none">
    →
  </span>
</a>

  
              <a
                href="#contact"
                className="inline-flex min-h-14 items-center justify-center rounded-sm border border-gold bg-ivory/70 px-7 py-4 text-sm font-semibold text-navy transition hover:bg-gold/15"
              >
                Talk to Our Experts
              </a>
            </div>
  
            <div className="mt-12 flex items-start gap-3">
              <span className="mt-1 text-xl text-gold" aria-hidden="true">
                ◆
              </span>
              <div>
                <p className="text-sm font-semibold">
                  Your Trusted Construction Consultant
                </p>
                <p className="mt-1 text-xs leading-6 tracking-[0.12em] text-navy-light">
                  PLANNING · GUIDANCE · QUALITY
                </p>
              </div>
            </div>
  
          </div>
        </div>
  
        {/* Bottom decorative accent */}
        <div className="absolute bottom-0 left-0 h-1 w-32 bg-gold sm:w-48" />
      </section>
    )
  }
  