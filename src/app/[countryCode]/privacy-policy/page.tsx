import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Read our Privacy Policy and understand how we handle your data.",
}

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#faf7f5] min-h-screen">
      <div className="max-w-5xl mx-auto px-6 py-20">
        <h1 className="text-4xl md:text-5xl font-light mb-8 text-[#2d2a26]">
          🔒 Privacy Policy
        </h1>

        <div className="bg-white p-10 rounded-3xl shadow-sm space-y-8 text-[#6f6660] leading-relaxed">

          <section>
            <h2 className="text-2xl font-medium mb-3">1. Information We Collect</h2>
            <p>
              We collect personal information such as your name, email address,
              shipping address, billing information, and order history when you
              make a purchase or create an account.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-medium mb-3">2. How We Use Your Information</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>To process and deliver your orders</li>
              <li>To improve our products and services</li>
              <li>To communicate updates and support responses</li>
              <li>To ensure secure transactions</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-medium mb-3">3. Data Protection</h2>
            <p>
              We implement industry-standard security measures to protect your
              personal information. Payment information is processed securely
              through trusted third-party providers.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-medium mb-3">4. Cookies</h2>
            <p>
              We use cookies to enhance your browsing experience and analyze
              site traffic. You can disable cookies through your browser settings.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-medium mb-3">5. Your Rights</h2>
            <p>
              You may request access, correction, or deletion of your personal
              information by contacting us at support@yourdomain.com.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-medium mb-3">6. Updates to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Changes will
              be posted on this page.
            </p>
          </section>

        </div>
      </div>
    </div>
  )
}