import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'

const galleryItems = [
  {
    name: 'Love Point Cafe',
    category: 'Cafe exterior',
    image: '/images/love-point-cafe-gallery-exterior.png',
    alt: 'Love Point Cafe exterior in daylight',
  },
  {
    name: 'A cosy corner',
    category: 'Cafe interior',
    image: '/images/love-point-cafe-gallery-moon-interior.png',
    alt: 'Illuminated crescent moon decor inside the cafe',
  },
  {
    name: 'Cafe wall art',
    category: 'Cafe details',
    image: '/images/love-point-cafe-gallery-wall-art.png',
    alt: 'Framed cafe and chai illustrations on a golden wall',
  },
  {
    name: 'Evenings at the cafe',
    category: 'Cafe exterior',
    image: '/images/love-point-cafe-gallery-night.png',
    alt: 'Love Point Cafe warmly lit at night',
  },
  {
    name: 'Inside Love Point Cafe',
    category: 'Cafe interior',
    image: '/images/love-point-cafe-gallery-interior.png',
    alt: 'Seating and crescent moon decor inside the cafe',
  },
  {
    name: 'Meet the team',
    category: 'Our team',
    image: '/images/love-point-cafe-gallery-team.png',
    alt: 'Love Point Cafe team standing behind the counter',
  },
]

function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState(null)
  const closeButtonRef = useRef(null)
  const selectedItem =
    selectedIndex === null ? null : galleryItems[selectedIndex]

  const closePreview = () => {
    setSelectedIndex(null)
  }

  useEffect(() => {
    if (selectedIndex === null) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedIndex])

  return (
    <main id="main-content" tabIndex={-1} className="min-h-screen bg-[#F7F0E7] py-12 md:py-16">
      <div className="mx-auto max-w-6xl px-5 md:px-6">
        <header className="mx-auto mb-9 max-w-2xl border-b border-[#38251F]/10 pb-8 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-[#6B1F32]">
            Love Point Cafe · Biratnagar
          </p>
          <h1 className="mb-3 font-serif text-4xl leading-tight text-[#38251F] sm:text-5xl">
            A look around the cafe
          </h1>
          <p className="max-w-2xl leading-7 text-[#38251F]/70">
            Take a look inside Love Point Cafe, from our cosy interiors to the
            people who make every visit special.
          </p>
        </header>

        <div className="mx-auto grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item, index) => (
            <figure
              key={`${item.name}-${item.category}`}
              className="flex flex-col overflow-hidden rounded-xl border border-[#38251F]/[0.07] bg-white shadow-sm"
            >
              <button
                type="button"
                aria-label={`View ${item.name} in full size`}
                onClick={() => setSelectedIndex(index)}
                className="aspect-[4/3] w-full cursor-zoom-in overflow-hidden bg-[#EFE5DA]"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                />
              </button>
              <figcaption className="flex flex-1 flex-col items-start p-5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-[#6B1F32]">
                  {item.category}
                </p>
                <h2 className="font-serif text-xl text-[#38251F]">
                  {item.name}
                </h2>
                {item.credit && (
                  <p className="mt-3 inline-flex rounded-full bg-[#6B1F32]/[0.06] px-3 py-1 text-xs text-[#6B1F32]">
                    {item.credit}
                  </p>
                )}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedItem.name} full-size photo`}
          className="fixed inset-0 z-[100] flex h-[100dvh] w-screen items-center justify-center bg-black/50 p-4 backdrop-blur-[3px] sm:p-8"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closePreview()
          }}
        >
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close full-size photo"
            onClick={closePreview}
            className="absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-white"
          >
            <X size={24} aria-hidden="true" />
          </button>

          <figure className="flex max-h-full max-w-full flex-col items-center">
            <img
              src={selectedItem.image}
              alt={selectedItem.alt}
              className="max-h-[calc(100dvh-2rem)] max-w-[calc(100vw-2rem)] rounded-lg object-contain shadow-2xl"
            />
          </figure>
        </div>
      )}
    </main>
  )
}

export default Gallery
