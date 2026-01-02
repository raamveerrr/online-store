"use client"

import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { AddressForm } from "@/components/checkout/address-form"
import { OrderSummary } from "@/components/checkout/order-summary"
import { Button } from "@/components/ui/button"
import useCartStore from "@/lib/store/cart-store"

export default function CheckoutPage() {
  const { items } = useCartStore()

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold tracking-tight text-gray-900">
          Your cart is empty
        </h1>
        <p className="mt-2 text-gray-500">
          Add some items to your cart before checking out.
        </p>
        <Button asChild className="mt-6">
          <Link href="/collections/all">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Continue Shopping
          </Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Button variant="ghost" asChild className="px-0 text-sm">
          <Link href="/cart" className="flex items-center">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Cart
          </Link>
        </Button>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-gray-900">
          Checkout
        </h1>
      </div>

      <div className="lg:grid lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <h2 className="mb-6 text-lg font-medium">Shipping Information</h2>
          <AddressForm />
        </div>

        <div className="mt-10 lg:col-span-5 lg:mt-0">
          <h2 className="sr-only">Order summary</h2>
          <OrderSummary />
        </div>
      </div>
    </div>
  )
}
