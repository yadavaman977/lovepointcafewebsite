
import { useEffect, useRef } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ChatWidget from './components/ChatWidget'

import Home from './pages/Home'
import Menu from './pages/Menu'
import About from './pages/About'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

const pageMetadata = {
  '/': {
    title: 'Love Point Cafe | Biratnagar',
    description:
      'Visit Love Point Cafe in Biratnagar for freshly prepared momos, chowmein, fries, and cafe favourites.',
  },
  '/menu': {
    title: 'Menu | Love Point Cafe',
    description:
      'Explore momos, chowmein, fries, and other freshly prepared favourites at Love Point Cafe.',
  },
  '/about': {
    title: 'About | Love Point Cafe',
    description:
      'Learn about Love Point Cafe, a welcoming cafe serving freshly prepared favourites in Biratnagar.',
  },
  '/gallery': {
    title: 'Gallery | Love Point Cafe',
    description:
      'View menu items from Love Point Cafe, including momos, chowmein, and fries.',
  },
  '/contact': {
    title: 'Contact | Love Point Cafe',
    description:
      'Find Love Point Cafe on Araniko Marg in Biratnagar or contact us by phone and WhatsApp.',
  },
}

function RouteEffects() {
  const { pathname } = useLocation()
  const previousPathname = useRef(pathname)

  useEffect(() => {
    const normalizedPath =
      pathname === '/' ? '/' : pathname.replace(/\/+$/, '').toLowerCase()
    const metadata = pageMetadata[normalizedPath] || {
      title: 'Page Not Found | Love Point Cafe',
      description: 'The requested page could not be found.',
    }

    document.title = metadata.title
    const description = document.querySelector('meta[name="description"]')
    if (description) {
      description.setAttribute('content', metadata.description)
    }
    if (previousPathname.current !== pathname) {
      document.getElementById('main-content')?.focus({ preventScroll: true })
      previousPathname.current = pathname
    }
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <RouteEffects />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[#6B1F32] focus:px-4 focus:py-3 focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
      <ChatWidget />
    </BrowserRouter>
  )
}

export default App
