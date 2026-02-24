"use client"

import { Text, clx } from "@medusajs/ui"
import { updateLineItem } from "@lib/data/cart"
import { HttpTypes } from "@medusajs/types"
import CartItemSelect from "@modules/cart/components/cart-item-select"
import ErrorMessage from "@modules/checkout/components/error-message"
import DeleteButton from "@modules/common/components/delete-button"
import LineItemOptions from "@modules/common/components/line-item-options"
import LineItemPrice from "@modules/common/components/line-item-price"
import LineItemUnitPrice from "@modules/common/components/line-item-unit-price"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Spinner from "@modules/common/icons/spinner"
import Thumbnail from "@modules/products/components/thumbnail"
import { useState } from "react"

type ItemProps = {
  item: HttpTypes.StoreCartLineItem
  type?: "full" | "preview"
  currencyCode: string
}

const Item = ({ item, type = "full", currencyCode }: ItemProps) => {
  const [updating, setUpdating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const changeQuantity = async (quantity: number) => {
    setError(null)
    setUpdating(true)

    await updateLineItem({
      lineId: item.id,
      quantity,
    })
      .catch((err) => {
        setError(err.message)
      })
      .finally(() => {
        setUpdating(false)
      })
  }

  const maxQtyFromInventory = 10
  const maxQuantity = item.variant?.manage_inventory ? 10 : maxQtyFromInventory

  return (
    <div
      className={clx(
        "flex gap-5",
        {
          "items-start": type === "full",
          "items-center": type === "preview",
        }
      )}
      data-testid="product-row"
    >
      {/* Image */}
      <LocalizedClientLink
        href={`/products/${item.product_handle}`}
        className="w-20 h-24 shrink-0 rounded-xl overflow-hidden bg-[#f5f1eb]"
      >
        <Thumbnail
          thumbnail={item.thumbnail}
          images={item.variant?.product?.images}
          size="square"
          className="object-cover w-full h-full"
        />
      </LocalizedClientLink>

      {/* Info */}
      <div className="flex flex-col flex-1 gap-2">
        <Text
          className="text-base font-medium text-[#2d2a26]"
          data-testid="product-title"
        >
          {item.product_title}
        </Text>

        <LineItemOptions
          variant={item.variant}
          data-testid="product-variant"
        />

        {type === "preview" && (
          <div className="flex items-center gap-2 text-sm text-[#7a746c]">
            <span>{item.quantity} ×</span>
            <LineItemUnitPrice
              item={item}
              style="tight"
              currencyCode={currencyCode}
            />
          </div>
        )}

        {type === "full" && (
          <>
            <div className="flex items-center gap-4 mt-2">
              <DeleteButton id={item.id} />

              <CartItemSelect
                value={item.quantity}
                onChange={(value) =>
                  changeQuantity(parseInt(value.target.value))
                }
                className="h-10 rounded-xl border border-[#e8dfd3] px-3"
              >
                {Array.from(
                  { length: Math.min(maxQuantity, 10) },
                  (_, i) => (
                    <option value={i + 1} key={i}>
                      {i + 1}
                    </option>
                  )
                )}
              </CartItemSelect>

              {updating && <Spinner />}
            </div>

            <ErrorMessage error={error} />
          </>
        )}
      </div>

      {/* Price */}
      <div
        className={clx(
          "flex flex-col items-end justify-between",
          { "justify-center": type === "preview" }
        )}
      >
        <LineItemPrice
          item={item}
          style="tight"
          currencyCode={currencyCode}
        />
      </div>
    </div>
  )
}

export default Item