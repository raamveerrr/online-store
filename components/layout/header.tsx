"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import { ShoppingBag, User, Heart, Search } from "lucide-react"
import useCartStore from "@/lib/store/cart-store"
import { SITE_CONFIG } from "@/lib/constants"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button"

export function Header() {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const isHomePage = pathname === "/"
  const isOverlay = isHomePage
  const items = useCartStore((state) => state.items)

  useEffect(() => {
    // Check initial scroll position
    setIsScrolled(window.scrollY > 50)
    
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const shouldShowBackground = isOverlay && isScrolled

  return (
    <div
      role="header"
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        shouldShowBackground
          ? "bg-white/95 backdrop-blur-sm border-b"
          : isOverlay
          ? "bg-black/20 backdrop-blur-sm"
          : "bg-white border-b"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 h-full">
        <div className="flex items-center justify-between h-16">
          {/* Logo - Always visible on the left */}
          <Link
            href="/"
            className={`text-xl font-bold tracking-tight transition-colors ${
              isOverlay && !shouldShowBackground ? "text-white" : "text-black"
            } whitespace-nowrap flex-shrink-0 mr-4`}
          >
            {SITE_CONFIG.name}
          </Link>

          {/* Navigation - Center */}
          <nav className="hidden md:flex items-center justify-center flex-1 max-w-2xl">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className={`text-sm font-medium transition-colors ${
                    isOverlay && !shouldShowBackground
                      ? "text-white"
                      : "text-black"
                  } hover:underline flex items-center gap-1`}
                >
                  WOMEN <span className="text-xs">✓</span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem asChild>
                  <Link href="/collections/women">View All</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/collections/women/new-arrivals">
                    New Arrivals
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className={`text-sm font-medium transition-colors ${
                    isOverlay && !shouldShowBackground
                      ? "text-white"
                      : "text-black"
                  } hover:underline flex items-center gap-1`}
                >
                  MEN <span className="text-xs">✓</span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem asChild>
                  <Link href="/collections/men">View All</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/collections/men/new-arrivals">New Arrivals</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  className={`text-sm font-medium transition-colors ${
                    isOverlay && !shouldShowBackground
                      ? "text-white"
                      : "text-black"
                  } hover:underline flex items-center gap-1`}
                >
                  ACCESSORIES <span className="text-xs">✓</span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                <DropdownMenuItem asChild>
                  <Link href="/collections/accessories">View All</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/collections/accessories/new-arrivals">
                    New Arrivals
                  </Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </nav>
          

          {/* Right Utility Icons */}
          <div className="flex items-center space-x-2 sm:space-x-3 md:space-x-4 ml-auto">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Account"
              className={
                isOverlay && !shouldShowBackground
                  ? "text-white hover:bg-white/20"
                  : ""
              }
            >
              <User className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Wishlist"
              className={
                isOverlay && !shouldShowBackground
                  ? "text-white hover:bg-white/20"
                  : ""
              }
            >
              <Heart className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Search"
              className={
                isOverlay && !shouldShowBackground
                  ? "text-white hover:bg-white/20"
                  : ""
              }
            >
              <Search className="h-5 w-5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label="Shopping Cart"
              className={`relative ${
                isOverlay && !shouldShowBackground
                  ? "text-white hover:bg-white/20"
                  : ""
              }`}
              asChild
            >
              <Link href="/cart">
                <ShoppingBag className="h-5 w-5" />
                <CartCount />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

function CartCount() {
  const items = useCartStore(state => state.items)
  const itemCount = items.reduce((total, item) => total + item.quantity, 0)
  
  if (itemCount === 0) return null
  
  return (
    <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-black text-xs font-medium text-white">
      {itemCount}
    </span>
  )
}

