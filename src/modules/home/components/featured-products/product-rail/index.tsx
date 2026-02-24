import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import ProductPreview from "@modules/products/components/product-preview"

export default async function ProductRail({
  collection,
  region,
}: {
  collection: HttpTypes.StoreCollection
  region: HttpTypes.StoreRegion
}) {
  const {
    response: { products },
  } = await listProducts({
    regionId: region.id,
    queryParams: {
      collection_id: collection.id,
      fields: "*variants.calculated_price",
    },
  })

  if (!products?.length) {
    return null
  }

  return (
    <section
      id="featured"
      className="bg-[#fdf6f3] py-24 px-6 md:px-12"
    >
      {/* Section Header */}
      <div className="max-w-7xl mx-auto mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
        <div>
          <h2 className="text-3xl md:text-4xl font-light tracking-wide text-[#3a2e2e]">
            {collection.title}
          </h2>

          <p className="mt-6 text-sm md:text-base text-[#7a6b6b] max-w-md leading-relaxed">
            Soft textures and timeless prints designed to bring warmth,
            comfort and beauty into your everyday space.
          </p>
        </div>

        <LocalizedClientLink
          href={`/collections/${collection.handle}`}
          className="text-sm text-[#3a2e2e] transition hover:text-[#d8a7b1]"
        >
          View Collection →
        </LocalizedClientLink>
      </div>

      {/* Horizontal Product Scroll */}
      <div className="flex gap-8 overflow-x-auto pb-6 no-scrollbar max-w-7xl mx-auto">
        {products.map((product) => (
          <div
            key={product.id}
            className="min-w-[75%] sm:min-w-[45%] md:min-w-[28%]"
          >
            <ProductPreview
              product={product}
              region={region}
              isFeatured
            />
          </div>
        ))}
      </div>
    </section>
  )
}