import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { cafeInfo, createWhatsAppUrl } from '../data/cafeInfo.js'
import cafeLogo from '../assets/logo/love-point-cafe.png'
import SocialLinks from './SocialLinks'

function Footer() {
  const whatsappUrl = createWhatsAppUrl(
    'Hello Love Point Cafe! I would like to place an order.',
  )

  return (
    <footer className="border-t border-[#F7F0E7]/10 bg-[#30201C] text-[#F7F0E7]">
      <div className="mx-auto grid max-w-6xl gap-9 px-5 py-10 md:grid-cols-[1fr_0.7fr_1.3fr] md:px-6 md:py-12">
        <div>
          <Link
            to="/"
            aria-label="Love Point Cafe home"
            className="inline-flex items-center rounded-lg transition-opacity hover:opacity-80"
          >
            <img
              src={cafeLogo}
              alt=""
              className="h-24 w-32 object-contain"
            />
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-6 text-[#F7F0E7]/70">
            Momos, chowmein, and fries in Biratnagar.
          </p>
          <div className="mt-4">
            <SocialLinks />
          </div>
        </div>

        <div>
          <h2 className="mb-4 font-serif text-lg">Explore</h2>
          <nav
            aria-label="Footer"
            className="flex flex-col items-start gap-2 text-sm text-[#F7F0E7]/70"
          >
            <Link to="/menu" className="transition-colors hover:text-white">
              Menu
            </Link>
            <Link to="/about" className="transition-colors hover:text-white">
              About
            </Link>
            <Link to="/gallery" className="transition-colors hover:text-white">
              Gallery
            </Link>
            <Link to="/contact" className="transition-colors hover:text-white">
              Contact
            </Link>
          </nav>
        </div>

        <div>
          <h2 className="mb-3 font-serif text-lg">Visit</h2>
          <p className="text-sm leading-6 text-[#F7F0E7]/70">
            {cafeInfo.shortAddress}
          </p>
          <p className="mt-3 text-sm text-[#F7F0E7]/70">
            Hours: {cafeInfo.openingHours}
          </p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#F7F0E7]/70">
            <a
              href={`tel:${cafeInfo.phone}`}
              className="transition-colors hover:text-white"
            >
              {cafeInfo.phoneDisplay}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              WhatsApp
            </a>
            <a
              href={cafeInfo.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-white"
            >
              Directions
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-5 py-4 text-center text-xs text-[#F7F0E7]/55 md:px-6">
        © {new Date().getFullYear()} Love Point Cafe
      </div>
    </footer>
  )
}

export default Footer