"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ShoppingBag, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { CartItem } from "@/components/cart/cart-item"
import useCartStore from "@/lib/store/cart-store"

export default function CartPage() {
  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const getTotalPrice = useCartStore((state) => state.getTotalPrice);
  const getItemCount = useCartStore((state) => state.getItemCount);
  const clearCart = useCartStore((state) => state.clearCart);

  const handleUpdateQuantity = (id: string, size: string, quantity: number) => {
    updateQuantity(id, size, quantity)
  }

  const handleRemoveItem = (id: string, size: string) => {
    removeItem(id, size)
  }

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gray-100">
          <ShoppingBag className="h-12 w-12 text-gray-400" />
        </div>
        <h1 className="mt-6 text-2xl font-bold tracking-tight text-gray-900">
          Your cart is empty
        </h1>
        <p className="mt-2 text-gray-500">
          Looks like you haven't added anything to your cart yet.
        </p>
        <Button asChild className="mt-6">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Continue Shopping
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold tracking-tight text-gray-900">Shopping Cart</h1>
      
      <div className="mt-8 lg:grid lg:grid-cols-12 lg:gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-8">
          <div className="flow-root">
            <ul role="list" className="divide-y divide-gray-200">
              {items.map((item) => (
                <li key={`${item.id}-${item.size}`}>
                  <CartItem 
                    item={item} 
                    onUpdateQuantity={handleUpdateQuantity}
                    onRemove={handleRemoveItem}
                  />
                </li>
              ))}
            </ul>
          </div>
          
          <div className="mt-6 flex justify-end">
            <Button 
              variant="outline" 
              onClick={() => clearCart()}
              className="text-sm"
            >
              Clear Cart
            </Button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="mt-8 lg:col-span-4 lg:mt-0">
          <Card className="bg-gray-50">
            <CardHeader>
              <CardTitle className="text-lg font-medium">Order Summary</CardTitle>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Subtotal ({getItemCount()} items)</span>
                <span className="font-medium">${getTotalPrice().toFixed(2)}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Shipping</span>
                <span className="text-sm text-gray-600">Calculated at checkout</span>
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <span className="font-medium">Total</span>
                <span className="font-bold text-lg">${getTotalPrice().toFixed(2)}</span>
              </div>
            </CardContent>
            
            <CardFooter className="flex flex-col space-y-4">
              <Button className="w-full" size="lg">
                Proceed to Checkout
              </Button>
              
              <div className="text-center text-sm text-gray-500">
                or{' '}
                <Link href="/" className="font-medium text-primary hover:text-primary/80">
                  Continue Shopping
                </Link>
              </div>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}
