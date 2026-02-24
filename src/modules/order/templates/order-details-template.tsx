"use client"

import { XMark } from "@medusajs/icons"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Help from "@modules/order/components/help"
import Items from "@modules/order/components/items"
import OrderDetails from "@modules/order/components/order-details"
import OrderSummary from "@modules/order/components/order-summary"
import ShippingDetails from "@modules/order/components/shipping-details"
import React from "react"

type OrderDetailsTemplateProps = {
  order: HttpTypes.StoreOrder
}

const OrderDetailsTemplate: React.FC<OrderDetailsTemplateProps> = ({
  order,
}) => {
  return (
    <div className="min-h-screen bg-[#fdf6f8] py-16 px-4">
      <div className="max-w-4xl mx-auto flex flex-col gap-y-10">

        {/* Header */}
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-light tracking-wide text-[#3a3a3a]">
            Order Details
          </h1>

          <LocalizedClientLink
            href="/account/orders"
            className="flex gap-2 items-center text-sm text-gray-500 hover:text-[#b76e79] transition"
            data-testid="back-to-overview-button"
          >
            <XMark className="w-4 h-4" />
            Back to overview
          </LocalizedClientLink>
        </div>

        {/* Main Card */}
        <div
          className="bg-white rounded-3xl shadow-sm p-8 flex flex-col gap-y-10"
          data-testid="order-details-container"
        >
          {/* Order Meta */}
          <OrderDetails order={order} showStatus />

          {/* Items */}
          <div className="border-t border-gray-100 pt-8">
            <Items order={order} />
          </div>

          {/* Shipping */}
          <div className="border-t border-gray-100 pt-8">
            <ShippingDetails order={order} />
          </div>

          {/* Summary */}
          <div className="border-t border-gray-100 pt-8">
            <OrderSummary order={order} />
          </div>

          {/* Help */}
          <div className="border-t border-gray-100 pt-8">
            <Help />
          </div>
        </div>
      </div>
    </div>
  )
}

export default OrderDetailsTemplate