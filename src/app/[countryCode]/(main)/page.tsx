import { Metadata } from "next"

import FeaturedProducts from "@modules/home/components/featured-products"
import Hero from "@modules/home/components/hero"
import LuxuryShowcase from "@modules/home/components/luxury-showcase"

import { listCollections } from "@lib/data/collections"
import { getRegion } from "@lib/data/regions"

export const metadata: Metadata = {
  title: "NVA.Homes — Soft Living",
  description:
    "Discover beautifully crafted bedsheets designed to bring warmth and comfort into your home.",
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const { countryCode } = await props.params

  const region = await getRegion(countryCode)

  const { collections } = await listCollections({
    fields: "id, handle, title",
  })

  if (!collections || !region) {
    return null
  }

  return (
    <main className="bg-[#fdf6f3] overflow-x-hidden">

      {/* HERO */}
      <Hero />

      {/* FEATURED PRODUCTS */}
      <section className="pt-16 pb-20">
        <FeaturedProducts collections={collections} region={region} />
      </section>

      {/* LUXURY STORY / SHOWCASE */}
      <section className="py-20">
        <LuxuryShowcase />
      </section>

      {/* INSTAGRAM COMMUNITY SECTION */}
      <section className="py-16 px-6 text-center bg-[#f6e7e4]">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-light text-[#3a2e2e]">
            Inspired by everyday comfort
          </h2>

          <p className="mt-6 text-[#7a6b6b] leading-relaxed">
            Join our community on Instagram and discover how
            NVA.Homes transforms ordinary bedrooms into cozy sanctuaries.
          </p>

          <a
            href="https://instagram.com/nva.homes"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 px-10 py-3 rounded-full bg-white text-[#3a2e2e] text-sm transition hover:bg-[#d8a7b1] hover:text-white"
          >
            Follow @NVA.Homes
          </a>
        </div>
      </section>

    </main>
  )
}