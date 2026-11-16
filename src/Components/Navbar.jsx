
import { useState } from 'react'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Projects', href: '#projects' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Why Us', href: '#why-us' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-navy/10 bg-ivory/95 backdrop-blur-md">
      <nav className="mx-auto flex min-h-20 max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

        {/* Brand */}
        <a href="#home" className="shrink-0" aria-label="Reyansh Construction home">
          <span className="font-heading text-2xl font-bold tracking-[0.12em] sm:text-3xl">
            REYANSH
          </span>
          <span className="mt-0.5 block text-[10px] tracking-[0.48em] text-gold sm:text-xs">
            CONSTRUCTION
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-6 lg:flex xl:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium transition-colors hover:text-gold"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Contact and mobile menu */}
        <div className="flex items-center gap-3">
          <a
            href="tel:9317005574"
            className="hidden text-sm font-semibold leading-6 sm:block"
          >
            9317005574
            <span className="block text-xs font-normal text-navy-light">
              8894686419
            </span>
          </a>

          <a
            href="#contact"
            className="hidden rounded-full bg-gold px-5 py-3 text-sm font-semibold transition hover:bg-gold-light sm:inline-flex"
          >
            Get In Touch
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-navy/15 text-2xl lg:hidden"
          >
            {menuOpen ? '×' : '☰'}
          </button>
        </div>
      </nav>

      {/* Mobile navigation */}
      {menuOpen && (
        <div className="border-t border-navy/10 bg-ivory px-5 py-5 lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-sm font-medium transition hover:bg-gold/10"
              >
                {link.name}
              </a>
            ))}

            <a
              href="tel:8894686419"
              className="mt-3 border-t border-navy/10 px-3 pt-4 text-sm font-semibold"
            >
              Call us: 9317005574 / 8894686419
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
