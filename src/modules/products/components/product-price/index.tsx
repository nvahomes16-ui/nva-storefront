import { getProductPrice } from "@lib/util/get-product-price"
import { HttpTypes } from "@medusajs/types"

export default function ProductPrice({
  product,
  variant,
}: {
  product: HttpTypes.StoreProduct
  variant?: HttpTypes.StoreProductVariant
}) {
  const { cheapestPrice, variantPrice } = getProductPrice({
    product,
    variantId: variant?.id,
  })

  const selectedPrice = variant ? variantPrice : cheapestPrice

  if (!selectedPrice) {
    return (
      <div className="w-32 h-8 bg-[#f3ebe4] animate-pulse rounded-md" />
    )
  }

  return (
    <div className="flex flex-col gap-2">

      {/* Main Price */}
      <span className="text-2xl md:text-3xl font-light tracking-wide text-[#2d2a26]">
        {!variant && (
          <span className="text-sm text-[#8b7e74] mr-2">
            From
          </span>
        )}

        <span
          data-testid="product-price"
          data-value={selectedPrice.calculated_price_number}
        >
          {selectedPrice.calculated_price}
        </span>
      </span>

      {/* Sale Section */}
      {selectedPrice.price_type === "sale" && (
        <div className="flex items-center gap-4 text-sm">

          <span className="text-[#8b7e74]">
            <span className="mr-1">Original:</span>
            <span
              className="line-through"
              data-testid="original-product-price"
              data-value={selectedPrice.original_price_number}
            >
              {selectedPrice.original_price}
            </span>
          </span>

          <span className="px-3 py-1 rounded-full bg-[#f6dcd1] text-[#a86452] text-xs tracking-wide">
            -{selectedPrice.percentage_diff}%
          </span>

        </div>
      )}
    </div>
  )
}