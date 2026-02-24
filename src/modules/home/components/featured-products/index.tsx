import { HttpTypes } from "@medusajs/types"
import ProductRail from "@modules/home/components/featured-products/product-rail"

export default async function FeaturedProducts({
  collections,
  region,
}: {
  collections: HttpTypes.StoreCollection[]
  region: HttpTypes.StoreRegion
}) {
  if (!collections?.length) {
    return null
  }

  return (
    <section className="bg-[#f5f1eb]">
      <div className="max-w-7xl mx-auto">
        <ul className="space-y-28">
          {collections.map((collection) => (
            <li key={collection.id}>
              <ProductRail
                collection={collection}
                region={region}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}