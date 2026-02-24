import { HttpTypes } from "@medusajs/types"
import { getProductPrice } from "@lib/util/get-product-price"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import Thumbnail from "../thumbnail"
import PreviewPrice from "./price"

export default function ProductPreview({
  product,
  isFeatured,
  region,
}: {
  product: HttpTypes.StoreProduct
  isFeatured?: boolean
  region: HttpTypes.StoreRegion
}) {
  const { cheapestPrice } = getProductPrice({
    product,
  })

  return (
    <LocalizedClientLink
      href={`/products/${product.handle}`}
      className="group block"
      data-testid="product-wrapper"
    >
      <div className="rounded-3xl overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-1">

        {/* Image */}
        <div className="aspect-[3/4] overflow-hidden bg-[#f6e7e4]">
          <Thumbnail
            thumbnail={product.thumbnail}
            images={product.images}
            size="full"
            isFeatured={isFeatured}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        </div>

        {/* Content */}
        <div className="p-5">

          <h3
            className="text-sm md:text-base font-light tracking-wide text-[#3a2e2e] line-clamp-2"
            data-testid="product-title"
          >
            {product.title}
          </h3>

          {cheapestPrice && (
            <div className="mt-3 text-sm text-[#7a6b6b]">
              <PreviewPrice price={cheapestPrice} />
            </div>
          )}

        </div>
      </div>
    </LocalizedClientLink>
  )
}