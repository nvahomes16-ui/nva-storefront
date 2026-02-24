import { listProducts } from "@lib/data/products"
import { HttpTypes } from "@medusajs/types"
import ProductActions from "@modules/products/components/product-actions"

/**
 * Fetch real-time priced product and render ProductActions
 */
export default async function ProductActionsWrapper({
  id,
  region,
}: {
  id: string
  region: HttpTypes.StoreRegion
}) {
  const { response } = await listProducts({
    queryParams: { id: [id] },
    regionId: region.id,
  })

  const product = response?.products?.[0]

  if (!product) {
    return null
  }

  return (
    <div className="border-t border-[#f1e4e1] pt-8">
      <ProductActions product={product} region={region} />
    </div>
  )
}