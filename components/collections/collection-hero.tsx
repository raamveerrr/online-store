"use client"

import { motion } from "framer-motion"
import Image from "next/image"

interface CollectionHeroProps {
  title: string
  imageUrl?: string
  description?: string
}

export function CollectionHero({
  title,
  imageUrl,
  description,
}: CollectionHeroProps) {
  return (
    <div className="relative w-full h-[60vh] min-h-[400px] overflow-hidden">
      {imageUrl ? (
        <Image
          src={imageUrl}
          alt={title}
          fill
          className="object-cover"
          priority
        />
      ) : (
        <div className="w-full h-full bg-muted" />
      )}
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="text-center px-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
            {title}
          </h1>
          {description && (
            <p className="text-xl text-white/90 max-w-2xl">{description}</p>
          )}
        </motion.div>
      </div>
    </div>
  )
}

