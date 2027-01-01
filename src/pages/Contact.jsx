import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { cafeInfo, createWhatsAppUrl } from '../data/cafeInfo.js'

function Contact() {
  const whatsappUrl = createWhatsAppUrl(
    'Hello Love Point Cafe! I have a question.',
  )

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-screen bg-[#F7F0E7] py-10 md:py-14"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <header className="mx-auto mb-8 max-w-2xl border-b border-[#38251F]/10 pb-7 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-[#6B1F32]">
            Visit us in Biratnagar
          </p>
          <h1 className="mb-3 font-serif text-4xl leading-tight text-[#38251F] sm:text-5xl">
            Get in touch
          </h1>
          <p className="max-w-xl leading-7 text-[#38251F]/70">
            Call, message us on WhatsApp, or open directions in Google Maps.
          </p>
        </header>

        <section
          aria-label="Contact options"
          className="mx-auto mb-8 grid max-w-5xl gap-4 sm:grid-cols-2"
        >
          <article className="flex flex-col rounded-xl border border-[#38251F]/[0.06] bg-white p-6 shadow-sm">
            <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#6B1F32]/[0.08] text-[#6B1F32]">
              <Phone size={20} aria-hidden="true" />
            </span>
            <h2 className="font-serif text-xl text-[#38251F]">Call the cafe</h2>
            <p className="mt-2 flex-1 text-sm leading-6 text-[#38251F]/65">
              Speak with us about your visit or order.
            </p>
            <a
              href={`tel:${cafeInfo.phone}`}
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#6B1F32] transition-colors hover:text-[#38251F]"
            >
              {cafeInfo.phoneDisplay}
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </article>

          <article className="flex flex-col rounded-xl border border-[#38251F]/[0.06] bg-white p-6 shadow-sm">
            <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#6B1F32]/[0.08] text-[#6B1F32]">
              <MessageCircle size={20} aria-hidden="true" />
            </span>
            <h2 className="font-serif text-xl text-[#38251F]">
              Message on WhatsApp
            </h2>
            <p className="mt-2 flex-1 text-sm leading-6 text-[#38251F]/65">
              Send a question directly to the cafe.
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#6B1F32] transition-colors hover:text-[#38251F]"
            >
              Start a WhatsApp chat
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </article>
        </section>

        <section
          aria-labelledby="location-heading"
          className="mx-auto grid max-w-5xl gap-5 lg:grid-cols-[0.8fr_1.2fr]"
        >
          <div className="flex flex-col items-start justify-center rounded-2xl bg-[#EFE5DA] p-7 md:p-9">
            <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#6B1F32] shadow-sm">
              <MapPin size={22} aria-hidden="true" />
            </span>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-[#6B1F32]">
              Visit Love Point Cafe
            </p>
            <h2
              id="location-heading"
              className="mb-4 font-serif text-3xl text-[#38251F]"
            >
              Find us in Biratnagar
            </h2>
            <address className="mb-5 not-italic leading-7 text-[#38251F]/75">
              {cafeInfo.address}
            </address>
            <a
              href={cafeInfo.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#6B1F32] px-5 py-3 text-sm font-medium text-white shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-[#38251F]"
            >
              Open Google Maps
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl border border-[#38251F]/[0.08] bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#38251F]/10 px-5 py-4 md:px-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[2px] text-[#6B1F32]">
                  Map
                </p>
                <h3 className="mt-1 font-serif text-lg text-[#38251F]">
                  Love Point Cafe · Biratnagar
                </h3>
              </div>
              <a
                href={cafeInfo.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Love Point Cafe directions in Google Maps"
                className="inline-flex items-center gap-1 text-sm font-semibold text-[#6B1F32] hover:text-[#38251F]"
              >
                Directions
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
            <iframe
              title="Map showing Love Point Cafe in Biratnagar"
              src="https://maps.google.com/maps?q=26.4449803,87.2799086&z=16&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[320px] w-full border-0 sm:h-[380px]"
            />
          </div>
        </section>

        <section
          aria-labelledby="faq-heading"
          className="mx-auto mt-12 max-w-3xl md:mt-14"
        >
          <header className="mb-6 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[3px] text-[#6B1F32]">
              Orders and hours
            </p>
            <h2
              id="faq-heading"
              className="font-serif text-3xl text-[#38251F] md:text-4xl"
            >
              Common questions
            </h2>
          </header>

          <div className="divide-y divide-[#38251F]/10 rounded-2xl border border-[#38251F]/[0.06] bg-white px-5 shadow-sm">
            <details className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-[#38251F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B1F32] [&::-webkit-details-marker]:hidden">
                How do I order?
                <ChevronDown
                  aria-hidden="true"
                  className="h-5 w-5 flex-shrink-0 text-[#6B1F32] transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 pr-8 leading-relaxed text-[#38251F]/70">
                Browse the{' '}
                <Link
                  to="/menu"
                  className="text-[#6B1F32] underline underline-offset-4"
                >
                  menu
                </Link>{' '}
                and choose Order on WhatsApp to send your request directly to
                the cafe.
              </p>
            </details>

            <details className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-[#38251F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6B1F32] [&::-webkit-details-marker]:hidden">
                What are your opening hours?
                <ChevronDown
                  aria-hidden="true"
                  className="h-5 w-5 flex-shrink-0 text-[#6B1F32] transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="mt-3 pr-8 leading-relaxed text-[#38251F]/70">
                We&apos;re open from {cafeInfo.openingHours}.
              </p>
            </details>
          </div>
        </section>
      </div>
    </main>
  )
}

export default Contact
