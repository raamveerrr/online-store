"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { SizeSelector } from "@/components/products/size-selector"
import { getProductById } from "@/lib/products"

interface ProductPageProps {
  params: {
    id: string
  }
}

const availableSizes = ["XS", "S", "M", "L", "XL", "XXL"]

export default function ProductPage({ params }: ProductPageProps) {
  const product = getProductById(params.id)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)

  if (!product) {
    return (
      <div className="bg-white text-black min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
          <p className="text-black/70">The product you're looking for doesn't exist.</p>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size")
      return
    }
    // TODO: Integrate with cart functionality
    console.log("Add to cart:", {
      product: product,
      size: selectedSize,
    })
  }

  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price

  return (
    <div className="bg-white text-black min-h-screen">
      <div className="container mx-auto px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Large Product Image - Left */}
          <div className="w-full">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-gray-100">
              <Image
                src={product.images[0] || "/placeholder.jpg"}
                alt={product.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </div>

          {/* Product Info - Right */}
          <div className="flex flex-col justify-center">
            <div className="space-y-8">
              {/* Bold Product Name */}
              <div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                  {product.title}
                </h1>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-4">
                <span className="text-3xl font-bold text-black">
                  ${product.price.toFixed(2)}
                </span>
                {hasDiscount && (
                  <span className="text-xl text-black/50 line-through">
                    ${product.compareAtPrice?.toFixed(2)}
                  </span>
                )}
              </div>

              {/* Size Selector */}
              <div className="pt-2">
                <SizeSelector
                  sizes={availableSizes}
                  selectedSize={selectedSize}
                  onSizeSelect={setSelectedSize}
                />
              </div>

              {/* Add to Cart Button */}
              <div className="pt-2">
                <Button
                  onClick={handleAddToCart}
                  size="lg"
                  className="w-full bg-black text-white hover:bg-black/90 h-14 text-base font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={!selectedSize}
                >
                  ADD TO CART
                </Button>
              </div>

              {/* Description in Rectangle Box */}
              <div className="pt-6">
                <div className="border-2 border-black/10 rounded-lg p-6 bg-white">
                  <h3 className="text-sm font-semibold text-black uppercase tracking-wide mb-3">
                    DESCRIPTION
                  </h3>
                  <p className="text-sm text-black/70 leading-relaxed">
                    {product.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

