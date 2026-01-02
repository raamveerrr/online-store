"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export function CategoryNavigation() {
  const categories = [
    { name: "Accessories", href: "/collections/accessories" },
    { name: "Men", href: "/collections/men" },
    { name: "Women", href: "/collections/women" },
  ]

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">Shop by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {categories.map((category) => (
            <Link href={category.href} key={category.name}>
              <div className="group relative h-64 bg-white border border-gray-200 hover:shadow-lg transition-all duration-300 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 flex items-end p-6">
                  <h3 className="text-2xl font-bold text-white">{category.name}</h3>
                </div>
                <div className="absolute inset-0 bg-gray-100 group-hover:scale-105 transition-transform duration-500">
                  <div className="w-full h-full bg-gray-200" />
                </div>
                <Button 
                  variant="outline" 
                  className="absolute bottom-6 right-6 z-20 bg-white/90 hover:bg-white rounded-none"
                >
                  Shop Now
                </Button>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
