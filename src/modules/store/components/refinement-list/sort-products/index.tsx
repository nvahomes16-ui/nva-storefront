"use client"

export type SortOptions = "price_asc" | "price_desc" | "created_at"

type SortProductsProps = {
  sortBy: SortOptions
  setQueryParams: (name: string, value: SortOptions) => void
  "data-testid"?: string
}

const sortOptions: { value: SortOptions; label: string }[] = [
  { value: "created_at", label: "Latest" },
  { value: "price_asc", label: "Price Low to High" },
  { value: "price_desc", label: "Price High to Low" },
]

const SortProducts = ({
  sortBy,
  setQueryParams,
  "data-testid": dataTestId,
}: SortProductsProps) => {
  return (
    <div
      className="w-full flex items-center gap-12 mt-6 py-6"
      data-testid={dataTestId}
    >
      <span className="text-lg font-semibold text-[#2d2a26]">
        Sort by:-
      </span>

      <div className="flex items-center gap-14">
        {sortOptions.map((option) => {
          const isActive = sortBy === option.value

          return (
            <button
              key={option.value}
              onClick={() => setQueryParams("sortBy", option.value)}
              className={`
                text-lg font-semibold transition-all duration-200
                ${
                  isActive
                    ? "text-[#2d2a26] border-b-2 border-[#2d2a26] pb-1"
                    : "text-[#6b665f] hover:text-[#2d2a26]"
                }
              `}
            >
              {option.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default SortProducts