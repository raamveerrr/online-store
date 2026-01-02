"use client"

import { useState, useMemo } from "react"
import { Product } from "@/types"
import { ProductGrid } from "@/components/products/product-grid"
import { ProductFilters, FilterState } from "@/components/products/product-filters"
import { getAllProducts } from "@/lib/products"

// Get all products - replace with actual data fetching
const mockProducts: Product[] = getAllProducts()
  {
    id: "1",
    title: "Yellow Athletic Shirt",
    description: "Performance-oriented top with quarter-zip collar",
    price: 79.99,
    images: ["/images/products/yellow-athletic-shirt.jpg"],
    category: "Tops",
    tags: ["new"],
    inStock: true,
  },
  {
    id: "2",
    title: "Juventus Jersey",
    description: "Classic black and white striped design",
    price: 89.99,
    images: ["/images/products/juventus-jersey.jpg"],
    category: "Tops",
    tags: ["new"],
    inStock: true,
  },
  {
    id: "3",
    title: "White Casual Shirt",
    description: "Loose-fitting cotton shirt with V-neck",
    price: 49.99,
    images: ["/images/products/white-casual-shirt.jpg"],
    category: "Tops",
    tags: ["new"],
    inStock: true,
  },
  {
    id: "4",
    title: "Italy National Jersey",
    description: "Royal blue Italian national team jersey",
    price: 99.99,
    images: ["/images/products/blue-italy-jersey.jpg"],
    category: "Tops",
    tags: ["new"],
    inStock: true,
  },
  {
    id: "5",
    title: "Essential Sweatshirt",
    description: "Everyday comfort",
    price: 79.99,
    images: ["/placeholder.jpg"],
    category: "Tops",
    tags: [],
    inStock: true,
  },
  {
    id: "6",
    title: "Track Pants",
    description: "Athletic meets street",
    price: 109.99,
    images: ["/placeholder.jpg"],
    category: "Bottoms",
    tags: [],
    inStock: true,
  },
  {
    id: "7",
    title: "Denim Jacket",
    description: "Timeless classic",
    price: 149.99,
    images: ["/placeholder.jpg"],
    category: "Outerwear",
    tags: [],
    inStock: true,
  },
  {
    id: "8",
    title: "Basic Long Sleeve",
    description: "Wardrobe essential",
    price: 59.99,
    images: ["/placeholder.jpg"],
    category: "Tops",
    tags: [],
    inStock: true,
  },
  {
    id: "9",
    title: "Cargo Shorts",
    description: "Summer ready",
    price: 89.99,
    images: ["/placeholder.jpg"],
    category: "Bottoms",
    tags: [],
    inStock: true,
  },
  {
    id: "10",
    title: "Windbreaker",
    description: "Lightweight protection",
    price: 119.99,
    images: ["/placeholder.jpg"],
    category: "Outerwear",
    tags: [],
    inStock: true,
  },
  {
    id: "11",
    title: "Graphic Tee",
    description: "Statement piece",
    price: 69.99,
    images: ["/placeholder.jpg"],
    category: "Tops",
    tags: [],
    inStock: true,
  },
  {
    id: "12",
    title: "Joggers",
    description: "Comfortable fit",
    price: 99.99,
    images: ["/placeholder.jpg"],
    category: "Bottoms",
    tags: [],
    inStock: true,
  },
]

const categories = ["Tops", "Bottoms", "Outerwear"]

export default function ProductsPage() {
  const [filters, setFilters] = useState<FilterState>({
    category: null,
    priceRange: null,
  })

  const filteredProducts = useMemo(() => {
    let filtered = [...mockProducts]

    // Filter by category
    if (filters.category) {
      filtered = filtered.filter(
        (product) => product.category === filters.category
      )
    }

    // Filter by price range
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
    // TODO: Integrate with cart functionality
    console.log("Quick Add:", product.title)
  }

  return (
    <div className="bg-white text-black min-h-screen">
      <div className="container mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">All Products</h1>
          <p className="text-black/70">
            {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
          </p>
        </div>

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
              <p className="text-black/50 text-sm mt-2">
                Try adjusting your filters
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

