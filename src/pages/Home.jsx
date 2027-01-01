import { useEffect, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock3,
  MapPin,
  Star,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { cafeInfo, createWhatsAppUrl } from '../data/cafeInfo.js'
import fullMenuData from '../data/fullMenuData.js'
import { orderPlatforms } from '../data/orderPlatforms.js'

const googleMapsReviewUrl =
  'https://www.google.com/maps/place/THE+LOVE+POINT+CAFE/@26.4449803,87.2799086,17z/data=!4m8!3m7!1s0x39ef750028be2f3f:0xc38d5b76da5bb64e!8m2!3d26.4449803!4d87.2799086!9m1!1b1!16s%2Fg%2F11xcv41yth'
const orderUrl = createWhatsAppUrl(
  'Hello Love Point Cafe! I would like to place an order.',
)

function shortenReview(text) {
  if (text.length <= 120) {
    return text
  }

  return `${text.slice(0, 120).trimEnd()}...`
}

const reviews = [
  {
    name: 'Naman Kunwar',
    initials: 'NK',
    detail: 'Local Guide · 37 reviews',
    date: '5 months ago',
    text: 'Tried their most demanded item – Matka Chicken Momo – and wow, it was something else. Loaded with cheese, rich gravy, and those big, juicy momo – every bite was packed with flavor. Honestly, one of the best momo I’ve ever had. Now, ₹200 might feel a little steep to some, and yeah, the portion could be more generous. But taste-wise? Absolutely worth every rupee. No regrets at all. Definitely coming back to try more from their menu.',
  },
  {
    name: 'Samir Basnet',
    initials: 'SB',
    detail: 'Local Guide · 11 reviews',
    date: 'a year ago',
    text: 'Promising small cafe, food was good and price also reasonable. Small place but looked very clean.',
  },
]
const heroSlides = [
  {
    image: '/images/love-point-cafe-exterior.png',
    alt: 'Love Point Cafe exterior in Biratnagar',
    position: '48% center',
  },
  {
    image: '/images/love-point-cafe-team.png',
    alt: 'The Love Point Cafe team inside the cafe',
    position: 'center',
  },
]
const cafeSpecials = fullMenuData
  .filter((section) =>
    ['Special Starter', 'Kulhad Pizza'].includes(section.category),
  )
  .map((section) => {
    const isMatkaMomo = section.category === 'Special Starter'

    return {
      name: isMatkaMomo ? 'Matka Mo:Mo' : 'Kulhad Pizza',
      image: section.image,
    }
  })

function Home() {
  const [activeHeroSlide, setActiveHeroSlide] = useState(0)

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveHeroSlide((currentSlide) => (currentSlide + 1) % heroSlides.length)
    }, 3000)

    return () => window.clearInterval(intervalId)
  }, [])

  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-[#F7F0E7]">
      <section className="relative isolate flex min-h-[calc(100svh-5rem)] items-center overflow-hidden bg-[#30201C]">
        <div
          role="group"
          aria-label="Love Point Cafe photos"
          className="absolute inset-0 overflow-hidden"
        >
          <div
            className="flex h-full w-full transition-transform duration-1000 ease-in-out motion-reduce:transition-none"
            style={{ transform: `translateX(-${activeHeroSlide * 100}%)` }}
          >
            {heroSlides.map((slide, index) => (
              <div key={slide.image} className="relative h-full w-full flex-shrink-0">
                <img
                  src={slide.image}
                  alt=""
                  aria-hidden="true"
                  fetchPriority={index === 0 ? 'high' : undefined}
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{ objectPosition: slide.position }}
                />
              </div>
            ))}
          </div>
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#211412]/85 via-[#211412]/60 to-[#211412]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#211412]/55 via-transparent to-[#211412]/20"
        />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-14 py-16 sm:px-20 sm:py-24 lg:py-28">
          <div className="max-w-3xl">
            <p className="mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[2px] text-[#F7D9C2]">
              <MapPin size={15} aria-hidden="true" />
              Love Point Cafe
            </p>
            <h1 className="mb-5 max-w-xl font-serif text-4xl leading-[1.02] tracking-tight text-[#F7F0E7] sm:text-5xl lg:text-7xl">
              A welcoming cafe
              <span className="mt-2 block text-[#E8C79D]">in Biratnagar.</span>
            </h1>
            <p className="mb-7 max-w-lg text-base leading-7 text-[#F7F0E7]/75 md:text-lg">
              Enjoy freshly prepared cafe favourites at our Araniko Marg
              location.
            </p>
            <p className="mb-7 inline-flex items-center gap-2 text-sm text-[#F7F0E7]/80">
              <Clock3 size={16} aria-hidden="true" />
              {cafeInfo.openingHours}
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 rounded-full bg-[#F7F0E7] px-6 py-3.5 text-sm font-semibold text-[#38251F] shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-white"
              >
                View menu
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Contact us
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <a
              href="#reviews"
              className="mt-5 inline-flex items-center gap-2 rounded-lg py-2 text-sm font-medium text-[#F7D9C2] transition-colors hover:text-white"
            >
              See guest reviews
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div
          role="group"
          aria-label="Hero photo controls"
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-between px-3 sm:px-5"
        >
          <button
            type="button"
            onClick={() =>
              setActiveHeroSlide(
                (activeHeroSlide - 1 + heroSlides.length) % heroSlides.length,
              )
            }
            aria-label="Previous cafe photo"
            className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-white/5 text-white/80 opacity-65 backdrop-blur-sm transition-all hover:bg-[#F7F0E7] hover:text-[#38251F] hover:opacity-100 focus-visible:bg-[#F7F0E7] focus-visible:text-[#38251F] focus-visible:opacity-100 active:scale-95 sm:h-12 sm:w-12"
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() =>
              setActiveHeroSlide((activeHeroSlide + 1) % heroSlides.length)
            }
            aria-label="Next cafe photo"
            className="pointer-events-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-white/5 text-white/80 opacity-65 backdrop-blur-sm transition-all hover:bg-[#F7F0E7] hover:text-[#38251F] hover:opacity-100 focus-visible:bg-[#F7F0E7] focus-visible:text-[#38251F] focus-visible:opacity-100 active:scale-95 sm:h-12 sm:w-12"
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
        <nav
          aria-label="Hero photo slides"
          className="absolute inset-x-0 bottom-5 z-20 flex items-center justify-center gap-3 px-5"
        >
          {heroSlides.map((slide, index) => (
            <button
              key={slide.image}
              type="button"
              onClick={() => setActiveHeroSlide(index)}
              aria-label={`Show photo ${index + 1}: ${slide.alt}`}
              aria-pressed={activeHeroSlide === index}
              className={`h-2.5 rounded-full transition-all ${
                activeHeroSlide === index
                  ? 'w-7 bg-white'
                  : 'w-2.5 bg-white/55 hover:bg-white/80'
              }`}
            />
          ))}
        </nav>
      </section>

      <section id="menu" className="bg-white/70 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5 md:mb-10">
            <header>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-[#6B1F32]">
                Our specialities
              </p>
              <h2 className="font-serif text-3xl text-[#38251F] md:text-5xl">
                House specials
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-[#38251F]/60">
                Discover signature selections from the Love Point Cafe menu.
                Food images are for visual reference; actual presentation may
                vary.
              </p>
            </header>
            <Link
              to="/menu"
              className="group inline-flex items-center gap-2 rounded-full border border-[#6B1F32]/25 px-5 py-3 text-sm font-semibold text-[#6B1F32] transition-colors hover:border-[#6B1F32] hover:bg-white"
            >
              Browse full menu
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>
          <div className="mx-auto grid max-w-3xl gap-5 md:grid-cols-2">
            {cafeSpecials.map((special) => (
              <article
                key={special.name}
                className="group overflow-hidden rounded-2xl border border-[#38251F]/[0.08] bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#EFE5DA]">
                  <img
                    src={special.image}
                    alt={special.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <h3 className="font-serif text-xl text-[#38251F] sm:text-2xl">
                    {special.name}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="order-online"
        aria-labelledby="order-online-title"
        className="bg-[#F7F0E7] py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <header className="mb-8 text-center md:mb-10">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-[#6B1F32]">
              Also available
            </p>
            <h2
              id="order-online-title"
              className="font-serif text-3xl text-[#38251F] md:text-5xl"
            >
              Find us on local platforms
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#38251F]/65 md:text-base">
              Love Point Cafe is also listed on these online platforms. Search
              for us in each app.
            </p>
          </header>
          <div className="grid gap-4 md:grid-cols-3">
            {orderPlatforms.map((platform) => (
              <article
                key={platform.name}
                className="flex flex-col rounded-2xl border border-[#38251F]/10 bg-white p-6 shadow-sm"
              >
                <div className="mb-5 flex min-h-12 items-center justify-between">
                  <img
                    src={platform.logo}
                    alt={`${platform.name} logo`}
                    loading="lazy"
                    decoding="async"
                    className="h-12 w-12 rounded-xl border border-[#38251F]/[0.08] bg-white p-1.5 object-contain"
                  />
                  <span className="rounded-full bg-[#6B1F32]/[0.08] px-3 py-1 text-[10px] font-bold uppercase tracking-[1.4px] text-[#6B1F32]">
                    Also available
                  </span>
                </div>
                <h3 className="font-serif text-2xl text-[#38251F]">
                  {platform.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-[#38251F]/65">
                  {platform.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="reviews"
        aria-labelledby="reviews-title"
        className="bg-[#EFE5DA] py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <header className="mb-9 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-[#6B1F32]">
              Guest feedback
            </p>
            <h2
              id="reviews-title"
              className="font-serif text-3xl text-[#38251F] md:text-4xl"
            >
              Guest reviews
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#38251F]/65 md:text-base">
              A few words from people who have visited Love Point Cafe.
            </p>
          </header>
          <div
            className="mx-auto grid max-w-5xl gap-5 md:grid-cols-2"
            role="group"
            aria-label="Google guest review highlights"
          >
            {reviews.map((review) => (
              <article
                key={review.name}
                className="rounded-2xl border border-[#38251F]/10 bg-[#F7F0E7] p-6 shadow-sm"
              >
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#6B1F32] text-sm font-semibold text-white">
                    {review.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-[#38251F]">
                      {review.name}
                    </p>
                    <p className="mt-1 text-xs text-[#38251F]/55">
                      {review.detail} · {review.date}
                    </p>
                  </div>
                </div>
                <div
                  className="mb-3 flex gap-1 text-[#FBBC04]"
                  role="img"
                  aria-label="5 out of 5 stars on Google"
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={15}
                      fill="currentColor"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mb-4 text-sm leading-6 text-[#38251F]/80">
                  “{shortenReview(review.text)}”
                </p>
                <div className="border-t border-[#38251F]/10 pt-4">
                  <p className="text-xs text-[#5F6368]">Google review</p>
                </div>
              </article>
            ))}
          </div>
          <div className="mx-auto mt-7 flex max-w-5xl flex-col items-center justify-between gap-5 rounded-2xl border border-[#38251F]/10 bg-white p-6 text-center sm:flex-row sm:text-left md:px-8">
            <div>
              <h3 className="font-serif text-xl text-[#38251F]">
                More guest reviews
              </h3>
              <p className="mt-1 text-sm text-[#38251F]/70">
                See all reviews or share your experience on Google Maps.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={googleMapsReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#6B1F32]/25 px-5 py-3 text-sm font-semibold text-[#6B1F32] hover:bg-white"
              >
                See all reviews
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a
                href={cafeInfo.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#6B1F32] px-5 py-3 text-sm font-medium text-[#F7F0E7] hover:bg-[#38251F]"
              >
                Write a review
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-12 sm:px-6 md:pb-16">
        <div className="mx-auto max-w-6xl rounded-2xl border border-[#38251F]/10 bg-white p-6 shadow-sm sm:p-8">
          <div className="grid items-center gap-6 md:grid-cols-[1fr_auto] md:gap-10">
            <div className="max-w-2xl">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-[#6B1F32]">
                Visit us
              </p>
              <h2 className="font-serif text-2xl text-[#38251F] sm:text-3xl">
                Plan your visit
              </h2>
              <div className="mt-4 flex flex-col gap-3 text-sm leading-6 text-[#38251F]/70 sm:flex-row sm:flex-wrap sm:gap-x-6">
                <p className="flex items-start gap-2">
                  <MapPin
                    size={17}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-[#6B1F32]"
                  />
                  {cafeInfo.shortAddress}
                </p>
                <p className="flex items-start gap-2">
                  <Clock3
                    size={17}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-[#6B1F32]"
                  />
                  {cafeInfo.openingHours}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={cafeInfo.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#6B1F32] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#38251F]"
              >
                Get directions
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <a
                href={orderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full border border-[#6B1F32]/25 px-5 py-3 text-sm font-semibold text-[#6B1F32] transition-colors hover:bg-[#6B1F32]/[0.05]"
              >
                Order via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
