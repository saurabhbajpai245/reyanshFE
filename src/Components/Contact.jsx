
import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    service: 'Construction Planning',
    message: '',
  })

  const phoneNumbers = ['9317005574', '8894686419']

  const whatsappMessage = encodeURIComponent(
    `Hello Reyansh Construction,

I would like to enquire about your construction consultancy services.

Name: ${form.name}
Phone: ${form.phone}
Service: ${form.service}
Project Details: ${form.message}`
  )

  function handleSubmit(e) {
    e.preventDefault()

    const emailBody = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nService: ${form.service}\nProject Details: ${form.message}`
    )

    window.location.href =
      `mailto:info@reyanshconstruction.com?subject=${encodeURIComponent('Construction Consultancy Enquiry')}&body=${emailBody}`
  }

  return (
    <section id="contact" className="bg-ivory px-5 py-20 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">

        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold sm:text-sm">
            Get In Touch
          </p>

          <h2 className="mt-5 font-heading text-4xl font-semibold leading-tight sm:text-5xl">
            Let's Talk About
            <span className="block text-navy-light">Your Next Project.</span>
          </h2>

          <p className="mt-5 max-w-xl leading-8 text-navy-light">
            Have a construction project in mind? Get in touch with Reyansh
            Construction to discuss your requirements and explore the next steps.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">

          {/* Contact information */}
          <div className="bg-navy p-7 text-ivory sm:p-10">
            <h3 className="font-heading text-2xl font-semibold">
              Contact Information
            </h3>

            <p className="mt-3 text-sm leading-7 text-ivory/70">
              Reach out to discuss your construction consultancy requirements.
            </p>

            <div className="mt-9 space-y-7">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-gold">
                  Call Us
                </p>

                <div className="mt-3 space-y-2">
                  {phoneNumbers.map((phone) => (
                    <a
                      key={phone}
                      style={{textDecoration: 'underline'}}
                      href={`tel:${phone}`}
                      className="block text-lg font-medium transition hover:text-gold-light"
                    >
                      +91 {phone}
                    </a>
                  ))}
                </div>
              </div>

              <div className="border-t border-ivory/15 pt-6">
                <p className="text-xs uppercase tracking-[0.2em] text-gold">
                  Our Address
                </p>

                <p className="mt-3 text-sm leading-7 text-ivory/80">
                  Village Simsa, PO Chhiyal,
                  <br />
                  Tehsil Manali, District Kullu,
                  <br />
                  Himachal Pradesh – 175131
                </p>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Village+Simsa%2C+PO+Chhiyal%2C+Manali%2C+Kullu%2C+Himachal+Pradesh+175131"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex text-sm font-semibold text-gold-light hover:text-white"
                >
                  View on Google Maps →
                </a>
              </div>

              <div className="border-t border-ivory/15 pt-6">
                <p className="text-xs uppercase tracking-[0.2em] text-gold">
                  WhatsApp
                </p>

                <a
                  href={`https://wa.me/919317005574?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-3 bg-gold px-5 py-3 text-sm font-semibold text-navy transition hover:bg-gold-light"
                >
                  Start an Enquiry <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* Enquiry form */}
          <div className="border border-navy/10 bg-white p-6 sm:p-10">
            <h3 className="font-heading text-2xl font-semibold">
              Tell Us About Your Project
            </h3>

            <p className="mt-2 text-sm leading-6 text-navy-light">
              Share a few details so you can start the conversation.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div>
                <label htmlFor="contact-name" className="mb-2 block text-sm font-medium">
                  Full Name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Enter your name"
                  className="w-full border border-navy/15 bg-ivory/40 px-4 py-3 outline-none transition focus:border-gold"
                />
              </div>

              <div>
                <label htmlFor="contact-phone" className="mb-2 block text-sm font-medium">
                  Phone Number
                </label>

                <input
                  id="contact-phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  pattern="[0-9+\s()-]{10,18}"
                  value={form.phone}
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value })
                  }
                  placeholder="Enter your phone number"
                  className="w-full border border-navy/15 bg-ivory/40 px-4 py-3 outline-none transition focus:border-gold"
                />
              </div>

              <div>
                <label htmlFor="contact-service" className="mb-2 block text-sm font-medium">
                  Service Required
                </label>

                <select
                  id="contact-service"
                  value={form.service}
                  onChange={(e) =>
                    setForm({ ...form, service: e.target.value })
                  }
                  className="w-full border border-navy/15 bg-ivory/40 px-4 py-3 outline-none focus:border-gold"
                >
                  <option>Construction Planning</option>
                  <option>Project Consultancy</option>
                  <option>Site Supervision Guidance</option>
                  <option>Renovation Consultancy</option>
                  <option>Material & Quality Guidance</option>
                  <option>Other Enquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium">
                  Project Details
                </label>

                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  placeholder="Tell us briefly about your project..."
                  className="w-full resize-y border border-navy/15 bg-ivory/40 px-4 py-3 outline-none transition focus:border-gold"
                />
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-3 bg-navy px-6 py-4 text-sm font-semibold text-ivory transition hover:bg-navy-light"
              >
                Send Enquiry by Email <span aria-hidden="true">→</span>
              </button>

              <p className="text-xs leading-5 text-navy/60">
                Your email application will open with the enquiry details.
                No information is stored or sent to a server by this form.
              </p>

              <a
                href={`https://wa.me/919317005574?text=${whatsappMessage}`}
                target="_blank"
                rel="noreferrer"
                className="flex w-full items-center justify-center border border-gold px-6 py-4 text-sm font-semibold transition hover:bg-gold/10"
              >
                Alternatively, enquire on WhatsApp
              </a>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
