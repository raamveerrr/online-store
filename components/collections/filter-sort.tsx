"use client"

import { useState } from "react"
import { Filter, MessageCircle } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"

interface FilterSortProps {
  productCount: number
  sortOptions?: string[]
  defaultSort?: string
}

export function FilterSort({
  productCount,
  sortOptions = ["Featured", "Price: Low to High", "Price: High to Low", "Newest"],
  defaultSort = "Featured",
}: FilterSortProps) {
  const [selectedSort, setSelectedSort] = useState(defaultSort)

  return (
    <div className="flex items-center justify-between py-6 border-b">
      <div className="flex items-center gap-4">
        <Button variant="outline" className="flex items-center gap-2">
          <Filter className="h-4 w-4" />
          Filter and Sort
        </Button>
        <Button variant="ghost" size="icon" className="text-green-600">
          <MessageCircle className="h-5 w-5" />
        </Button>
      </div>
      <div className="flex items-center gap-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="min-w-[150px] justify-between">
              {selectedSort}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            {sortOptions.map((option) => (
              <DropdownMenuItem
                key={option}
                onClick={() => setSelectedSort(option)}
              >
                {option}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <span className="text-sm text-muted-foreground">
          {productCount} PRODUCTS
        </span>
      </div>
    </div>
  )
}

