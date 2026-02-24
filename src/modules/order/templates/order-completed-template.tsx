import { Heading, Text } from "@medusajs/ui"
import { cookies as nextCookies } from "next/headers"
import Link from "next/link"

import CartTotals from "@modules/common/components/cart-totals"
import Help from "@modules/order/components/help"
import Items from "@modules/order/components/items"
import OnboardingCta from "@modules/order/components/onboarding-cta"
import OrderDetails from "@modules/order/components/order-details"
import ShippingDetails from "@modules/order/components/shipping-details"
import PaymentDetails from "@modules/order/components/payment-details"
import { HttpTypes } from "@medusajs/types"

type OrderCompletedTemplateProps = {
  order: HttpTypes.StoreOrder
}

export default async function OrderCompletedTemplate({
  order,
}: OrderCompletedTemplateProps) {
  const cookies = await nextCookies()
  const isOnboarding = cookies.get("_medusa_onboarding")?.value === "true"

  return (
    <div className="min-h-screen bg-[#fdf6f8] pt-32 pb-20 px-4">
      <div className="max-w-4xl mx-auto flex flex-col gap-y-14">

        {isOnboarding && <OnboardingCta orderId={order.id} />}

        {/* ===== Success Header ===== */}
        <div className="text-center flex flex-col gap-y-5">
          <Heading
            level="h1"
            className="text-5xl font-light tracking-widest text-[#2d2a26]"
          >
            Thank You 🤍
          </Heading>

          <Text className="text-lg text-gray-600">
            Your order has been placed successfully.
          </Text>

          <Text className="text-sm text-gray-500">
            We’re preparing your beautiful pieces with care.
          </Text>

          <div className="flex justify-center mt-6">
            <Link
              href="/"
              className="px-8 py-3 rounded-full bg-[#e7c9d3] text-white text-sm tracking-wide hover:opacity-90 transition"
            >
              Continue Shopping
            </Link>
          </div>
        </div>

        {/* ===== Order Card ===== */}
        <div
          className="bg-white rounded-3xl shadow-sm p-8 md:p-12 flex flex-col gap-y-12"
          data-testid="order-complete-container"
        >
          {/* Order Details */}
          <OrderDetails order={order} />

          {/* Items + Totals */}
          <div className="border-t border-gray-100 pt-10">
            <Heading
              level="h2"
              className="text-2xl font-medium text-[#2d2a26] mb-6"
            >
              Order Summary
            </Heading>

            <Items order={order} />

            <div className="mt-8">
              <CartTotals totals={order} />
            </div>
          </div>

          {/* Shipping */}
          <div className="border-t border-gray-100 pt-10">
            <ShippingDetails order={order} />
          </div>

          {/* Payment */}
          <div className="border-t border-gray-100 pt-10">
            <PaymentDetails order={order} />
          </div>

          {/* Help */}
          <div className="border-t border-gray-100 pt-10">
            <Help />
          </div>
        </div>
      </div>
    </div>
  )
}