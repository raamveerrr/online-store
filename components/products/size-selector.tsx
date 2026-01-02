"use client"

import { cn } from "@/lib/utils"

interface SizeSelectorProps {
  sizes: string[]
  selectedSize: string | null
  onSizeSelect: (size: string) => void
  availableSizes?: string[]
}

export function SizeSelector({
  sizes,
  selectedSize,
  onSizeSelect,
  availableSizes = [],
}: SizeSelectorProps) {
  const isSizeAvailable = (size: string) => {
    return availableSizes.length === 0 || availableSizes.includes(size)
  }

  return (
    <div>
      <label className="text-sm font-medium text-black mb-4 block uppercase tracking-wide">
        SIZE
      </label>
      <div className="flex flex-wrap gap-3">
        {sizes.map((size) => {
          const available = isSizeAvailable(size)
          return (
            <button
              key={size}
              onClick={() => available && onSizeSelect(size)}
              disabled={!available}
              className={cn(
                "min-w-[60px] px-5 py-3 border-2 text-sm font-medium transition-all",
                "focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2",
                selectedSize === size
                  ? "bg-black text-white border-black"
                  : available
                  ? "bg-white text-black border-black hover:bg-black hover:text-white"
                  : "bg-gray-50 text-gray-300 border-gray-200 cursor-not-allowed"
              )}
            >
              {size}
            </button>
          )
        })}
      </div>
    </div>
  )
}

