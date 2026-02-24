"use client"

import { HttpTypes } from "@medusajs/types"
import Image from "next/image"
import { useState } from "react"
import { clx } from "@medusajs/ui"

type ImageGalleryProps = {
  images: HttpTypes.StoreProductImage[]
}

const ImageGallery = ({ images }: ImageGalleryProps) => {
  const [activeIndex, setActiveIndex] = useState(0)

  if (!images || images.length === 0) return null

  const activeImage = images[activeIndex]

  return (
    <div className="flex flex-col gap-6 w-full">

      {/* Main Image */}
      <div className="relative w-full aspect-[4/5] overflow-hidden rounded-3xl bg-ui-bg-subtle shadow-sm">
        {!!activeImage?.url && (
          <Image
            src={activeImage.url}
            alt={`Product image ${activeIndex + 1}`}
            fill
            priority
            className="object-cover transition duration-300"
            sizes="(max-width: 768px) 100vw, 700px"
          />
        )}
      </div>

      {/* Thumbnail Row */}
      {images.length > 1 && (
        <div className="flex gap-4 overflow-x-auto pb-1">
          {images.map((image, index) => (
            <button
              key={image.id}
              onClick={() => setActiveIndex(index)}
              className={clx(
                "relative w-20 h-24 flex-shrink-0 overflow-hidden rounded-2xl border transition",
                {
                  "border-primary ring-2 ring-primary": index === activeIndex,
                  "border-gray-200 hover:border-primary": index !== activeIndex,
                }
              )}
            >
              {!!image.url && (
                <Image
                  src={image.url}
                  alt={`Thumbnail ${index + 1}`}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default ImageGallery