"use client"

import { useState } from "react"
import { CollectionHero } from "@/components/collections/collection-hero"
import { FilterSort } from "@/components/collections/filter-sort"
import { ProductGrid } from "@/components/products/product-grid"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

// Mock data - replace with actual data fetching
const mockProducts: any[] = []

export default function NewArrivalsPage() {
  const [activeTab, setActiveTab] = useState("men")

  return (
    <div>
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 pt-4">
        <nav className="text-sm text-muted-foreground">
          <span>Home</span>
          <span className="mx-2">/</span>
          <span>Shop</span>
          <span className="mx-2">/</span>
          <span className="text-foreground">New Arrivals</span>
        </nav>
      </div>

      {/* Hero Section */}
      <CollectionHero title="NEW ARRIVALS" />

      {/* Content Section */}
      <div className="container mx-auto px-4 py-8">
        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
          <TabsList>
            <TabsTrigger value="men">MEN</TabsTrigger>
            <TabsTrigger value="women">WOMEN</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Page Heading */}
        <h2 className="text-3xl font-bold mb-6">
          {activeTab === "men" ? "MEN'S NEW ARRIVALS" : "WOMEN'S NEW ARRIVALS"}
        </h2>

        {/* Filter and Sort */}
        <FilterSort productCount={2097} />

        {/* Product Grid */}
        <div className="mt-8">
          <ProductGrid products={mockProducts} />
        </div>
      </div>
    </div>
  )
}

