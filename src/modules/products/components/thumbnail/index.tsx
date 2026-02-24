import Image from "next/image"
import React from "react"
import { clx } from "@medusajs/ui"
import PlaceholderImage from "@modules/common/icons/placeholder-image"

type ThumbnailProps = {
  thumbnail?: string | null
  images?: any[] | null
  size?: "small" | "medium" | "large" | "full" | "square"
  isFeatured?: boolean
  className?: string
  "data-testid"?: string
}

const Thumbnail: React.FC<ThumbnailProps> = ({
  thumbnail,
  images,
  size = "full",
  className,
  "data-testid": dataTestid,
}) => {
  const imageUrl = thumbnail || images?.[0]?.url

  return (
    <div
      className={clx(
        "relative w-full overflow-hidden bg-gray-100",
        "aspect-square",
        className
      )}
      data-testid={dataTestid}
    >
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt="Product Image"
          fill
          className="object-cover object-center"
          sizes="(max-width: 768px) 100vw, 33vw"
          priority={false}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <PlaceholderImage size={24} />
        </div>
      )}
    </div>
  )
}

export default Thumbnail