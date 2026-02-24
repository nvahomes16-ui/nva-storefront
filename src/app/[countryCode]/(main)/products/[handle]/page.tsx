import { Metadata } from "next"
import { notFound } from "next/navigation"

import { listProducts } from "@lib/data/products"
import { getRegion, listRegions } from "@lib/data/regions"
import ProductTemplate from "@modules/products/templates"

import { HttpTypes } from "@medusajs/types"

type Props = {
  params: {
    countryCode: string
    handle: string
  }
  searchParams: {
    v_id?: string
  }
}

/* -----------------------------------------------------------
   Static Paths
------------------------------------------------------------ */

export async function generateStaticParams() {
  try {
    const regions = await listRegions()

    if (!regions) return []

    const countryCodes = regions
      .flatMap((r) => r.countries?.map((c) => c.iso_2) ?? [])
      .filter(Boolean)

    const allParams = await Promise.all(
      countryCodes.map(async (countryCode) => {
        const { response } = await listProducts({
          countryCode,
          queryParams: { limit: 100, fields: "handle" },
        })

        return response.products.map((product) => ({
          countryCode,
          handle: product.handle,
        }))
      })
    )

    return allParams.flat().filter((p) => p.handle)
  } catch (error) {
    console.error("Error generating static product params:", error)
    return []
  }
}

/* -----------------------------------------------------------
   Helpers
------------------------------------------------------------ */

function getImagesForVariant(
  product: HttpTypes.StoreProduct,
  selectedVariantId?: string
) {
  const defaultImages = product.images ?? []

  if (!selectedVariantId || !product.variants) {
    return defaultImages
  }

  const variant = product.variants.find((v) => v.id === selectedVariantId)
  const variantImages = variant?.images ?? []

  if (variantImages.length === 0) {
    return defaultImages
  }

  const imageIds = new Set(variantImages.map((img) => img.id))

  return defaultImages.filter((img) => imageIds.has(img.id))
}

/* -----------------------------------------------------------
   Metadata
------------------------------------------------------------ */

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const region = await getRegion(params.countryCode)
  if (!region) notFound()

  const { response } = await listProducts({
    countryCode: params.countryCode,
    queryParams: { handle: params.handle },
  })

  const product = response.products[0]
  if (!product) notFound()

  return {
    title: `${product.title} | NVA.Homes`,
    description: product.description ?? product.title,
    openGraph: {
      title: `${product.title} | NVA.Homes`,
      description: product.description ?? product.title,
      images: product.thumbnail ? [product.thumbnail] : [],
    },
  }
}

/* -----------------------------------------------------------
   Page
------------------------------------------------------------ */

export default async function ProductPage({
  params,
  searchParams,
}: Props) {
  const region = await getRegion(params.countryCode)
  if (!region) notFound()

  const { response } = await listProducts({
    countryCode: params.countryCode,
    queryParams: { handle: params.handle },
  })

  const product = response.products[0]
  if (!product) notFound()

  const images = getImagesForVariant(product, searchParams?.v_id)

  return (
    <ProductTemplate
      product={product}
      region={region}
      countryCode={params.countryCode}
      images={images}
    />
  )
}