"use client"

import { addToCart } from "@lib/data/cart"
import { HttpTypes } from "@medusajs/types"
import { Button } from "@medusajs/ui"
import OptionSelect from "./option-select"
import { isEqual } from "lodash"
import { useEffect, useMemo, useState } from "react"
import ProductPrice from "../product-price"

type ProductActionsProps = {
  product: HttpTypes.StoreProduct
  region: HttpTypes.StoreRegion
  disabled?: boolean
}

const optionsAsKeymap = (
  variantOptions: HttpTypes.StoreProductVariant["options"] | null
) => {
  if (!variantOptions) return {}

  return variantOptions.reduce((acc: Record<string, string>, varopt) => {
    if (varopt?.option_id) {
      acc[varopt.option_id] = varopt.value
    }
    return acc
  }, {})
}

export default function ProductActions({
  product,
  region,
  disabled,
}: ProductActionsProps) {
  const [options, setOptions] = useState<Record<string, string>>({})
  const [isAdding, setIsAdding] = useState(false)

  const countryCode = region?.countries?.[0]?.iso_2

  // Auto-select if only 1 variant
  useEffect(() => {
    if (product.variants?.length === 1) {
      const variantOptions = optionsAsKeymap(product.variants[0].options)
      setOptions(variantOptions)
    }
  }, [product.variants])

  const selectedVariant = useMemo(() => {
    return product.variants?.find((v) =>
      isEqual(optionsAsKeymap(v.options), options)
    )
  }, [product.variants, options])

  const isValidVariant = useMemo(() => {
    return product.variants?.some((v) =>
      isEqual(optionsAsKeymap(v.options), options)
    )
  }, [product.variants, options])

  const inStock = useMemo(() => {
    if (!selectedVariant) return false
    if (!selectedVariant.manage_inventory) return true
    if (selectedVariant.allow_backorder) return true
    return (selectedVariant.inventory_quantity || 0) > 0
  }, [selectedVariant])

  const setOptionValue = (optionId: string, value: string) => {
    setOptions((prev) => ({
      ...prev,
      [optionId]: value,
    }))
  }

  const handleAddToCart = async () => {
    if (!selectedVariant?.id || !countryCode) return

    try {
      setIsAdding(true)

      await addToCart({
        variantId: selectedVariant.id,
        quantity: 1,
        countryCode,
      })
    } catch (error) {
      console.error("Add to cart failed:", error)
    } finally {
      setIsAdding(false)
    }
  }

  return (
    <div className="flex flex-col gap-8 bg-white p-8 rounded-3xl border border-[#f1e6dc] shadow-sm">

      {/* Variant Selectors */}
      {(product.variants?.length ?? 0) > 1 && (
        <div className="flex flex-col gap-6 pb-6 border-b border-[#f1e6dc]">
          {(product.options || []).map((option) => (
            <OptionSelect
              key={option.id}
              option={option}
              current={options[option.id]}
              updateOption={setOptionValue}
              title={option.title ?? ""}
              disabled={!!disabled || isAdding}
            />
          ))}
        </div>
      )}

      {/* Price */}
      <div className="text-[#2d2a26] text-lg">
        <ProductPrice product={product} variant={selectedVariant} />
      </div>

      {/* Add to Cart */}
      <Button
        onClick={handleAddToCart}
        disabled={
          !inStock ||
          !selectedVariant ||
          !!disabled ||
          isAdding ||
          !isValidVariant
        }
        isLoading={isAdding}
        data-testid="add-product-button"
        className="
          w-full
          h-14
          rounded-full
          text-sm
          tracking-wide
          font-medium
          bg-[#e8cfc3]
          text-[#2d2a26]
          transition-all
          duration-300
          hover:bg-[#e0bfb0]
          disabled:opacity-50
        "
      >
        {!selectedVariant
          ? "Select Options"
          : !inStock
          ? "Out of Stock"
          : "Add to Cart"}
      </Button>
    </div>
  )
}