import { Product } from "@/types"

// Mock products database - replace with actual API call
export const products: Product[] = [
  {
    id: "1",
    title: "YELLOW ATHLETIC SHIRT",
    description: "Performance-oriented top with quarter-zip collar. Bright yellow with dark grey accents for maximum visibility. Perfect for cycling, running, or any athletic activity.",
    price: 79.99,
    compareAtPrice: 99.99,
    images: ["/images/products/yellow-athletic-shirt.jpg"],
    category: "Tops",
    tags: ["new", "bestseller"],
    inStock: true,
  },
  {
    id: "2",
    title: "JUVENTUS JERSEY",
    description: "Classic black and white striped design with modern accents. Features Juventus Football Club branding and premium quality materials. Perfect for match day or casual wear.",
    price: 89.99,
    compareAtPrice: 109.99,
    images: ["/images/products/juventus-jersey.jpg"],
    category: "Tops",
    tags: ["new"],
    inStock: true,
  },
  {
    id: "3",
    title: "WHITE CASUAL SHIRT",
    description: "Loose-fitting cotton shirt with V-neck design. Comfortable everyday wear with minimalist aesthetic. Perfect for casual outings and relaxed settings.",
    price: 49.99,
    compareAtPrice: 69.99,
    images: ["/images/products/white-casual-shirt.jpg"],
    category: "Tops",
    tags: ["new"],
    inStock: true,
  },
  {
    id: "4",
    title: "ITALY NATIONAL JERSEY",
    description: "Royal blue Italian national team jersey with classic design. Features Italian flag colors on sleeve cuffs and premium performance materials.",
    price: 99.99,
    compareAtPrice: 119.99,
    images: ["/images/products/blue-italy-jersey.jpg"],
    category: "Tops",
    tags: ["new"],
    inStock: true,
  },
]

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id)
}

export function getAllProducts(): Product[] {
  return products
}


