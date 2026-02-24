import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Return Policy",
  description: "7-day return and refund policy.",
}

export default function ReturnPolicyPage() {
  return (
    <div className="bg-[#faf7f5] min-h-screen">
      <div className="max-w-5xl mx-auto px-6 py-20">
        <h1 className="text-4xl md:text-5xl font-light mb-6 text-[#2d2a26]">
          🔄 Return & Refund Policy
        </h1>

        <div className="bg-white p-10 rounded-3xl shadow-sm space-y-8 text-[#6f6660] leading-relaxed">

          <section>
            <h2 className="text-2xl font-medium mb-3">🗓 7-Day Easy Returns</h2>
            <p>
              You may request a return within <strong>7 days from delivery</strong>.
              We want you to shop with confidence and peace of mind.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-medium mb-3">✅ Return Conditions</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Unused and unworn items</li>
              <li>Original packaging & tags intact</li>
              <li>Return requested within 7 days</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-medium mb-3">🚫 Non-Returnable Items</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Final sale products</li>
              <li>Gift cards</li>
              <li>Customized items</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-medium mb-3">💰 Refund Process</h2>
            <p>
              Once your return is inspected and approved, refunds are processed
              within <strong>5–7 business days</strong> to the original payment method.
            </p>
            <p>
              Shipping charges are non-refundable unless the return is due to our error.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-medium mb-3">📧 How to Request a Return</h2>
            <p>
              Through our website: Visit your order history, select the item, and click "Request Return". Or
              Email us at <strong>nva.homes16@gmail.com</strong> with your
              order number and reason for return. Our team will guide you
              through the next steps.
            </p>
          </section>

        </div>
      </div>
    </div>
  )
}