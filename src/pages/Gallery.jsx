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
          {galleryItems.map((item) => (
            <figure
              key={`${item.name}-${item.category}`}
              className="flex flex-col overflow-hidden rounded-xl border border-[#38251F]/[0.07] bg-white shadow-sm"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#EFE5DA]">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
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
    </main>
  )
}

export default Gallery
