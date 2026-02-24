"use client"

import { HttpTypes } from "@medusajs/types"
import { Button } from "@medusajs/ui"
import { useEffect, useRef, useState } from "react"
import OptionSelect from "./option-select"
import ProductPrice from "../product-price"

type MobileActionsProps = {
  product: HttpTypes.StoreProduct
  variant: HttpTypes.StoreProductVariant | undefined
  options: Record<string, string | undefined>
  updateOptions: (optionId: string, value: string) => void
  inStock: boolean
  handleAddToCart: () => void
  isAdding: boolean
  show: boolean
  optionsDisabled: boolean
}

export default function MobileActions({
  product,
  variant,
  options,
  updateOptions,
  inStock,
  handleAddToCart,
  isAdding,
  show,
  optionsDisabled,
}: MobileActionsProps) {
  const [isVisible, setIsVisible] = useState(false)
  const sheetRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (show) {
      setIsVisible(true)
    }
  }, [show])

  if (!isVisible) return null

  return (
    <div
      ref={sheetRef}
      className="lg:hidden fixed inset-x-0 bottom-0 z-50"
    >
      <div className="bg-white rounded-t-3xl shadow-2xl border-t p-6 flex flex-col gap-6">

        {/* Price Section */}
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs text-gray-500 uppercase tracking-wide">
              Price
            </span>
            <ProductPrice product={product} variant={variant} />
          </div>
        </div>

        {/* Variant Selectors */}
        {(product.options || []).length > 0 && (
          <div className="flex flex-col gap-5">
            {(product.options || []).map((option) => (
              <OptionSelect
                key={option.id}
                option={option}
                current={options[option.id]}
                updateOption={updateOptions}
                title={option.title ?? ""}
                disabled={optionsDisabled}
              />
            ))}
          </div>
        )}

        {/* Add to Cart Button */}
        <Button
          onClick={handleAddToCart}
          disabled={
            !variant ||
            !inStock ||
            isAdding ||
            optionsDisabled
          }
          isLoading={isAdding}
          className="w-full h-12 rounded-2xl text-base font-medium shadow-md"
          data-testid="mobile-add-to-cart-button"
        >
          {!variant
            ? "Select Options"
            : !inStock
            ? "Out of Stock"
            : "Add to Cart"}
        </Button>

        {/* Safe Area Padding for iOS */}
        <div className="h-[env(safe-area-inset-bottom)]" />

      </div>
    </div>
  )
}