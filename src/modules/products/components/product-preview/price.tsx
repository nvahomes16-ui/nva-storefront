import { VariantPrice } from "types/global"

export default function PreviewPrice({ price }: { price: VariantPrice }) {
  if (!price) {
    return null
  }

  const isSale = price.price_type === "sale"

  return (
    <div className="flex items-center gap-2">

      {isSale && (
        <span
          className="text-sm text-gray-400 line-through"
          data-testid="original-price"
        >
          {price.original_price}
        </span>
      )}

      <span
        className={`text-lg font-semibold ${
          isSale ? "text-primary" : "text-textmain"
        }`}
        data-testid="price"
      >
        {price.calculated_price}
      </span>

      {isSale && (
        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
          Sale
        </span>
      )}

    </div>
  )
}