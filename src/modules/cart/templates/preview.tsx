"use client"

import repeat from "@lib/util/repeat"
import { HttpTypes } from "@medusajs/types"
import { clx } from "@medusajs/ui"

import Item from "@modules/cart/components/item"
import SkeletonLineItem from "@modules/skeletons/components/skeleton-line-item"

type ItemsTemplateProps = {
  cart: HttpTypes.StoreCart
}

const ItemsPreviewTemplate = ({ cart }: ItemsTemplateProps) => {
  const items = cart.items
  const hasOverflow = items && items.length > 3

  return (
    <div
      className={clx(
        "flex flex-col gap-5",
        {
          "overflow-y-auto max-h-[420px] pr-2": hasOverflow,
        }
      )}
      data-testid="items-preview"
    >
      {items
        ? items
            .sort((a, b) => {
              return (a.created_at ?? "") > (b.created_at ?? "") ? -1 : 1
            })
            .map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-4 shadow-sm border border-[#f1e7dc]"
              >
                <Item
                  item={item}
                  type="preview"
                  currencyCode={cart.currency_code}
                />
              </div>
            ))
        : repeat(3).map((i) => (
            <div
              key={i}
              className="bg-white rounded-2xl p-4 shadow-sm border border-[#f1e7dc]"
            >
              <SkeletonLineItem />
            </div>
          ))}
    </div>
  )
}

export default ItemsPreviewTemplate