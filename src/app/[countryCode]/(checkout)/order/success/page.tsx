"use client"

import { useSearchParams } from "next/navigation"

export default function SuccessPage() {
  const params = useSearchParams()
  const orderId = params.get("order_id")

  return (
    <div className="flex flex-col items-center justify-center py-20">
      <h1 className="text-3xl font-semibold mb-4">
        Payment Successful 🎉
      </h1>
      <p className="text-lg">
        Your Order ID: {orderId}
      </p>
    </div>
  )
}
