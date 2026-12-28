import { useState } from 'react'
import { ChevronLeft, ChevronRight, Download, MessageCircle } from 'lucide-react'
import fullMenuData from '../data/fullMenuData.js'
import { createWhatsAppUrl } from '../data/cafeInfo.js'

const ITEMS_PER_PAGE = 6

function Menu() {
  const [selectedCategory, setSelectedCategory] = useState('Mo:Mo')
  const [currentPage, setCurrentPage] = useState(1)

  const selectedSection =
    fullMenuData.find((section) => section.category === selectedCategory) ||
    fullMenuData[0]

  const pageCount = Math.ceil(selectedSection.items.length / ITEMS_PER_PAGE)
  const firstItemIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const visibleItems = selectedSection.items.slice(
    firstItemIndex,
    firstItemIndex + ITEMS_PER_PAGE,
  )

  let gridColumns = 'sm:grid-cols-2 lg:grid-cols-3'
  if (visibleItems.length === 1) {
    gridColumns = 'mx-auto max-w-xl grid-cols-1'
  } else if (visibleItems.length === 2) {
    gridColumns = 'sm:grid-cols-2'
  }

  function chooseCategory(category) {
    setSelectedCategory(category)
    setCurrentPage(1)
  }

  function showPreviousPage() {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1)
    }
  }

  function showNextPage() {
    if (currentPage < pageCount) {
      setCurrentPage(currentPage + 1)
    }
  }

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-screen bg-[#F7F0E7] px-5 py-10 text-[#38251F] md:py-14"
    >
      <div className="mx-auto max-w-6xl md:px-1">
        <div className="grid gap-5 md:grid-cols-[205px_minmax(0,1fr)] md:items-start">
          <header className="mb-3 flex w-full flex-col items-center justify-center text-center md:col-start-2">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-[#6B1F32]">
              Love Point Cafe
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl">Menu</h1>
            <p className="mt-3 text-sm leading-6 text-[#38251F]/70">
              Choose a category to see the items and prices. Order directly on
              WhatsApp.
            </p>
          </header>

          <div className="min-w-0 md:hidden">
            <label className="sr-only" htmlFor="menu-category-select">
              Choose a menu category
            </label>
            <select
              id="menu-category-select"
              value={selectedCategory}
              onChange={(event) => chooseCategory(event.target.value)}
              className="w-full rounded-xl border border-[#38251F]/10 bg-white px-4 py-3 text-base text-[#38251F] shadow-sm"
            >
              {fullMenuData.map((section) => (
                <option key={section.category} value={section.category}>
                  {section.category}
                </option>
              ))}
            </select>
          </div>

          <nav
            aria-labelledby="menu-categories-heading"
            className="hidden min-w-0 rounded-xl border border-[#38251F]/10 bg-white p-3 shadow-sm md:block"
          >
            <h2
              id="menu-categories-heading"
              className="mb-2 px-2 text-xs font-semibold uppercase tracking-[1.5px] text-[#38251F]/60"
            >
              Categories
            </h2>
            <div className="space-y-1">
              {fullMenuData.map((section) => (
                <button
                  key={section.category}
                  type="button"
                  aria-pressed={selectedCategory === section.category}
                  onClick={() => chooseCategory(section.category)}
                  className={`w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                    selectedCategory === section.category
                      ? 'bg-[#6B1F32] text-white'
                      : 'text-[#38251F] hover:bg-[#F7F0E7]'
                  }`}
                >
                  {section.category}
                </button>
              ))}
            </div>
          </nav>

          <section aria-labelledby="selected-menu-category" className="min-w-0">
            <header className="mb-5 text-center">
              <h2
                id="selected-menu-category"
                className="font-serif text-2xl sm:text-3xl"
              >
                {selectedSection.category}
              </h2>
              <p className="mt-1 text-sm text-[#38251F]/60">
                {selectedSection.items.length}{' '}
                {selectedSection.items.length === 1 ? 'item' : 'items'}
              </p>
            </header>

            <div className={`grid gap-4 ${gridColumns}`}>
              {visibleItems.map((item) => (
                <article
                  key={item.name}
                  className="overflow-hidden rounded-xl border border-[#38251F]/10 bg-white shadow-sm"
                >
                  <img
                    src={selectedSection.image}
                    alt={item.name}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <div className="flex items-center justify-between gap-3 p-4">
                    <div className="min-w-0">
                      <h3 className="font-medium leading-5">{item.name}</h3>
                      <p className="mt-1 text-sm font-semibold text-[#6B1F32]">
                        Rs. {item.price}
                      </p>
                    </div>
                    <a
                      href={createWhatsAppUrl(
                        `Hello Love Point Cafe! I would like to order ${item.name} (Rs. ${item.price}).`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Order ${item.name} for Rs. ${item.price} on WhatsApp`}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#6B1F32] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#38251F]"
                    >
                      <MessageCircle size={14} aria-hidden="true" />
                      Order
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {pageCount > 1 && (
              <div className="mt-6 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={showPreviousPage}
                  disabled={currentPage === 1}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#38251F]/15 bg-white px-3 py-2 text-sm font-medium text-[#6B1F32] transition-colors hover:bg-[#F7F0E7] disabled:cursor-not-allowed disabled:text-[#38251F]/35 disabled:hover:bg-white"
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                  Previous
                </button>
                <span
                  aria-live="polite"
                  className="text-sm text-[#38251F]/65"
                >
                  Page {currentPage} of {pageCount}
                </span>
                <button
                  type="button"
                  onClick={showNextPage}
                  disabled={currentPage === pageCount}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#38251F]/15 bg-white px-3 py-2 text-sm font-medium text-[#6B1F32] transition-colors hover:bg-[#F7F0E7] disabled:cursor-not-allowed disabled:text-[#38251F]/35 disabled:hover:bg-white"
                >
                  Next
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
            )}
          </section>
        </div>

        <section className="mx-auto mt-9 flex max-w-6xl flex-col items-center justify-between gap-4 rounded-xl border border-[#38251F]/10 bg-white p-5 text-center sm:flex-row sm:text-left">
          <div>
            <h2 className="font-serif text-xl">Original menu PDF</h2>
            <p className="mt-1 text-sm text-[#38251F]/65">
              Download the complete 2083 menu.
            </p>
          </div>
          <a
            href="/cafe-menu-2083.pdf"
            download="Love-Point-Cafe-Menu-2083.pdf"
            className="inline-flex items-center gap-2 rounded-full bg-[#6B1F32] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#38251F]"
          >
            <Download size={16} aria-hidden="true" />
            Download menu
          </a>
        </section>
      </div>
    </main>
  )
}

export default Menu
