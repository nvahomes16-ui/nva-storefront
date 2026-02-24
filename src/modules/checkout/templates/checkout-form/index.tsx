import { listCartShippingMethods } from "@lib/data/fulfillment"
import { listCartPaymentMethods } from "@lib/data/payment"
import { HttpTypes } from "@medusajs/types"
import Addresses from "@modules/checkout/components/addresses"
import Payment from "@modules/checkout/components/payment"
import Review from "@modules/checkout/components/review"
import Shipping from "@modules/checkout/components/shipping"

export default async function CheckoutForm({
  cart,
  customer,
}: {
  cart: HttpTypes.StoreCart | null
  customer: HttpTypes.StoreCustomer | null
}) {
  if (!cart) {
    return null
  }

  const shippingMethods = await listCartShippingMethods(cart.id)
  const paymentMethods = await listCartPaymentMethods(cart.region?.id ?? "")

  if (!shippingMethods || !paymentMethods) {
    return null
  }

  return (
    <div className="w-full bg-[#f9f5f1] py-16 px-4 md:px-10">
      <div className="max-w-5xl mx-auto flex flex-col gap-10">

        {/* ADDRESS */}
        <div className="bg-white rounded-3xl shadow-sm p-8 border border-[#efe7df]">
          <Addresses cart={cart} customer={customer} />
        </div>

        {/* SHIPPING */}
        <div className="bg-white rounded-3xl shadow-sm p-8 border border-[#efe7df]">
          <Shipping
            cart={cart}
            availableShippingMethods={shippingMethods}
          />
        </div>

        {/* PAYMENT */}
        <div className="bg-white rounded-3xl shadow-sm p-8 border border-[#efe7df]">
          <Payment
            cart={cart}
            availablePaymentMethods={paymentMethods}
          />
        </div>

        {/* REVIEW */}
        <div className="bg-white rounded-3xl shadow-sm p-8 border border-[#efe7df]">
          <Review cart={cart} />
        </div>

      </div>
    </div>
  )
}