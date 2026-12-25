import { ArrowRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cafeInfo } from '../data/cafeInfo.js'

function About() {
  return (
    <main id="main-content" tabIndex={-1} className="bg-[#F7F0E7]">
      <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 md:px-6 md:py-20 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 lg:order-1">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[3px] text-[#6B1F32]">
            About Love Point Cafe
          </p>
          <h1 className="mb-6 max-w-xl font-serif text-4xl leading-tight text-[#38251F] sm:text-5xl md:text-6xl">
            A cafe in Biratnagar.
          </h1>
          <p className="mb-8 max-w-xl leading-7 text-[#38251F]/75">
            You&apos;ll find us at {cafeInfo.shortAddress}. Our menu includes
            momos, chowmein, fries, and other cafe favourites.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-full bg-[#6B1F32] px-6 py-3.5 text-sm font-medium text-[#F7F0E7] shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-[#38251F]"
            >
              See the menu
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#6B1F32]/20 px-6 py-3.5 text-sm font-medium text-[#6B1F32] transition-colors hover:bg-white"
            >
              <MapPin size={16} aria-hidden="true" />
              Find us
            </Link>
          </div>
        </div>

        <figure className="relative order-1 min-h-[320px] overflow-hidden rounded-2xl bg-[#38251F] shadow-md lg:order-2 lg:min-h-[500px]">
          <img
            src="/images/love-point-cafe-hero.jpg"
            alt="The counter and cafe interior at Love Point Cafe"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#211412]/75 via-transparent to-transparent"
          />
          <figcaption className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3 text-white">
            <span className="font-serif text-xl">Love Point Cafe · Biratnagar</span>
            <span className="rounded-full border border-white/25 bg-black/25 px-3 py-1.5 text-xs backdrop-blur-sm">
              Photo by Naman Kunwar
            </span>
          </figcaption>
        </figure>
      </section>
    </main>
  )
}

export default About
