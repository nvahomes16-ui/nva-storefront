import { HttpTypes } from "@medusajs/types"
import { clx } from "@medusajs/ui"

type OptionSelectProps = {
  option: HttpTypes.StoreProductOption
  current: string | undefined
  updateOption: (title: string, value: string) => void
  title: string
  disabled: boolean
}

const OptionSelect: React.FC<OptionSelectProps> = ({
  option,
  current,
  updateOption,
  title,
  disabled,
}) => {
  const values = (option.values ?? []).map((v) => v.value)

  return (
    <div className="flex flex-col gap-4">
      
      {/* Option Title */}
      <span className="text-xs uppercase tracking-[0.2em] text-[#8b7e74]">
        {title}
      </span>

      {/* Options */}
      <div className="flex flex-wrap gap-3">
        {values.map((v) => {
          const isActive = v === current

          return (
            <button
              key={v}
              onClick={() => updateOption(option.id, v)}
              disabled={disabled}
              className={clx(
                `
                px-5 py-2.5
                rounded-full
                text-sm
                tracking-wide
                transition-all
                duration-300
                border
                `,
                {
                  // Selected
                  "bg-[#e8cfc3] text-[#2d2a26] border-[#e8cfc3] shadow-sm":
                    isActive,

                  // Not selected
                  "bg-[#fffaf6] text-[#5f5750] border-[#f1e6dc] hover:border-[#e8cfc3] hover:bg-[#fdf6f1]":
                    !isActive,
                }
              )}
            >
              {v}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default OptionSelect