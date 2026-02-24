"use client"

import { RadioGroup } from "@headlessui/react"
import { isStripeLike, paymentInfoMap } from "@lib/constants"
import { initiatePaymentSession } from "@lib/data/cart"
import { CreditCard } from "@medusajs/icons"
import { Button, Heading } from "@medusajs/ui"
import ErrorMessage from "@modules/checkout/components/error-message"
import PaymentContainer, {
  StripeCardContainer,
} from "@modules/checkout/components/payment-container"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { useCallback, useEffect, useMemo, useState } from "react"

type Props = {
  cart: any
  availablePaymentMethods: any[]
}

const Payment = ({ cart, availablePaymentMethods }: Props) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const isOpen = searchParams.get("step") === "payment"

  const activeSession = useMemo(() => {
    return cart.payment_collection?.payment_sessions?.find(
      (session: any) => session.status === "pending"
    )
  }, [cart])

  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState(
    activeSession?.provider_id ?? ""
  )
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [cardBrand, setCardBrand] = useState<string | null>(null)
  const [cardComplete, setCardComplete] = useState(false)

  const paidByGiftcard =
    cart?.gift_cards?.length > 0 && cart?.total === 0

  const paymentReady =
    (activeSession && cart?.shipping_methods?.length !== 0) ||
    paidByGiftcard

  const createQueryString = useCallback(
    (name: string, value: string) => {
      const params = new URLSearchParams(searchParams)
      params.set(name, value)
      return params.toString()
    },
    [searchParams]
  )

  const handleEdit = () => {
    router.push(pathname + "?" + createQueryString("step", "payment"), {
      scroll: false,
    })
  }

  const setPaymentMethod = async (method: string) => {
    setError(null)
    setSelectedPaymentMethod(method)

    if (
      isStripeLike(method) &&
      activeSession?.provider_id !== method
    ) {
      await initiatePaymentSession(cart, {
        provider_id: method,
      })
    }
  }

  const handleSubmit = async () => {
    setIsLoading(true)
    setError(null)

    try {
      if (!selectedPaymentMethod && !paidByGiftcard) return

      if (activeSession?.provider_id !== selectedPaymentMethod) {
        await initiatePaymentSession(cart, {
          provider_id: selectedPaymentMethod,
        })
      }

      router.push(
        pathname + "?" + createQueryString("step", "review"),
        { scroll: false }
      )
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    setError(null)
  }, [isOpen])

  return (
    <div className="w-full">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <Heading
          level="h1"
          className= "flex flex-row text-3xl-regular gap-x-2 items-baseline"
        >
          Payment
        </Heading>

        {!isOpen && paymentReady && (
          <button
            onClick={handleEdit}
            className="text-sm text-[#b08d57] hover:opacity-70 transition"
          >
            Edit
          </button>
        )}
      </div>

      {/* OPEN STATE */}
      {isOpen && (
        <div className="space-y-6">

          {!paidByGiftcard &&
            availablePaymentMethods?.length > 0 && (
              <RadioGroup
                value={selectedPaymentMethod}
                onChange={setPaymentMethod}
                className="space-y-4"
              >
                {availablePaymentMethods.map((method) => (
                  <div key={method.id}>
                    {isStripeLike(method.id) ? (
                      <StripeCardContainer
                        paymentProviderId={method.id}
                        selectedPaymentOptionId={selectedPaymentMethod}
                        paymentInfoMap={paymentInfoMap}
                        setCardBrand={setCardBrand}
                        setError={setError}
                        setCardComplete={setCardComplete}
                      />
                    ) : (
                      <PaymentContainer
                        paymentInfoMap={paymentInfoMap}
                        paymentProviderId={method.id}
                        selectedPaymentOptionId={selectedPaymentMethod}
                      />
                    )}
                  </div>
                ))}
              </RadioGroup>
            )}

          <ErrorMessage error={error} />

          <Button
            size="large"
            onClick={handleSubmit}
            isLoading={isLoading}
            disabled={
              (isStripeLike(selectedPaymentMethod) && !cardComplete) ||
              (!selectedPaymentMethod && !paidByGiftcard)
            }
            className="w-full h-12 rounded-2xl bg-[#2d2a26] text-white hover:bg-[#b08d57] transition"
          >
            Continue to Review
          </Button>
        </div>
      )}

      {/* COLLAPSED STATE */}
      {!isOpen && paymentReady && activeSession && (
        <div className="text-[#6b665f] text-sm space-y-3">
          <p>
            <span className="font-medium text-[#2d2a26]">
              Payment Method:
            </span>{" "}
            {paymentInfoMap[activeSession.provider_id]?.title ||
              activeSession.provider_id}
          </p>

          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#f5f1eb] rounded-lg">
              {paymentInfoMap[selectedPaymentMethod]?.icon || (
                <CreditCard />
              )}
            </div>
            <span>
              {isStripeLike(selectedPaymentMethod) && cardBrand
                ? cardBrand
                : "Secure checkout"
              }
            </span>
          </div>
        </div>
      )}
    </div>
  )
}

export default Payment