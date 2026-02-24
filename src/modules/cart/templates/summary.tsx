"use client"

import { Button } from "@medusajs/ui"
import CartTotals from "@modules/common/components/cart-totals"
import Divider from "@modules/common/components/divider"
import DiscountCode from "@modules/checkout/components/discount-code"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { HttpTypes } from "@medusajs/types"

type SummaryProps = {
  cart: HttpTypes.StoreCart & {
    promotions: HttpTypes.StorePromotion[]
  }
}

function getCheckoutStep(cart: HttpTypes.StoreCart) {
  if (!cart?.shipping_address?.address_1 || !cart.email) {
    return "address"
  } else if (cart?.shipping_methods?.length === 0) {
    return "delivery"
  } else {
    return "payment"
  }
}

const Summary = ({ cart }: SummaryProps) => {
  const step = getCheckoutStep(cart)

  return (
    <div className="flex flex-col gap-8">

      {/* Title */}
      <div>
        <h2 className="text-2xl font-semibold text-[#3e3e3e]">
          Order Summary
        </h2>
        <p className="text-sm text-gray-500 mt-1">
          Review your order before checkout
        </p>
      </div>

      {/* Discount Section */}
      <div className="bg-[#faf7f4] rounded-xl p-4">
        <DiscountCode cart={cart} />
      </div>

      <Divider />

      {/* Totals */}
      <div className="text-[#3e3e3e]">
        <CartTotals totals={cart} />
      </div>

      {/* Checkout Button */}
      <LocalizedClientLink
        href={"/checkout?step=" + step}
        data-testid="checkout-button"
      >
        <Button
          className="w-full h-14 rounded-2xl text-base font-medium shadow-md hover:shadow-lg transition-all duration-300"
        >
          Proceed to Checkout
        </Button>
      </LocalizedClientLink>

      {/* Trust Badges */}
      <div className="text-center text-xs text-gray-500 space-y-1">
        <p>🔒 Secure Payments</p>
        <p>🚚 Fast & Reliable Delivery</p>
        <p>💖 Easy Returns</p>
      </div>
    </div>
  )
}

export default Summary