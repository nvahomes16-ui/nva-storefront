import repeat from "@lib/util/repeat"
import { HttpTypes } from "@medusajs/types"
import Item from "@modules/cart/components/item"
import SkeletonLineItem from "@modules/skeletons/components/skeleton-line-item"

type ItemsTemplateProps = {
  cart?: HttpTypes.StoreCart
}

const ItemsTemplate = ({ cart }: ItemsTemplateProps) => {
  const items = cart?.items

  return (
    <div className="flex flex-col gap-8">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-semibold text-[#3e3e3e]">
          Your Cart
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Carefully selected pieces for your home ✨
        </p>
      </div>

      {/* Items List */}
      <div className="flex flex-col gap-6">
        {items
          ? items
              .sort((a, b) => {
                return (a.created_at ?? "") > (b.created_at ?? "") ? -1 : 1
              })
              .map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-[#f1ede8]"
                >
                  <Item
                    item={item}
                    currencyCode={cart?.currency_code}
                  />
                </div>
              ))
          : repeat(4).map((i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 shadow-sm border border-[#f1ede8]"
              >
                <SkeletonLineItem />
              </div>
            ))}
      </div>
    </div>
  )
}

export default ItemsTemplate