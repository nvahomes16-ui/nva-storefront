import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Support",
  description: "Customer help and assistance center.",
}

export default function SupportPage() {
  return (
    <div className="bg-[#faf7f5] min-h-screen">
      <div className="max-w-5xl mx-auto px-6 py-20">
        <h1 className="text-4xl md:text-5xl font-light mb-10 text-[#2d2a26]">
          🛟 Support Center
        </h1>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-white p-8 rounded-3xl shadow-sm">
            <h2 className="text-xl font-medium mb-4">📦 Order Help</h2>
            <ul className="space-y-2 text-[#6f6660]">
              <li>• Track your order</li>
              <li>• Shipping updates</li>
              <li>• Address modifications</li>
              <li>• Invoice requests</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm">
            <h2 className="text-xl font-medium mb-4">🔄 Returns & Exchanges</h2>
            <ul className="space-y-2 text-[#6f6660]">
              <li>• Check return eligibility</li>
              <li>• Request a return</li>
              <li>• Exchange process</li>
              <li>• Refund status</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm">
            <h2 className="text-xl font-medium mb-4">💳 Payment Assistance</h2>
            <ul className="space-y-2 text-[#6f6660]">
              <li>• Failed transactions</li>
              <li>• Payment confirmations</li>
              <li>• Refund clarifications</li>
            </ul>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-sm">
            <h2 className="text-xl font-medium mb-4">🛍 Product Info</h2>
            <ul className="space-y-2 text-[#6f6660]">
              <li>• Size & specifications</li>
              <li>• Material details</li>
              <li>• Care instructions</li>
              <li>• Availability queries</li>
            </ul>
          </div>

        </div>
      </div>
    </div>
  )
}