import { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Reach out to our support team anytime.",
}

export default function ContactPage() {
  return (
    <div className="bg-[#faf7f5] min-h-screen">
      <div className="max-w-5xl mx-auto px-6 py-20">
        <h1 className="text-4xl md:text-5xl font-light mb-6 text-[#2d2a26]">
          📞 Get in Touch
        </h1>

        <div className="bg-white p-10 rounded-3xl shadow-sm space-y-6 text-[#6f6660] leading-relaxed">
          <p>
            Have a question about your order, product details, or returns?
            We’re here to help 💛
          </p>

          <div className="space-y-3">
            <p><strong>📧 Customer Support:</strong> nva.homes16@gmail.com</p>
            <p><strong>📞 Business Inquiries:</strong> 8708561246</p>
            <p><strong>🕘 Support Hours:</strong> Mon – Sat | 9:00 AM – 6:00 PM (IST)</p>
            <p><strong>⏳ Response Time:</strong> Within 24–48 business hours</p>
          </div>

          <div className="bg-[#faf7f5] p-6 rounded-2xl text-sm">
            Please include your <strong>Order Number</strong> and the email used
            during checkout for faster assistance.
          </div>
        </div>
      </div>
    </div>
  )
}