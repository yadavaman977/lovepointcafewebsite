import menuData from '../data/menuData.js'

const inspirationGalleryItems = [
  {
    name: 'Cafe ambience',
    category: 'Cafe atmosphere',
    image:
      'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=75',
    alt: 'Cafe interior',
  },
  {
    name: 'Coffee moment',
    category: 'Cafe favourites',
    image:
      'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=75',
    alt: 'A cup of coffee',
  },
  {
    name: 'A meal shared together',
    category: 'Dining together',
    image:
      'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=900&q=75',
    alt: 'Friends sharing a meal',
  },
  {
    name: 'Fresh from the kitchen',
    category: 'Food preparation',
    image:
      'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=900&q=75',
    alt: 'A chef preparing food',
  },
]

const galleryItems = [
  {
    name: 'Love Point Cafe',
    category: 'Cafe space',
    image: '/images/love-point-cafe-hero.jpg',
    alt: 'Love Point Cafe counter and cafe sign',
    credit: 'Photo by Naman Kunwar',
  },
  ...menuData.map((item) => ({
    name: item.name,
    category: 'Menu favourite',
    image: item.image,
    alt: item.name,
  })),
  ...inspirationGalleryItems,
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
            A look at our cafe and inspiration for the menu. Food, drink, and
            atmosphere images are for visual reference.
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
