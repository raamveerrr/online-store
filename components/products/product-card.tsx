"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Product } from "@/types"
import { Button } from "@/components/ui/button"
import { ShoppingBag } from "lucide-react"
import useCartStore from "@/lib/store/cart-store"
import { useToast } from "@/components/ui/toast"

interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  size: string;
  quantity: number;
  maxQuantity: number;
  productId?: string;
}

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [isAdding, setIsAdding] = useState(false)
  const addItem = useCartStore(state => state.addItem)
  const { addToast } = useToast()
  
  const imageUrl = product.images[0] || "/placeholder.jpg"
  const hasDiscount = product.compareAtPrice && product.compareAtPrice > product.price
  
  // Mock sizes - replace with your actual size data
  const sizes = [
    { id: 'S', label: 'S', inStock: true },
    { id: 'M', label: 'M', inStock: true },
    { id: 'L', label: 'L', inStock: true },
    { id: 'XL', label: 'XL', inStock: true },
  ]

  const handleAddToCart = async () => {
    console.log('Add to cart button clicked');
    
    if (!selectedSize) {
      console.log('No size selected');
      addToast("Please select a size", "error")
      return
    }
    
    console.log('Adding item to cart with size:', selectedSize);
    setIsAdding(true)
    
    try {
      console.log('Simulating API call...');
      await new Promise(resolve => setTimeout(resolve, 500)) // Simulate API call
      
      const cartItem = {
        id: `${product.id}-${selectedSize}`,
        productId: product.id,
        name: product.title,
        price: product.price,
        image: imageUrl,
        size: selectedSize,
        quantity: 1,
        maxQuantity: 5
      };
      
      console.log('Dispatching addItem with:', cartItem);
      addItem(cartItem);
      
      console.log('Item added to cart successfully');
      addToast("Added to cart", "success")
    } catch (error) {
      console.error("Error adding to cart:", error)
      addToast("Failed to add to cart", "error")
    } finally {
      setIsAdding(false)
    }
  }

  return (
    <div className="group flex flex-col h-full bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200">
      {/* Image Container - Fixed 3:4 Ratio */}
      <Link href={`/products/${product.id}`} className="relative block flex-shrink-0">
        <div className="relative aspect-[3/4] w-full overflow-hidden">
          <Image
            src={imageUrl}
            alt={product.title}
            fill
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            priority={false}
          />
          {hasDiscount && (
            <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
              SALE
            </div>
          )}
        </div>
      </Link>

      {/* Product Info */}
      <div className="flex flex-col flex-1 p-4">
        <Link href={`/products/${product.id}`} className="block group">
          <h3 className="text-sm font-medium text-gray-900 group-hover:text-gray-600 line-clamp-2 mb-2 leading-snug">
            {product.title}
          </h3>
        </Link>
        <div className="mt-auto">
          <div className="flex items-center gap-2 mb-3">
            {hasDiscount ? (
              <>
                <span className="text-base font-bold text-red-600">
                  ${product.price.toFixed(2)}
                </span>
                <span className="text-sm text-gray-500 line-through">
                  ${product.compareAtPrice?.toFixed(2)}
                </span>
              </>
            ) : (
              <span className="text-base font-bold text-gray-900">
                ${product.price.toFixed(2)}
              </span>
            )}
          </div>
          
          {/* Size Selection */}
          <div className="mb-3">
            <div className="flex flex-wrap gap-2">
              {sizes.map((size) => (
                <button
                  key={size.id}
                  type="button"
                  onClick={() => setSelectedSize(size.id)}
                  className={`w-10 h-10 flex items-center justify-center text-sm font-medium border rounded-md transition-colors ${
                    selectedSize === size.id
                      ? 'bg-black text-white border-black'
                      : 'border-gray-200 hover:border-gray-400'
                  } ${!size.inStock ? 'opacity-50 cursor-not-allowed' : ''}`}
                  disabled={!size.inStock}
                  title={!size.inStock ? 'Out of stock' : ''}
                >
                  {size.label}
                </button>
              ))}
            </div>
          </div>
          
          {/* Add to Cart Button */}
          <Button
            onClick={handleAddToCart}
            disabled={isAdding || !selectedSize}
            className="w-full bg-black hover:bg-gray-800 text-white py-2 px-4 rounded-md font-medium text-sm uppercase tracking-wide transition-colors"
          >
            {isAdding ? (
              'Adding...'
            ) : (
              <>
                <ShoppingBag className="w-4 h-4 mr-2" />
                Add to Cart
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}

