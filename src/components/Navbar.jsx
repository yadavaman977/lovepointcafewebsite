
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { orderPlatforms } from '../data/orderPlatforms.js'
import cafeLogo from '../assets/logo/love-point-cafe.png'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ]
  const navLinkClass = ({ isActive }) =>
    `rounded-full px-3 py-2 text-sm transition-colors hover:bg-[#6B1F32]/[0.06] hover:text-[#6B1F32] ${
      isActive
        ? 'bg-[#6B1F32]/[0.08] font-semibold text-[#6B1F32]'
        : 'text-[#38251F]'
    }`

  useEffect(() => {
    if (!isOpen) return undefined

    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setIsOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    function closeOnHistoryChange() {
      setIsOpen(false)
    }

    window.addEventListener('keydown', closeOnEscape)
    window.addEventListener('popstate', closeOnHistoryChange)
    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      window.removeEventListener('popstate', closeOnHistoryChange)
    }
  }, [isOpen])

  return (
    <header className="sticky top-0 z-40 border-b border-[#6B1F32]/10 bg-[#F7F0E7]/95 shadow-sm backdrop-blur-xl">
      <nav
        aria-label="Primary"
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-2.5 md:px-6 md:py-3"
      >
        <Link
          to="/"
          onClick={() => setIsOpen(false)}
          aria-label="Love Point Cafe home"
          className="inline-flex items-center rounded-lg transition-opacity hover:opacity-80"
        >
          <img
            src={cafeLogo}
            alt=""
            className="h-14 w-[4.5rem] object-contain"
          />
        </Link>

        <div className="hidden md:flex items-center gap-9">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={navLinkClass}
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        <a
          href={orderPlatforms[0].url}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden rounded-full bg-[#6B1F32] px-6 py-3 text-sm font-medium text-[#F7F0E7] shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-[#38251F] md:block"
        >
          Order Now
        </a>

        <button
          ref={menuButtonRef}
          onClick={() => setIsOpen(!isOpen)}
          type="button"
          className="rounded-full p-2.5 text-[#6B1F32] transition hover:bg-[#6B1F32]/10 md:hidden"
          aria-label={isOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isOpen}
          aria-controls={isOpen ? 'mobile-navigation' : undefined}
        >
          {isOpen ? (
            <X size={26} aria-hidden="true" />
          ) : (
            <Menu size={26} aria-hidden="true" />
          )}
        </button>
      </nav>

      {isOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="flex flex-col gap-1 border-t border-[#6B1F32]/10 px-5 pb-5 pt-3 md:hidden"
        >
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={(linkState) =>
                `${navLinkClass(linkState)} rounded-xl px-4 py-3`
              }
            >
              {link.name}
            </NavLink>
          ))}

          <a
            href={orderPlatforms[0].url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 rounded-full bg-[#6B1F32] px-5 py-3 text-center text-sm font-medium text-[#F7F0E7] shadow-sm transition-colors hover:bg-[#38251F]"
          >
            Order Now on Mero Kinmel
          </a>
        </nav>
      )}
    </header>
  )
}

export default Navbar
