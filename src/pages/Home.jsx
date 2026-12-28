import { useEffect, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Star,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { cafeInfo, createWhatsAppUrl } from '../data/cafeInfo.js'
import menuData from '../data/menuData.js'
import { orderPlatforms } from '../data/orderPlatforms.js'

const googleMapsReviewUrl =
  'https://www.google.com/maps/place/THE+LOVE+POINT+CAFE/@26.4449803,87.2799086,17z/data=!4m8!3m7!1s0x39ef750028be2f3f:0xc38d5b76da5bb64e!8m2!3d26.4449803!4d87.2799086!9m1!1b1!16s%2Fg%2F11xcv41yth'
const orderUrl = createWhatsAppUrl(
  'Hello Love Point Cafe! I would like to place an order.',
)

function orderItemUrl(item) {
  return createWhatsAppUrl(
    `Hello Love Point Cafe! I would like to order ${item.name} (Rs. ${item.price}).`,
  )
}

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
const reviewGroups = [reviews, reviews]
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
              Biratnagar · Araniko Marg
            </p>
            <h1 className="mb-5 max-w-xl font-serif text-4xl leading-[1.02] tracking-tight text-[#F7F0E7] sm:text-5xl lg:text-7xl">
              Momos, chowmein
              <span className="mt-2 block text-[#E8C79D]">and more.</span>
            </h1>
            <p className="mb-7 max-w-lg text-base leading-7 text-[#F7F0E7]/75 md:text-lg">
              Find us on Araniko Marg in Biratnagar. Browse the menu or send an
              order online.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 rounded-full bg-[#F7F0E7] px-6 py-3.5 text-sm font-semibold text-[#38251F] shadow-md transition duration-200 hover:-translate-y-0.5 hover:bg-white"
              >
                Explore the menu
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                href={orderPlatforms[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                Order on Mero Kinmel
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
            <a
              href="#reviews"
              className="mt-5 inline-flex items-center gap-2 rounded-lg py-2 text-sm font-medium text-[#F7D9C2] transition-colors hover:text-white"
            >
              Read guest reviews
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

      <section id="menu" className="bg-white/70 py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5 md:mb-10">
            <header>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-[#6B1F32]">
                From the menu
              </p>
              <h2 className="font-serif text-3xl text-[#38251F] md:text-5xl">
                Cafe favourites
              </h2>
              <p className="mt-2 text-sm text-[#38251F]/60">
                Food images are for visual reference; actual presentation may vary.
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
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {menuData.slice(0, 3).map((item) => (
              <article
                key={item.name}
                className="overflow-hidden rounded-xl border border-[#38251F]/[0.07] bg-white shadow-sm"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <div className="mb-3 flex items-start justify-between gap-4">
                    <h3 className="font-serif text-xl text-[#38251F]">
                      {item.name}
                    </h3>
                    <span className="shrink-0 rounded-full bg-[#6B1F32]/[0.07] px-3 py-1 text-sm font-semibold text-[#6B1F32]">
                      Rs. {item.price}
                    </span>
                  </div>
                  <p className="mb-5 min-h-12 text-sm leading-6 text-[#38251F]/65">
                    {item.description}
                  </p>
                  <a
                    href={orderItemUrl(item)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#6B1F32] transition hover:gap-3"
                  >
                    Order this
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="order-online"
        aria-labelledby="order-online-title"
        className="bg-[#F7F0E7] py-14 md:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <header className="mb-8 text-center md:mb-10">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-[#6B1F32]">
              Order online
            </p>
            <h2
              id="order-online-title"
              className="font-serif text-3xl text-[#38251F] md:text-5xl"
            >
              Find us on your favorite platform
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[#38251F]/65 md:text-base">
              Choose a platform to browse and order. Mero Kinmel links directly
              to the Love Point Cafe menu.
            </p>
          </header>
          <div className="grid gap-4 md:grid-cols-3">
            {orderPlatforms.map((platform, index) => (
              <article
                key={platform.name}
                className="flex flex-col rounded-2xl border border-[#38251F]/10 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <div className="mb-5 flex min-h-12 items-center justify-between">
                  <img
                    src={platform.logo}
                    alt={`${platform.name} logo`}
                    loading="lazy"
                    decoding="async"
                    className="h-12 max-w-36 rounded-lg object-contain"
                  />
                  {index === 0 && (
                    <span className="rounded-full bg-[#6B1F32]/[0.08] px-3 py-1 text-xs font-semibold text-[#6B1F32]">
                      Cafe menu
                    </span>
                  )}
                </div>
                <h3 className="font-serif text-2xl text-[#38251F]">
                  {platform.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-[#38251F]/65">
                  {platform.description}
                </p>
                <a
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 self-start rounded-full bg-[#6B1F32] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#38251F]"
                >
                  {platform.action}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="reviews"
        aria-labelledby="reviews-title"
        className="bg-[#EFE5DA] py-12 md:py-16"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <header className="mb-7 text-center">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-[#6B1F32]">
              Google Maps
            </p>
            <h2
              id="reviews-title"
              className="font-serif text-3xl text-[#38251F] md:text-4xl"
            >
              Guest reviews
            </h2>
          </header>
          <div className="mx-auto max-w-4xl">
            <div
              className="review-marquee"
              role="group"
              aria-label="Google guest review highlights"
            >
              <div className="review-track">
                {reviewGroups.map((reviewGroup, groupIndex) => {
                  const isDuplicate = groupIndex === 1

                  return (
                    <div
                      key={groupIndex}
                      className={`review-track-group${isDuplicate ? ' review-track-duplicate' : ''}`}
                      aria-hidden={isDuplicate}
                    >
                      {reviewGroup.map((review) => (
                        <article
                          key={review.name}
                          className="review-card w-[min(82vw,28rem)] flex-shrink-0 rounded-2xl border border-[#38251F]/10 bg-[#F7F0E7] p-5 shadow-sm transition-shadow duration-300 hover:shadow-lg"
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
                            <p className="text-xs text-[#5F6368]">
                              Google review
                            </p>
                          </div>
                        </article>
                      ))}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
          <div className="review-cta mx-auto mt-7 flex max-w-4xl flex-col items-center justify-between gap-5 rounded-3xl border border-[#38251F]/10 bg-[#F7F0E7] p-6 text-center sm:flex-row sm:text-left md:px-8">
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
                className="group inline-flex items-center gap-2 rounded-full border border-[#6B1F32]/25 px-5 py-3 text-sm font-semibold text-[#6B1F32] transition duration-200 hover:-translate-y-0.5 hover:bg-white"
              >
                See all reviews
                <ArrowUpRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <a
                href={cafeInfo.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#6B1F32] px-5 py-3 text-sm font-medium text-[#F7F0E7] transition duration-200 hover:-translate-y-0.5 hover:bg-[#38251F]"
              >
                Write a review
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-12 sm:px-6 md:pb-16">
        <div className="mx-auto max-w-6xl rounded-2xl bg-[#38251F] px-6 py-9 text-[#F7F0E7] sm:px-9 md:px-12 md:py-12">
          <div className="grid items-end gap-7 md:grid-cols-[1fr_auto] md:gap-10">
            <div className="max-w-2xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[2px] text-[#F7D9C2]">
                Find us in Biratnagar
              </p>
              <h2 className="mb-3 font-serif text-3xl md:text-5xl">
                Come by for a bite
              </h2>
              <p className="text-sm leading-6 text-[#F7F0E7]/75">
                {cafeInfo.shortAddress}
              </p>
              <p className="mt-2 text-sm text-[#F7F0E7]/75">
                Hours: {cafeInfo.openingHours}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#F7F0E7] px-5 py-3 text-sm font-semibold text-[#38251F] transition-colors hover:bg-white"
              >
                Visit the cafe
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                href={orderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full border border-white/30 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                Order on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Home
