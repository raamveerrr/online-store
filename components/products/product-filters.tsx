"use client"

import { useState } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"

export interface FilterState {
  category: string | null
  priceRange: string | null
}

interface ProductFiltersProps {
  categories: string[]
  onFilterChange: (filters: FilterState) => void
  activeFilters: FilterState
}

export function ProductFilters({
  categories,
  onFilterChange,
  activeFilters,
}: ProductFiltersProps) {
  const [localFilters, setLocalFilters] = useState<FilterState>(activeFilters)

  const priceRanges = [
    { label: "Under $50", value: "0-50" },
    { label: "$50 - $100", value: "50-100" },
    { label: "$100 - $200", value: "100-200" },
    { label: "$200+", value: "200+" },
  ]

  const handleCategoryChange = (category: string) => {
    const newFilters = {
      ...localFilters,
      category: localFilters.category === category ? null : category,
    }
    setLocalFilters(newFilters)
    onFilterChange(newFilters)
  }

  const handlePriceChange = (priceRange: string) => {
    const newFilters = {
      ...localFilters,
      priceRange: localFilters.priceRange === priceRange ? null : priceRange,
    }
    setLocalFilters(newFilters)
    onFilterChange(newFilters)
  }

  const clearFilters = () => {
    const clearedFilters = { category: null, priceRange: null }
    setLocalFilters(clearedFilters)
    onFilterChange(clearedFilters)
  }

  const hasActiveFilters = localFilters.category || localFilters.priceRange

  return (
    <div className="flex items-center gap-4 py-4 border-b">
      {/* Category Filter */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="min-w-[140px] justify-between">
            {localFilters.category || "Category"}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="min-w-[140px]">
          {categories.map((category) => (
            <DropdownMenuItem
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={localFilters.category === category ? "bg-accent" : ""}
            >
              {category}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Price Filter */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" className="min-w-[140px] justify-between">
            {localFilters.priceRange
              ? priceRanges.find((r) => r.value === localFilters.priceRange)
                  ?.label || "Price"
              : "Price"}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="min-w-[140px]">
          {priceRanges.map((range) => (
            <DropdownMenuItem
              key={range.value}
              onClick={() => handlePriceChange(range.value)}
              className={
                localFilters.priceRange === range.value ? "bg-accent" : ""
              }
            >
              {range.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <Button
          variant="ghost"
          size="sm"
          onClick={clearFilters}
          className="text-black/70 hover:text-black"
        >
          <X className="h-4 w-4 mr-1" />
          Clear
        </Button>
      )}
    </div>
  )
}

