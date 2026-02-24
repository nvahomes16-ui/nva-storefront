import { getBaseURL } from "@lib/util/env"
import { Metadata } from "next"
import Script from "next/script"
import "styles/globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(getBaseURL()),
  title: {
    default: "NVA.Homes – Premium Bedsheets for Beautiful Homes",
    template: "%s | NVA.Homes",
  },
  description:
    "Soft, breathable and premium bedsheets crafted for comfort and cozy living.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" data-mode="light">
      <body className="min-h-screen bg-warmbg text-textmain antialiased">

        {/* Razorpay script – MUST be global */}
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="lazyOnload"
        />

        {/* Main Wrapper */}
        <div className="flex min-h-screen flex-col">
          <main className="flex-1 relative">
            {children}
          </main>
        </div>

      </body>
    </html>
  )
}