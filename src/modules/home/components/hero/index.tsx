"use client"

import { useEffect, useState } from "react"

export default function Hero() {
  const [showScroll, setShowScroll] = useState(true)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowScroll(window.scrollY < 80)
    }

    window.addEventListener("scroll", handleScroll)

    // smooth fade-in on mount
    setTimeout(() => setLoaded(true), 150)

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <img
        src="/NVA.jpeg"
        alt="NVA Bedsheet"
        className="absolute inset-0 h-full w-full object-cover scale-105 transition-transform duration-[4000ms] ease-out hover:scale-110"
      />

      {/* Luxury Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/60" />

      {/* Content */}
      <div
        className={`relative z-10 flex h-full flex-col items-center justify-center text-center px-6 text-white transition-all duration-1000 ease-out ${
          loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <p className="uppercase tracking-[0.5em] text-xs md:text-sm opacity-90 mb-6">
          Welcome to
        </p>

        <h1 className="text-5xl md:text-7xl font-light tracking-[0.2em]">
          NVA.Homes
        </h1>

        <p className="mt-8 text-base md:text-xl font-light max-w-xl leading-relaxed opacity-95">
          Soft textures. Cozy mornings. <br />
          Discover 150+ beautifully crafted bedsheets made for modern homes.
        </p>

        {/* CTA */}
        <a
          href="/store"
          className="mt-12 px-12 py-3 rounded-full bg-[#f6e7e4] text-[#3a2e2e] text-xs md:text-sm tracking-[0.3em] uppercase transition-all duration-300 hover:bg-[#d8a7b1] hover:text-white"
        >
          Discover the Store
        </a>

        {/* Scroll Indicator */}
        {showScroll && (
          <div className="absolute bottom-12 flex flex-col items-center text-xs tracking-widest text-white/90 animate-fadeIn">
            <span className="mb-4 opacity-80">Scroll</span>
            <div className="w-[1px] h-12 bg-white/60 animate-[pulse_2s_infinite]" />
          </div>
        )}
      </div>
    </section>
  )
}