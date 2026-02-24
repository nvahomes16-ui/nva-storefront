import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Read our Terms and Conditions before using our website.",
}

export default function TermsAndConditionsPage() {
  return (
    <div className="bg-[#faf7f5] min-h-screen">
      <div className="max-w-5xl mx-auto px-6 py-20">
        <h1 className="text-4xl md:text-5xl font-light mb-8 text-[#2d2a26]">
          📜 Terms & Conditions
        </h1>

        <div className="bg-white p-10 rounded-3xl shadow-sm space-y-8 text-[#6f6660] leading-relaxed">

          <section>
            <h2 className="text-2xl font-medium mb-3">1. Acceptance of Terms</h2>
            <p>
              By accessing and using our website, you agree to comply with and
              be bound by these Terms and Conditions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-medium mb-3">2. Product Information</h2>
            <p>
              We strive to ensure all product details, pricing, and descriptions
              are accurate. However, we reserve the right to correct errors or
              update information at any time.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-medium mb-3">3. Orders & Payments</h2>
            <p>
              All orders are subject to availability and confirmation. Payments
              must be completed before order processing.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-medium mb-3">4. Shipping & Delivery</h2>
            <p>
              Delivery times are estimates and may vary depending on location
              and logistics conditions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-medium mb-3">5. Returns & Refunds</h2>
            <p>
              Returns are accepted within 7 days of delivery, subject to our
              Return Policy conditions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-medium mb-3">6. Limitation of Liability</h2>
            <p>
              We are not liable for indirect, incidental, or consequential
              damages arising from the use of our website or products.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-medium mb-3">7. Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms at any time. Updates
              will be reflected on this page.
            </p>
          </section>

        </div>
      </div>
    </div>
  )
}