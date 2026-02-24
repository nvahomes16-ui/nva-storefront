"use client"

import { placeOrder } from "@lib/data/cart"
import { HttpTypes } from "@medusajs/types"
import { Button } from "@medusajs/ui"
import React, { useState } from "react"
import ErrorMessage from "../error-message"

declare global {
  interface Window {
    Razorpay: any
  }
}

type PaymentButtonProps = {
  cart: HttpTypes.StoreCart
  "data-testid": string
}

const PaymentButton: React.FC<PaymentButtonProps> = ({
  cart,
  "data-testid": dataTestId,
}) => {
  const notReady =
    !cart ||
    !cart.shipping_address ||
    !cart.billing_address ||
    !cart.email ||
    (cart.shipping_methods?.length ?? 0) < 1

  return (
    <RazorpayPaymentButton
      cart={cart}
      notReady={notReady}
      data-testid={dataTestId}
    />
  )
}

const RazorpayPaymentButton = ({
  cart,
  notReady,
  "data-testid": dataTestId,
}: {
  cart: HttpTypes.StoreCart
  notReady: boolean
  "data-testid"?: string
}) => {
  const [submitting, setSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handlePayment = async () => {
    try {
      setSubmitting(true)
      setErrorMessage(null)

      // Create Razorpay order
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL}/store/razorpay`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-publishable-api-key":
              process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY!,
          },
          body: JSON.stringify({
            amount: cart.total,
            cart_id: cart.id,
          }),
        }
      )

      if (!res.ok) {
        const errData = await res.json()
        throw new Error(errData.message || "Failed to create Razorpay order")
      }


      const order = await res.json()

      if (!order.id) {
        throw new Error("Invalid Razorpay order response")
      }

      // Open Razorpay popup
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "Your Store Name",
        description: "Order Payment",
        order_id: order.id,
        handler: async function (response: any) {
          const verifyRes = await fetch(
            `${process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL}/store/razorpay/verify`,
          {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "x-publishable-api-key":
                  process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY!,
              },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                cart_id: cart.id,
              }),
          }
       )

  const result = await verifyRes.json()

  if (result.success) {
  await placeOrder()
}


}
,
        prefill: {
          name: `${cart.billing_address?.first_name || ""} ${
            cart.billing_address?.last_name || ""
          }`,
          email: cart.email,
          contact: cart.billing_address?.phone,
        },
        theme: {
          color: "#000000",
        },
      }

      const razor = new window.Razorpay(options)
      razor.open()

      razor.on("payment.failed", function (response: any) {
        setErrorMessage(response.error.description)
        setSubmitting(false)
      })
    } catch (err: any) {
      setErrorMessage(err.message)
      setSubmitting(false)
    }
  }

  return (
    <>
      <Button
        disabled={notReady || submitting}
        onClick={handlePayment}
        size="large"
        isLoading={submitting}
        data-testid={dataTestId}
      >
        Pay Now
      </Button>
      <ErrorMessage
        error={errorMessage}
        data-testid="razorpay-payment-error-message"
      />
    </>
  )
}

export default PaymentButton
