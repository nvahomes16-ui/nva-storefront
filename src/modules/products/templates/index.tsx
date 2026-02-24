import React, { Suspense } from "react"
import { notFound } from "next/navigation"
import { HttpTypes } from "@medusajs/types"

import ImageGallery from "@modules/products/components/image-gallery"
import ProductActions from "@modules/products/components/product-actions"
import ProductTabs from "@modules/products/components/product-tabs"
import RelatedProducts from "@modules/products/components/related-products"
import ProductInfo from "@modules/products/templates/product-info"
import SkeletonRelatedProducts from "@modules/skeletons/templates/skeleton-related-products"

import ProductActionsWrapper from "./product-actions-wrapper"

type ProductTemplateProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  countryCode: string
  images: HttpTypes.StoreProductImage[]
}

const ProductTemplate: React.FC<ProductTemplateProps> = ({
  product,
  region,
  countryCode,
  images,
}) => {
  if (!product?.id) {
    return notFound()
  }

  return (
    <div className="bg-[#faf7f5]">

      {/* MAIN SECTION */}
      <div
        className="max-w-7xl mx-auto px-6 py-16"
        data-testid="product-container"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* LEFT — IMAGE GALLERY */}
          <div className="w-full">
            <div className="rounded-3xl overflow-hidden bg-white">
              <ImageGallery images={images} />
            </div>
          </div>

          {/* RIGHT — PRODUCT PANEL */}
         <div className="flex flex-col gap-10 bg-white p-8 md:p-10 rounded-3xl shadow-sm self-start">

            <ProductInfo product={product} />

            <Suspense
              fallback={
                <ProductActions
                  disabled
                  product={product}
                  region={region}
                />
              }
            >
              <ProductActionsWrapper id={product.id} region={region} />
            </Suspense>

            <div className="border-t border-[#f1e4e1] pt-8">
              <ProductTabs product={product} />
            </div>

          </div>
        </div>
      </div>

      {/* RELATED PRODUCTS */}
      <div
        className="max-w-7xl mx-auto px-6 pb-24"
        data-testid="related-products-container"
      >
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-light text-[#2d2a26]">
            You may also love
          </h2>
          <p className="mt-3 text-[#6f6660]">
            More cozy designs curated just for you
          </p>
        </div>

        <Suspense fallback={<SkeletonRelatedProducts />}>
          <RelatedProducts
            product={product}
            countryCode={countryCode}
          />
        </Suspense>
      </div>

    </div>
  )
}

export default ProductTemplate