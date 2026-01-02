"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Minus, Plus, Trash2 } from "lucide-react"
import { CartItem as CartItemType } from "@/lib/store/cart-store"

interface CartItemProps {
  item: CartItemType
  onUpdateQuantity: (id: string, size: string, quantity: number) => void
  onRemove: (id: string, size: string) => void
}

export function CartItem({ item, onUpdateQuantity, onRemove }: CartItemProps) {
  return (
    <div className="grid grid-cols-12 gap-4 py-6 border-b">
      {/* Product Image */}
      <div className="col-span-4 md:col-span-3 lg:col-span-2">
        <div className="relative aspect-square overflow-hidden rounded-md bg-gray-100">
          <Image
            src={item.image}
            alt={item.name}
            fill
            className="object-cover object-center"
          />
        </div>
      </div>

      {/* Product Info */}
      <div className="col-span-8 md:col-span-5 lg:col-span-6 flex flex-col justify-between">
        <div>
          <h3 className="font-medium text-gray-900">{item.name}</h3>
          <p className="mt-1 text-sm text-gray-500">Size: {item.size}</p>
        </div>
        
        <div className="mt-4 flex items-center space-x-2">
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 rounded-full"
            onClick={() => onUpdateQuantity(item.id, item.size, item.quantity - 1)}
          >
            <Minus className="h-3 w-3" />
            <span className="sr-only">Decrease quantity</span>
          </Button>
          
          <Input
            type="number"
            min="1"
            max={item.maxQuantity || 99}
            value={item.quantity}
            onChange={(e) => onUpdateQuantity(item.id, item.size, parseInt(e.target.value) || 1)}
            className="w-16 text-center [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          />
          
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 rounded-full"
            onClick={() => onUpdateQuantity(item.id, item.size, item.quantity + 1)}
            disabled={item.quantity >= (item.maxQuantity || 99)}
          >
            <Plus className="h-3 w-3" />
            <span className="sr-only">Increase quantity</span>
          </Button>
        </div>
      </div>

      {/* Price and Actions */}
      <div className="col-span-12 md:col-span-4 lg:col-span-4 flex flex-col items-end justify-between">
        <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
        <Button
          variant="ghost"
          size="sm"
          className="text-red-500 hover:text-red-700 mt-4 md:mt-0"
          onClick={() => onRemove(item.id, item.size)}
        >
          <Trash2 className="h-4 w-4 mr-1" />
          <span>Remove</span>
        </Button>
      </div>
    </div>
  )
}
