"use client"

import Back from "@modules/common/icons/back"
import FastDelivery from "@modules/common/icons/fast-delivery"
import Refresh from "@modules/common/icons/refresh"

import Accordion from "./accordion"
import { HttpTypes } from "@medusajs/types"

type ProductTabsProps = {
  product: HttpTypes.StoreProduct
}

const ProductTabs = ({ product }: ProductTabsProps) => {
  const tabs = [
    {
      label: "Details & Care",
      component: <ProductInfoTab product={product} />,
    },
    {
      label: "Shipping & Returns",
      component: <ShippingInfoTab />,
    },
  ]

  return (
    <div className="w-full mt-6 border-t border-[#e8e1da] pt-6">
      <Accordion type="multiple">
        {tabs.map((tab, i) => (
          <Accordion.Item
            key={i}
            title={tab.label}
            headingSize="medium"
            value={tab.label}
          >
            {tab.component}
          </Accordion.Item>
        ))}
      </Accordion>
    </div>
  )
}

const ProductInfoTab = ({ product }: ProductTabsProps) => {
  return (
    <div className="py-8 text-[#6b665f] text-sm leading-relaxed">

      {/* Short Lifestyle Description */}
      <p className="mb-6 max-w-xl">
        Designed to bring warmth and comfort into your everyday living.
        Soft textures, timeless tones, and effortless elegance —
        made for modern homes.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        <div className="space-y-4">
          <InfoRow label="Material" value={product.material ?? undefined} />
<InfoRow label="Origin" value={product.origin_country ?? undefined} />
<InfoRow label="Category" value={product.type?.value ?? undefined} />
        </div>

        <div className="space-y-4">
          <InfoRow
            label="Weight"
            value={product.weight ? `${product.weight} g` : undefined}
          />
          <InfoRow
            label="Dimensions"
            value={
              product.length && product.width && product.height
                ? `${product.length}L x ${product.width}W x ${product.height}H`
                : undefined
            }
          />
        </div>

      </div>
    </div>
  )
}

const InfoRow = ({
  label,
  value,
}: {
  label: string
  value?: string | number
}) => {
  return (
    <div className="flex justify-between border-b border-[#f0e9e3] pb-2">
      <span className="text-[#8b7e74]">{label}</span>
      <span className="text-[#2d2a26] font-light">
        {value || "-"}
      </span>
    </div>
  )
}

const ShippingInfoTab = () => {
  return (
    <div className="py-8 space-y-8 text-sm text-[#6b665f]">

      <div className="flex items-start gap-4">
        <FastDelivery />
        <div>
          <p className="font-medium text-[#2d2a26] mb-1">
            Fast & Reliable Delivery
          </p>
          <p>
            Orders are processed within 24 hours and delivered within
            3–5 business days across India.
          </p>
        </div>
      </div>

      <div className="flex items-start gap-4">
        <Refresh />
        <div>
          <p className="font-medium text-[#2d2a26] mb-1">
            Easy Exchanges
          </p>
          <p>
            Not the perfect match? We’ll happily exchange it for you.
          </p>
        </div>
      </div>

      <div className="flex items-start gap-4">
        <Back />
        <div>
          <p className="font-medium text-[#2d2a26] mb-1">
            Hassle-Free Returns
          </p>
          <p>
            Simple returns within 7 days. Comfort shopping, stress-free.
          </p>
        </div>
      </div>

    </div>
  )
}

export default ProductTabs