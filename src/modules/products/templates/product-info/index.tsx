import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"

type ProductInfoProps = {
  product: HttpTypes.StoreProduct
}

const ProductInfo = ({ product }: ProductInfoProps) => {
  return (
    <div className="flex flex-col gap-6">

      {/* Collection */}
      {product.collection && (
        <LocalizedClientLink
          href={`/collections/${product.collection.handle}`}
          className="text-xs tracking-[0.35em] uppercase text-[#c89aa3] hover:opacity-80 transition"
        >
          {product.collection.title}
        </LocalizedClientLink>
      )}

      {/* Title */}
      <h1
        className="text-3xl md:text-4xl font-light text-[#2d2a26] leading-snug"
        data-testid="product-title"
      >
        {product.title}
      </h1>

      {/* Elegant Divider */}
      <div className="w-16 h-[1px] bg-[#f1e4e1]" />

      {/* Description */}
      {product.description && (
        <p
          className="text-[#6f6660] leading-relaxed text-base"
          data-testid="product-description"
        >
          {product.description}
        </p>
      )}
    </div>
  )
}

export default ProductInfo