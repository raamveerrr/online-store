export interface Product {
  id: string
  title: string
  description: string
  price: number
  compareAtPrice?: number
  images: string[]
  category: string
  tags: string[]
  inStock: boolean
  variants?: ProductVariant[]
}

export interface ProductVariant {
  id: string
  title: string
  price: number
  compareAtPrice?: number
  available: boolean
  options: Record<string, string>
}

export interface CartItem {
  product: Product
  variant?: ProductVariant
  quantity: number
}

export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  image?: string
}

export interface Collection {
  id: string
  name: string
  slug: string
  description?: string
  image?: string
  products: Product[]
}

