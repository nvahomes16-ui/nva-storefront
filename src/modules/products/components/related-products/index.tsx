import { listProducts } from "@lib/data/products"
import { getRegion } from "@lib/data/regions"
import { HttpTypes } from "@medusajs/types"
import Product from "../product-preview"

type RelatedProductsProps = {
  product: HttpTypes.StoreProduct
  countryCode: string
}

export default async function RelatedProducts({
  product,
  countryCode,
}: RelatedProductsProps) {
  const region = await getRegion(countryCode)

  if (!region) return null

  const queryParams: HttpTypes.StoreProductListParams = {}

  if (region?.id) queryParams.region_id = region.id
  if (product.collection_id)
    queryParams.collection_id = [product.collection_id]

  if (product.tags) {
    queryParams.tag_id = product.tags
      .map((t) => t.id)
      .filter(Boolean) as string[]
  }

  queryParams.is_giftcard = false

  const products = await listProducts({
    queryParams,
    countryCode,
  }).then(({ response }) =>
    response.products
      .filter((p) => p.id !== product.id)
      .slice(0, 4)
  )

  if (!products.length) return null

  return (
    <section className="mt-24 bg-[#f8f3ee] py-20 px-6">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-sm tracking-[0.3em] uppercase text-[#b08d57] mb-4">
            You May Also Love
          </p>

          <h2 className="text-3xl md:text-4xl font-light text-[#2d2a26]">
            Complete Your Bedroom Look
          </h2>

          <div className="w-16 h-[1px] bg-[#e6dcd3] mx-auto mt-6" />
        </div>

        {/* Product Grid */}
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {products.map((product) => (
            <li key={product.id}>
              <Product region={region} product={product} />
            </li>
          ))}
        </ul>

      </div>
    </section>
  )
}