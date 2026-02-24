import { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Us",
  description: "Discover our story, mission, and commitment to quality.",
}

export default function AboutPage() {
  return (
    <div className="bg-[#faf7f5] min-h-screen">
      <div className="max-w-5xl mx-auto px-6 py-20">
        <h1 className="text-4xl md:text-5xl font-light mb-6 text-[#2d2a26]">
          🌿 Our Story
        </h1>

        <div className="bg-white p-10 rounded-3xl shadow-sm space-y-6 text-[#6f6660] leading-relaxed">
          <p>
            Welcome to <span className="font-medium text-[#2d2a26]">NVA.Homes</span> —
            where thoughtful design meets everyday comfort.
          </p>

          <p>
            We are passionate about creating products that blend
            <strong> quality, elegance, and functionality</strong>.
            Every piece in our collection is curated with care and crafted
            to elevate your daily lifestyle.
          </p>

          <p>
            ✨ Our Promise:
          </p>

          <ul className="list-disc pl-6 space-y-2">
            <li>Premium materials & craftsmanship</li>
            <li>Transparent pricing</li>
            <li>Customer-first experience</li>
            <li>Reliable & secure shopping</li>
          </ul>

          <p>
            Thank you for choosing us. We’re honored to be part of your journey.
          </p>
        </div>
      </div>
    </div>
  )
}