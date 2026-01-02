"use client"

import { useState, useMemo } from "react"
import { Product } from "@/types"
import { CollectionHero } from "@/components/collections/collection-hero"
import { ProductGrid } from "@/components/products/product-grid"
import { ProductFilters, FilterState } from "@/components/products/product-filters"

interface CollectionPageProps {
  params: {
    slug: string
  }
}

// Mock data - replace with actual data fetching
const mockProducts: Product[] = [
  {
    id: "1",
    title: "Classic Tee",
    description: "Essential streetwear piece",
    price: 49.99,
    images: ["/placeholder.jpg"],
    category: "Tops",
    tags: ["new"],
    inStock: true,
  },
  {
    id: "2",
    title: "Oversized Hoodie",
    description: "Comfort meets style",
    price: 89.99,
    images: ["/placeholder.jpg"],
    category: "Tops",
    tags: ["new"],
    inStock: true,
  },
  {
    id: "3",
    title: "Cargo Pants",
    description: "Functional streetwear",
    price: 129.99,
    images: ["/placeholder.jpg"],
    category: "Bottoms",
    tags: ["new"],
    inStock: true,
  },
  {
    id: "4",
    title: "Minimalist Jacket",
    description: "Clean design, premium quality",
    price: 199.99,
    images: ["/placeholder.jpg"],
    category: "Outerwear",
    tags: ["new"],
    inStock: true,
  },
]

const categories = ["Tops", "Bottoms", "Outerwear"]

export default function CollectionPage({ params }: CollectionPageProps) {
  const collectionName = params.slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")

  const [filters, setFilters] = useState<FilterState>({
    category: null,
    priceRange: null,
  })

  const filteredProducts = useMemo(() => {
    let filtered = [...mockProducts]

    if (filters.category) {
      filtered = filtered.filter(
        (product) => product.category === filters.category
      )
    }

    if (filters.priceRange) {
      const [min, max] = filters.priceRange.split("-").map(Number)
      filtered = filtered.filter((product) => {
        if (filters.priceRange === "200+") {
          return product.price >= 200
        }
        return product.price >= min && product.price < max
      })
    }

    return filtered
  }, [filters])

  const handleQuickAdd = (product: Product) => {
    console.log("Quick Add:", product.title)
  }

  return (
    <div className="bg-white text-black">
      <CollectionHero title={collectionName} />
      <div className="container mx-auto px-6 py-8">
        {/* Filter Bar */}
        <ProductFilters
          categories={categories}
          onFilterChange={setFilters}
          activeFilters={filters}
        />

        {/* Product Grid */}
        <div className="mt-8">
          {filteredProducts.length > 0 ? (
            <ProductGrid products={filteredProducts} onQuickAdd={handleQuickAdd} />
          ) : (
            <div className="text-center py-16">
              <p className="text-black/70 text-lg">No products found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

