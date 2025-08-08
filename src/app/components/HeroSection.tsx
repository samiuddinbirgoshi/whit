'use client'

import { useRouter } from 'next/navigation'

export default function HeroSection() {
  const router = useRouter()

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80)'
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <div className="mb-6">
          {/* Optional tagline can be uncommented if needed */}
          {/* <div className="inline-block border border-white/30 px-4 py-2 text-sm tracking-wider mb-6">
            CANADIAN HOLDING COMPANY
          </div> */}
        </div>

        <h1 className="text-5xl md:text-7xl font-light mb-6 leading-tight">
          WHITFIELD'S 
          <br />
          <span className="text-5xl md:text-7xl font-light mb-6 leading-tight">HOLDINGS</span>
        </h1>

        <p className="text-xl md:text-2xl font-light mb-8 text-gray-200 max-w-2xl mx-auto leading-relaxed">
          Building Value Across Real Estate, Hospitality, and Energy
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="#holdings"
            className="border border-white hover:bg-white hover:text-black text-white px-8 py-3 text-sm font-medium tracking-wider transition-colors duration-200"
          >
            LEARN MORE
          </a>
          <button
            onClick={() => router.push('/portfolio')}
            className="border border-white hover:bg-white hover:text-black text-white px-8 py-3 text-sm font-medium tracking-wider transition-colors duration-200"
          >
            VIEW PORTFOLIO
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white">
        <div className="animate-bounce">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}