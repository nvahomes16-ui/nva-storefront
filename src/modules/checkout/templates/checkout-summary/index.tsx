import { Heading } from "@medusajs/ui"

import ItemsPreviewTemplate from "@modules/cart/templates/preview"
import DiscountCode from "@modules/checkout/components/discount-code"
import CartTotals from "@modules/common/components/cart-totals"
import Divider from "@modules/common/components/divider"

const CheckoutSummary = ({ cart }: { cart: any }) => {
  return (
    <div className="sticky top-24">
      <div className="bg-white rounded-3xl shadow-sm border border-[#efe7df] p-8">

        {/* Heading */}
        <Heading
          level="h2"
          className="text-2xl font-light text-[#2d2a26] mb-6"
        >
          Order Summary
        </Heading>

        {/* Items Preview */}
        <div className="mb-8">
          <ItemsPreviewTemplate cart={cart} />
        </div>

        {/* Totals */}
        <div className="border-t border-[#f0e8df] pt-6 mb-6">
          <CartTotals totals={cart} />
        </div>

        {/* Discount */}
        <div className="border-t border-[#f0e8df] pt-6">
          <DiscountCode cart={cart} />
        </div>

      </div>
    </div>
  )
}

export default CheckoutSummary