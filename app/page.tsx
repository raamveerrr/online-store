"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { ProductGrid } from "@/components/products/product-grid"
import { Button } from "@/components/ui/button"
import { HeroBanner } from "@/components/home/hero-banner"
import { SplashScreen } from "@/components/home/splash-screen"
import { Product } from "@/types"
import { getAllProducts } from "@/lib/products"
import { SITE_CONFIG } from "@/lib/constants"

// Get featured products - replace with actual data fetching
const featuredProducts: Product[] = getAllProducts().slice(0, 4)

export default function Home() {
  const [showSplash, setShowSplash] = useState(true)
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    // Prevent body scroll during splash
    if (showSplash) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [showSplash])

  const handleSplashComplete = () => {
    setShowSplash(false)
    // Small delay before showing content for smooth transition
    setTimeout(() => {
      setShowContent(true)
    }, 100)
  }

  const handleQuickAdd = (product: Product) => {
    // TODO: Integrate with cart functionality
    console.log("Quick Add:", product.title)
  }

  return (
    <>
      {/* Splash Screen */}
      {showSplash && (
        <SplashScreen
          imageUrl={SITE_CONFIG.splashImage}
          onComplete={handleSplashComplete}
        />
      )}

      {/* Main Homepage Content with Fade-in */}
      {showContent && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="bg-white text-black"
        >
          {/* Hero Banner with Image Background */}
          <HeroBanner
            imageUrl="/images/banners/hero-banner.jpg"
            subtitle="LUXURY LEVEL BASICS"
            title="OUT OF OFFICE"
            ctaText="SHOP NOW"
            ctaLink="/collections/out-of-office"
            showWhatsApp={true}
            whatsAppUrl="https://www.antichaos.com/collections/out-of-office"
          />

          {/* Featured Collection Section - Full Width */}
          <section className="w-full bg-black text-white py-20">
            <div className="container mx-auto px-6">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12">
                <div>
                  <h2 className="text-4xl md:text-5xl font-bold mb-4">
                    NEW ARRIVALS
                  </h2>
                  <p className="text-lg text-white/80 max-w-xl">
                    Fresh drops. Limited quantities. Get yours before they're gone.
                  </p>
                </div>
                <Link href="/collections/new-arrivals">
                  <Button
                    variant="outline"
                    className="mt-6 md:mt-0 border-white bg-white text-black hover:bg-white/90"
                  >
                    VIEW ALL
                  </Button>
                </Link>
              </div>
            </div>
          </section>

          {/* Product Grid Preview */}
          <section className="w-full py-20 bg-white">
            <div className="container mx-auto px-6">
              <ProductGrid products={featuredProducts} onQuickAdd={handleQuickAdd} />
            </div>
          </section>
        </motion.div>
      )}
    </>
  )
}
