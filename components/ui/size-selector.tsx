"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

type Size = {
  id: string
  label: string
  inStock: boolean
}

interface SizeSelectorProps {
  sizes: Size[]
  onSelect: (size: string) => void
  onAddToCart: () => void
  isAdding: boolean
}

export function SizeSelector({ sizes, onSelect, onAddToCart, isAdding }: SizeSelectorProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [isOpen, setIsOpen] = useState(false)

  const handleSizeSelect = (size: string) => {
    setSelectedSize(size)
    onSelect(size)
  }

  const handleAddToCart = () => {
    if (!selectedSize) return
    onAddToCart()
    setIsOpen(false)
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button 
          variant="outline" 
          className="w-full bg-black text-white hover:bg-gray-900"
          disabled={isAdding}
        >
          {isAdding ? 'Adding...' : 'Quick Add'}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-64 p-4" align="center">
        <div className="space-y-4">
          <h4 className="font-medium leading-none">Select Size</h4>
          <div className="grid grid-cols-4 gap-2">
            {sizes.map((size) => (
              <Button
                key={size.id}
                variant={selectedSize === size.id ? 'default' : 'outline'}
                disabled={!size.inStock}
                className={`h-10 w-full ${!size.inStock ? 'opacity-50 cursor-not-allowed' : ''}`}
                onClick={() => handleSizeSelect(size.id)}
              >
                {size.label}
              </Button>
            ))}
          </div>
          <Button 
            className="w-full mt-2" 
            disabled={!selectedSize || isAdding}
            onClick={handleAddToCart}
          >
            {isAdding ? 'Adding...' : 'Add to Cart'}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}
