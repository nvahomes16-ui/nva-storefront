import ItemsTemplate from "./items"
import Summary from "./summary"
import EmptyCartMessage from "../components/empty-cart-message"
import SignInPrompt from "../components/sign-in-prompt"
import Divider from "@modules/common/components/divider"
import { HttpTypes } from "@medusajs/types"

const CartTemplate = ({
  cart,
  customer,
}: {
  cart: HttpTypes.StoreCart | null
  customer: HttpTypes.StoreCustomer | null
}) => {
  return (
    <div className="bg-[#fdf8f6] min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-6" data-testid="cart-container">
        {cart?.items?.length ? (
          <>
            {/* PAGE TITLE */}
            <div className="mb-12 text-center">
              <h1 className="text-4xl font-semibold text-[#3e3e3e]">
                Your Shopping Bag
              </h1>
              <p className="text-gray-500 mt-3">
                Almost there — review your items before checkout
              </p>
            </div>

            {/* GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-16">
              
              {/* LEFT — ITEMS */}
              <div className="flex flex-col gap-8">
                {!customer && (
                  <div className="bg-white rounded-2xl p-6 shadow-sm">
                    <SignInPrompt />
                  </div>
                )}

                <div className="bg-white rounded-2xl p-8 shadow-sm">
                  <ItemsTemplate cart={cart} />
                </div>
              </div>

              {/* RIGHT — SUMMARY */}
              <div className="relative">
                <div className="sticky top-24 flex flex-col gap-6">
                  {cart && cart.region && (
                    <div className="bg-white rounded-2xl p-8 shadow-md">
                      <Summary cart={cart as any} />
                      
                      {/* Extra Trust Message */}
                      <div className="mt-6 text-sm text-gray-500 text-center">
                        🔒 Secure Checkout • 🚚 Fast Delivery • 💖 Easy Returns
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="bg-white rounded-2xl p-12 shadow-sm text-center">
            <EmptyCartMessage />
          </div>
        )}
      </div>
    </div>
  )
}

export default CartTemplate