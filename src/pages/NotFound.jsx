import { ArrowRight, Coffee } from 'lucide-react'
import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex min-h-[65vh] items-center justify-center bg-[#F7F0E7] px-5 py-16"
    >
      <section className="w-full max-w-xl rounded-xl border border-[#38251F]/[0.06] bg-white px-6 py-10 text-center shadow-sm sm:px-10">
        <span className="mx-auto mb-6 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#6B1F32]/[0.08] text-[#6B1F32]">
          <Coffee size={28} aria-hidden="true" />
        </span>
        <h1 className="mb-3 font-serif text-7xl text-[#38251F]">404</h1>
        <p className="mb-8 text-[#38251F]/70">
          This page doesn’t exist.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-[#6B1F32] px-6 py-3.5 text-sm font-medium text-[#F7F0E7] shadow-sm transition duration-200 hover:-translate-y-0.5 hover:bg-[#38251F]"
        >
          Back to Home
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </section>
    </main>
  )
}

export default NotFound
