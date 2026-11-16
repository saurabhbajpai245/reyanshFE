
const projects = [
    {
      number: '01',
      category: 'Residential Design',
      title: 'Modern Mountain Homes',
      description: 'Thoughtful spaces designed around their surroundings.',
      image:
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85',
    },
    {
      number: '02',
      category: 'Contemporary Architecture',
      title: 'Modern Living Spaces',
      description: 'A considered approach to layouts, materials, and finishes.',
      image:
        'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85',
    },
    {
      number: '03',
      category: 'Interiors & Renovation',
      title: 'Refined Interior Spaces',
      description: 'Practical ideas for comfortable and functional spaces.',
      image:
        'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85',
    },
  ]
  
  export default function Projects() {
    return (
      <section id="projects" className="bg-white px-5 py-20 sm:py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
  
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold sm:text-sm">
                Architectural Inspiration
              </p>
  
              <h2 className="mt-5 max-w-2xl font-heading text-4xl font-semibold leading-tight sm:text-5xl">
                Spaces That Inspire.
                <span className="block text-navy-light">
                  Ideas That Last.
                </span>
              </h2>
            </div>
  
            <a
              href="#contact"
              className="inline-flex w-fit items-center gap-3 border-b border-gold pb-2 text-sm font-semibold hover:text-gold"
            >
              Discuss Your Project <span aria-hidden="true">→</span>
            </a>
          </div>
  
          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article key={project.number} className="group">
                <div className="relative overflow-hidden bg-white">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-[300px] w-full object-cover transition duration-700 group-hover:scale-105 sm:h-[360px]"
                  />
  
                  <span className="absolute left-4 top-4 bg-ivory px-4 py-2 text-xs font-semibold tracking-widest">
                    {project.number}
                  </span>
                </div>
  
                <div className="border-b border-navy/15 py-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">
                    {project.category}
                  </p>
  
                  <h3 className="mt-3 font-heading text-2xl font-semibold">
                    {project.title}
                  </h3>
  
                  <p className="mt-3 text-sm leading-7 text-navy-light">
                    {project.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
  
          <p className="mt-7 text-xs leading-6 text-navy/60">
            The images above are illustrative references, not representations of
            completed Reyansh Construction projects.
          </p>
        </div>
      </section>
    )
  }
  