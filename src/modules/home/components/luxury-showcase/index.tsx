"use client"

import { useEffect, useRef, useState } from "react"

function ScrollBlock({
  title,
  text,
  image,
  direction,
}: {
  title: string
  text: string
  image: string
  direction: "left" | "right"
}) {
  const ref = useRef<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true)
      },
      { threshold: 0.3 }
    )

    if (ref.current) observer.observe(ref.current)

    return () => observer.disconnect()
  }, [])

  const initialTranslate =
    direction === "left" ? "-translate-x-12" : "translate-x-12"

  return (
    <div
      ref={ref}
      className={`flex flex-col md:flex-row items-center gap-12 px-6 md:px-12 max-w-6xl mx-auto
      transition-all duration-1000 
      ease-[cubic-bezier(0.22,1,0.36,1)]
      ${
        visible
          ? "opacity-100 translate-x-0"
          : `opacity-0 ${initialTranslate}`
      }`}
    >
      {direction === "left" && (
        <div className="flex-1">
          <h2 className="text-3xl md:text-4xl font-light text-[#3a2e2e]">
            {title}
          </h2>
          <p className="mt-5 text-[#7a6b6b] text-base leading-relaxed">
            {text}
          </p>
          <a
            href="/store"
            className="inline-block mt-6 px-8 py-3 rounded-full bg-[#f6e7e4] text-[#3a2e2e] text-sm transition hover:bg-[#d8a7b1] hover:text-white"
          >
            Explore Collection
          </a>
        </div>
      )}

      <img
        src={image}
        alt={title}
        className="flex-1 rounded-3xl shadow-lg"
      />

      {direction === "right" && (
        <div className="flex-1">
          <h2 className="text-3xl md:text-4xl font-light text-[#3a2e2e]">
            {title}
          </h2>
          <p className="mt-5 text-[#7a6b6b] text-base leading-relaxed">
            {text}
          </p>
          <a
            href="/store"
            className="inline-block mt-6 px-8 py-3 rounded-full bg-[#f6e7e4] text-[#3a2e2e] text-sm transition hover:bg-[#d8a7b1] hover:text-white"
          >
            Explore Collection
          </a>
        </div>
      )}
    </div>
  )
}

export default function LuxuryShowcase() {
  return (
    <section className="py-20 space-y-24 bg-[#fdf6f3]">
      <ScrollBlock
        title="Floral Collection"
        text="Elegant botanical patterns crafted for serene modern bedrooms."
        image="/bed1.jpeg"
        direction="right"
      />

      <ScrollBlock
        title="Minimal Textures"
        text="Soft breathable cotton for calm and refined interiors."
        image="/bed2.jpeg"
        direction="left"
      />

      <ScrollBlock
        title="Premium Comfort"
        text="Designed for luxurious sleep experiences every single night."
        image="/bed3.jpeg"
        direction="right"
      />
    </section>
  )
}