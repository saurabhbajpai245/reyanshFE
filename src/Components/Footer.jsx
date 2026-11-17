
const footerLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'Why Choose Us', href: '#why-us' },
    { label: 'Contact', href: '#contact' },
  ]
  
  export default function Footer() {
    return (
      <footer className="bg-navy px-5 text-ivory lg:px-8">
        <div className="mx-auto max-w-7xl py-14 sm:py-16">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr] lg:gap-16">
  
            <div>
              <a href="#home" className="inline-block">
                <span className="font-heading text-3xl font-semibold tracking-[0.12em]">
                  REYANSH
                </span>
  
                <span className="mt-1 block text-xs tracking-[0.45em] text-gold">
                  CONSTRUCTION
                </span>
              </a>
  
              <p className="mt-5 max-w-sm text-sm leading-7 text-ivory/70">
                Construction consultancy focused on thoughtful planning,
                practical guidance, and better-informed project decisions.
              </p>
            </div>
  
            <div>
              <h3 className="font-heading text-xl font-semibold">
                Quick Links
              </h3>
  
              <ul className="mt-5 space-y-3">
                {footerLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-ivory/70 transition hover:text-gold-light"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
  
            <div>
              <h3 className="font-heading text-xl font-semibold">
                Get In Touch
              </h3>
  
              <div className="mt-5 space-y-4 text-sm leading-7 text-ivory/70">
                <a href="tel:9317005574" className="block hover:text-gold-light">
                  +91 9317005574
                </a>
  
                <a href="tel:8894686419" className="block hover:text-gold-light">
                  +91 8894686419
                </a>
  
                <p>
                  Village Simsa, PO Chhiyal,
                  <br />
                  Tehsil Manali, District Kullu,
                  <br />
                  Himachal Pradesh – 175131
                </p>
  
                <a
                  href="https://wa.me/919317005574"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex border-b border-gold pb-1 font-semibold text-gold-light hover:text-white"
                >
                  Chat on WhatsApp →
                </a>
              </div>
            </div>
          </div>
  
          <div className="mt-12 flex flex-col gap-3 border-t border-ivory/15 pt-6 text-xs text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} Reyansh Construction. All rights reserved.
            </p>
    
            <a href="#home" className="transition hover:text-gold-light">
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    )
  }
  