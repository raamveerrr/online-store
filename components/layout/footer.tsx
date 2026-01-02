import Link from "next/link"
import { SITE_CONFIG } from "@/lib/constants"

export function Footer() {
  return (
    <footer className="border-t bg-white">
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
            <h3 className="font-bold text-lg mb-2 text-black">
              {SITE_CONFIG.name}
            </h3>
            <p className="text-sm text-black/70">
              {SITE_CONFIG.description}
            </p>
          </div>
          <nav className="flex flex-wrap gap-6 text-sm">
            <Link href="/collections/all" className="text-black hover:underline">
              Shop
            </Link>
            <Link href="/collections/new-arrivals" className="text-black hover:underline">
              New Arrivals
            </Link>
            <Link href="/about" className="text-black hover:underline">
              About
            </Link>
            <Link href="/contact" className="text-black hover:underline">
              Contact
            </Link>
            <Link href="/shipping" className="text-black hover:underline">
              Shipping
            </Link>
            <Link href="/returns" className="text-black hover:underline">
              Returns
            </Link>
          </nav>
        </div>
        <div className="mt-12 pt-8 border-t text-center text-sm text-black/50">
          <p>&copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

