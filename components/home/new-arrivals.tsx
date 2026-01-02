"use client"

import { Product } from "@/types"
import { ProductGrid } from "@/components/products/product-grid"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface NewArrivalsProps {
  menProducts: Product[]
  womenProducts: Product[]
}

export function NewArrivals({ menProducts, womenProducts }: NewArrivalsProps) {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        {/* Men's New Arrivals */}
        <div className="mb-16">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold">New Arrivals: Men</h2>
            <Link href="/collections/men/new-arrivals">
              <Button variant="outline" className="rounded-none">
                View All
              </Button>
            </Link>
          </div>
          <ProductGrid products={menProducts} />
        </div>

        {/* Women's New Arrivals */}
        <div>
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold">New Arrivals: Women</h2>
            <Link href="/collections/women/new-arrivals">
              <Button variant="outline" className="rounded-none">
                View All
              </Button>
            </Link>
          </div>
          <ProductGrid products={womenProducts} />
        </div>
      </div>
    </section>
  )
}
